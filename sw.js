const SHELL_CACHE = "samugpt-shell-v10";
const ENGINE_CACHE = "samugpt-wllama-4.1.0";
const SHELL_FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon.svg",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-512.webp",
  "./samugpt-logo.webp"
];
const ENGINE_ASSETS = [
  {url:"https://esm.sh/@wllama/wllama@4.1.0?bundle", path:"./vendor/wllama.bundle.js", label:"Wllama JavaScript"},
  {url:"https://cdn.jsdelivr.net/npm/@wllama/wllama@4.1.0/esm/wasm/wllama.wasm", path:"./vendor/wllama.wasm", label:"Wllama WebAssembly principal"},
  {url:"https://cdn.jsdelivr.net/npm/@wllama/wllama-compat@4.1.0/wasm/wllama.wasm", path:"./vendor/wllama-compat.wasm", label:"Wllama WebAssembly compatible"}
];

const absolute = path => new URL(path, self.registration.scope).href;

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    await cache.addAll(SHELL_FILES.map(path => new Request(absolute(path), {cache:"reload"})));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith("samugpt-shell-") && key !== SHELL_CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

async function checkShell() {
  const cache = await caches.open(SHELL_CACHE);
  for (const path of SHELL_FILES) {
    if (!(await cache.match(absolute(path)))) return false;
  }
  return true;
}

async function prepareShell(port) {
  const cache = await caches.open(SHELL_CACHE);
  for (let i = 0; i < SHELL_FILES.length; i++) {
    const path = SHELL_FILES[i];
    const url = absolute(path);
    if (await cache.match(url)) {
      port.postMessage({type:"progress", label:"Interfaz: " + path + " ya está guardado.", progress:(i + 1) / (SHELL_FILES.length + ENGINE_ASSETS.length)});
      continue;
    }
    const response = await fetch(url, {cache:"reload", credentials:"same-origin"});
    if (!response.ok || response.type === "opaque") throw new Error("No se pudo guardar " + path + ". HTTP " + response.status + ".");
    await cache.put(url, response);
    port.postMessage({type:"progress", label:"Interfaz guardada: " + path, progress:(i + 1) / (SHELL_FILES.length + ENGINE_ASSETS.length)});
  }
  if (!(await checkShell())) throw new Error("Falta al menos un archivo de la interfaz en la caché.");
}

async function prepareEngine(port, offset = SHELL_FILES.length) {
  const cache = await caches.open(ENGINE_CACHE);
  for (let i = 0; i < ENGINE_ASSETS.length; i++) {
    const item = ENGINE_ASSETS[i];
    const localUrl = absolute(item.path);
    const existing = await cache.match(localUrl);
    if (existing) {
      port.postMessage({type:"progress", label:item.label + " ya está guardado.", progress:(offset + i + 1) / (SHELL_FILES.length + ENGINE_ASSETS.length)});
      continue;
    }
    port.postMessage({type:"progress", label:"Descargando " + item.label + "...", progress:(offset + i) / (SHELL_FILES.length + ENGINE_ASSETS.length)});
    const response = await fetch(item.url, {mode:"cors", credentials:"omit", cache:"no-store"});
    if (!response.ok || response.type === "opaque") {
      throw new Error("No se pudo descargar " + item.label + ". HTTP " + response.status + ". Comprueba la conexión o inténtalo más tarde.");
    }
    await cache.put(localUrl, response);
    port.postMessage({type:"progress", label:item.label + " guardado.", progress:(offset + i + 1) / (SHELL_FILES.length + ENGINE_ASSETS.length)});
  }
}

async function checkEngine() {
  const cache = await caches.open(ENGINE_CACHE);
  for (const item of ENGINE_ASSETS) {
    if (!(await cache.match(absolute(item.path)))) return false;
  }
  return true;
}

async function checkOffline() {
  const [shellReady, engineReady] = await Promise.all([checkShell(), checkEngine()]);
  return {shellReady, engineReady, ready:shellReady && engineReady};
}

async function handleMessage(data, port) {
  try {
    if (data.type === "PREPARE_OFFLINE") {
      await prepareShell(port);
      await prepareEngine(port);
      port.postMessage({ok:true, ...await checkOffline()});
      return;
    }
    if (data.type === "PREPARE_ENGINE") {
      await prepareEngine(port, 0);
      port.postMessage({ok:true, ready:await checkEngine()});
      return;
    }
    if (data.type === "CHECK_OFFLINE") {
      port.postMessage({ok:true, ...await checkOffline()});
      return;
    }
    if (data.type === "CHECK_ENGINE") {
      port.postMessage({ok:true, ready:await checkEngine()});
      return;
    }
    port.postMessage({ok:false, error:"Mensaje del Service Worker desconocido."});
  } catch (error) {
    port.postMessage({ok:false, error:error && error.message ? error.message : String(error)});
  }
}

self.addEventListener("message", event => {
  const port = event.ports && event.ports[0];
  if (!port) return;
  event.waitUntil(handleMessage(event.data || {}, port));
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  const base = new URL(self.registration.scope);
  if (url.origin !== base.origin) return;

  if (url.pathname.includes("/vendor/")) {
    event.respondWith((async () => {
      const cache = await caches.open(ENGINE_CACHE);
      const found = await cache.match(request.url);
      return found || new Response("Este recurso no está preparado offline. Con internet, pulsa «Preparar SamuGPT para modo avión».", {
        status:503,
        headers:{"Content-Type":"text/plain; charset=utf-8"}
      });
    })());
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      const cache = await caches.open(SHELL_CACHE);
      const cached = await cache.match(absolute("./index.html")) || await cache.match(absolute("./"));
      if (cached) return cached;
      try {
        const response = await fetch(request);
        if (response && response.ok) await cache.put(absolute("./index.html"), response.clone());
        return response;
      } catch (_) {
        return new Response("SamuGPT Local todavía no está preparada para uso sin conexión. Ábrela una vez con internet y pulsa «Preparar SamuGPT para modo avión».", {
          status:503,
          headers:{"Content-Type":"text/plain; charset=utf-8"}
        });
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(SHELL_CACHE);
    const cached = await cache.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      const cacheable = response && response.ok && (
        url.pathname.endsWith(".html") ||
        url.pathname.endsWith(".js") ||
        url.pathname.endsWith(".css") ||
        url.pathname.endsWith(".svg") ||
        url.pathname.endsWith(".webmanifest") ||
        url.pathname.endsWith(".png") ||
        url.pathname.endsWith(".webp")
      );
      if (cacheable) await cache.put(request, response.clone());
      return response;
    } catch (_) {
      return new Response("Recurso no disponible sin conexión.", {
        status:503,
        headers:{"Content-Type":"text/plain; charset=utf-8"}
      });
    }
  })());
});
