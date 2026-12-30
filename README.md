# SamuGPT Local

Asistente experimental de IA que ejecuta modelos GGUF directamente en el navegador mediante Wllama.

## Abrir e instalar

**GitHub Pages:** https://samuell-fb.github.io/IA-local-xd/

En Android, abre la dirección con Chrome y selecciona **Instalar app**. La PWA se abre desde su icono como una ventana independiente, aunque técnicamente conserva un origen web.

## Identidad visual

El emblema oficial de SamuGPT usa la paleta verde, verde lima, naranja y blanco. El recurso optimizado `samugpt-logo.webp` se utiliza en el encabezado, la portada, la bienvenida y el icono de la PWA. La interfaz incorpora una imagen alternativa si el archivo principal del logo falla al cargar. Los iconos de instalación `icon-192.png` y `icon-512.webp` usan el mismo emblema en tamaños destinados a Android. Su tamaño optimizado es pequeño para no penalizar la carga en teléfonos con memoria limitada.

La interfaz conserva un fondo oscuro para dar contraste al emblema y utiliza acentos verdes y naranjas en botones, tarjetas, estados y controles.

## Preparación completa para usar sin internet

La primera visita desde GitHub Pages, la preparación del motor y la descarga o importación de al menos un GGUF requieren conexión. Después de ese único proceso, SamuGPT puede abrir su interfaz desde la caché local y ejecutar un modelo guardado sin internet.

1. Abre e instala la PWA con conexión.
2. Pulsa **Preparar SamuGPT para modo avión**. Guarda la interfaz, Wllama y los archivos WebAssembly.
3. Descarga o importa manualmente un modelo GGUF. La app no descarga modelos al abrirse.
4. Carga el modelo y genera una respuesta mientras aún tienes conexión.
5. Cierra la app, activa modo avión y abre SamuGPT desde su icono.
6. Carga manualmente el GGUF guardado y genera otra respuesta sin internet.

La app recuerda el último modelo descargado, importado o cargado y, al volver a abrirse, intenta restaurarlo automáticamente si el archivo y el motor están disponibles. El contexto de inferencia se ajustó a 384 tokens y la salida máxima a 64 tokens para reducir trabajo de generación en móviles modestos; esto favorece respuestas más cortas y puede limitar el contexto útil. El Service Worker usa la caché `samugpt-shell-v10` y una estrategia cache-first para la navegación. El logo principal tiene una alternativa SVG y comprueba también el caso en que la imagen haya fallado antes de inicializar el script. Wllama y WASM se guardan en `samugpt-wllama-4.1.0`; el GGUF permanece en OPFS.

**Límite importante:** no es posible instalarla por primera vez desde cero sin conexión, porque el teléfono debe descargar la PWA desde GitHub Pages. Una vez preparada, el chat y la inferencia local funcionan sin red mientras Chrome conserve sus datos, las cachés y el modelo guardado.

## Chat y memoria

- Chat en pantalla completa con transición de entrada.
- Nombre del modelo activo en la parte superior.
- Selector junto al botón Enviar: importar GGUF propio o ver biblioteca/modelos guardados.
- Memoria e historial persistentes en el almacenamiento local del navegador.
- Al crecer el historial, los mensajes más antiguos se convierten en un resumen extractivo local y se incorporan al contexto de conversaciones posteriores.
- El botón **Memoria** permite revisar o borrar la memoria y el historial.

La memoria se almacena en el dispositivo con localStorage. No se sincroniza entre dispositivos ni se envía a un servidor.

## Adjuntos persistentes

Los archivos enviados se guardan en IndexedDB del sitio cuando el navegador lo permite. Así, las vistas previas de imágenes y videos pueden restaurarse al reabrir el chat, y los documentos guardados ofrecen un enlace para abrirlos o descargarlos. Si Android/Chrome elimina los datos del sitio o se agota el almacenamiento, los adjuntos pueden desaparecer. El botón de borrar memoria e historial también elimina los adjuntos guardados.

## Archivos adjuntos

- Imágenes: vista previa dentro de la conversación.
- Vídeos: vista previa y controles de reproducción en el chat.
- Documentos: tarjetas con nombre, tipo y tamaño.
- Los archivos de texto TXT, MD, CSV, JSON y XML pequeños se pueden leer y añadir al contexto del modelo.
- El límite de cada archivo adjunto es 80 MB y se pueden seleccionar hasta seis a la vez.

**Importante:** el motor Wllama que usa esta versión ejecuta modelos GGUF de texto. Las miniaturas de imagen y vídeo aparecen en el chat, pero los modelos de texto no pueden interpretar sus píxeles ni fotogramas. PDF y documentos Office se muestran como adjuntos, pero su contenido no se extrae en esta versión. Para comprender imágenes o vídeos hace falta integrar un motor de visión compatible.

## Modelos de texto de la biblioteca

| Modelo | Cuantización | Tamaño aproximado |
| --- | --- | ---: |
| Qwen2.5 0.5B Instruct | Q4_K_M | 491 MB |
| Qwen3 0.6B | Q4_K_M | 484 MB |
| SmolLM2 360M Instruct | Q4_K_M | 271 MB |

Los archivos de modelo pueden ocupar menos que la memoria necesaria para ejecutarlos. En un teléfono de 4 GB de RAM, mantén pocas pestañas abiertas y empieza por el modelo más pequeño.

## Medición de memoria

Debajo de cada respuesta se presenta una medición del heap JavaScript antes/después de generar. Chrome no siempre expone esa interfaz y, cuando está disponible, no incluye la memoria WebAssembly ni toda la RAM de Android. Por tanto, se etiqueta como una aproximación y no como el consumo total exacto del modelo.

## Modelos de visión y generación de imágenes

Consulta [MODEL-COMPATIBILITY.md](./MODEL-COMPATIBILITY.md) para ver los modelos investigados y sus límites en un teléfono Android con 4 GB. Los modelos de visión y de generación de imágenes no se muestran como instalables desde la biblioteca Wllama porque necesitan otros formatos y motores.

## Compatibilidad y límites

- Requiere un navegador moderno con JavaScript Modules, Service Workers, WebAssembly y Origin Private File System (OPFS).
- Debe ejecutarse desde HTTPS, no mediante `file://`.
- Preparar caché y descargar pesos requiere conexión la primera vez.
- La caché y los archivos locales pueden borrarse si se limpian los datos de Chrome, se desinstala la PWA o Android libera almacenamiento.
- La aplicación no se ha probado físicamente en todos los teléfonos. El rendimiento, el cierre por falta de memoria y la compatibilidad dependen del hardware y del navegador.
- Las vistas previas de archivos adjuntos se conservan durante la sesión actual; tras recargar, se mantiene el nombre y la información del adjunto, pero no se vuelve a mostrar el medio original.

## Solución de problemas

**El chat no permite enviar:** comprueba que haya un modelo cargado. Abre el selector junto a Enviar y carga o importa uno.

**El modelo no carga:** cierra otras aplicaciones y prueba primero SmolLM2 360M. Un GGUF pequeño no garantiza que el sistema tenga memoria suficiente para ejecutarlo.

**Los adjuntos se muestran pero la IA no describe la imagen:** esta compilación usa un modelo de texto. Hace falta un modelo de visión y un runtime multimodal.

**No arranca offline:** primero abre la app con internet, prepara el motor, descarga el GGUF y prueba una respuesta. Luego vuelve a abrirla en modo avión.

## Desarrollo

HTML5, CSS y JavaScript con Wllama 4.1.0, GGUF local, OPFS y Service Worker. El proyecto es experimental; la validación final debe realizarse en el teléfono donde se usará.
