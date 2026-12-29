const SHELL_CACHE = "samugpt-shell-v6";
const ENGINE_CACHE = "samugpt-wllama-4.1.0";
const SHELL_FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg", "./icon-192.png", "./icon-512.png", "./samugpt-logo.webp"];
const ENGINE_ASSETS = [
  {url:"https://esm.sh/@wllama/wllama@4.1.0?bundle", path:"./vendor/wllama.bundle.js", label:"Wllama JavaScript"},
  {url:"https://cdn.jsdelivr.net/npm/@wllama/wllama@4.1.0/esm/wasm/wllama.wasm", path:"./vendor/wllama.wasm", label:"Wllama WebAssembly principal"},
  {url:"https://cdn.jsdelivr.net/npm/@wllama/wllama-compat@4.1.0/wasm/wllama.wasm", path:"./vendor/wllama-compat.wasm", label:"Wllama WebAssembly compatible"}
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    const base = self.registration.scope;
    await cache.addAll(SHELL_FILES.map(path => new Request(new URL(path, base).href)));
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

async function prepareEngine(port) {
  const cache = await caches.open(ENGINE_CACHE);
  for (let i = 0; i < ENGINE_ASSETS.length; i++) {
    const item = ENGINE_ASSETS[i];
    const localUrl = new URL(item.path, self.registration.scope).href;
    const existing = await cache.match(localUrl);
    if (existing) {
      port.postMessage({type:"progress", label:item.label + " ya está guardado.", progress:(i + 1) / ENGINE_ASSETS.length});
      continue;
    }
    port.postMessage({type:"progress", label:"Descargando " + item.label + "...", progress:i / ENGINE_ASSETS.length});
    const response = await fetch(item.url, {mode:"cors", credentials:"omit", cache:"no-store"});
    if (!response.ok || response.type === "opaque") {
      throw new Error("No se pudo descargar " + item.label + ". HTTP " + response.status + ". Comprueba el CDN o inténtalo más tarde.");
    }
    await cache.put(localUrl, response);
    port.postMessage({type:"progress", label:item.label + " guardado.", progress:(i + 1) / ENGINE_ASSETS.length});
  }
  port.postMessage({ok:true, ready:true});
}

async function checkEngine() {
  const cache = await caches.open(ENGINE_CACHE);
  for (const item of ENGINE_ASSETS) {
    const url = new URL(item.path, self.registration.scope).href;
    if (!(await cache.match(url))) return false;
  }
  return true;
}

self.addEventListener("message", event => {
  const port = event.ports && event.ports[0];
  if (!port) return;
  if (event.data && event.data.type === "PREPARE_ENGINE") {
    event.waitUntil(prepareEngine(port).catch(error => port.postMessage({ok:false, error:error.message || String(error)})));
  } else if (event.data && event.data.type === "CHECK_ENGINE") {
    event.waitUntil(checkEngine().then(ready => port.postMessage({ok:true, ready})).catch(error => port.postMessage({ok:false, error:error.message || String(error)})));
  }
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
      return found || new Response("Este recurso no está preparado para uso offline. Pulsa «Preparar motor offline» con internet.", {
        status:503,
        headers:{"Content-Type":"text/plain; charset=utf-8"}
      });
    })());
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(SHELL_CACHE);
          cache.put(new URL("./index.html", self.registration.scope).href, response.clone());
        }
        return response;
      } catch (_) {
        const cache = await caches.open(SHELL_CACHE);
        return (await cache.match(new URL("./index.html", self.registration.scope).href)) ||
          (await cache.match(new URL("./", self.registration.scope).href)) ||
          new Response("SamuGPT Local no está disponible offline todavía. Abre la app una vez con internet.", {status:503});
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
      if (response && response.ok && (url.pathname.endsWith(".html") || url.pathname.endsWith(".svg") || url.pathname.endsWith(".webmanifest"))) {
        await cache.put(request, response.clone());
      }
      return response;
    } catch (_) {
      return new Response("Recurso no disponible sin conexión.", {status:503});
    }
  })());
});