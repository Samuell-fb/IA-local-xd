# SamuGPT Local

Asistente experimental de IA que ejecuta modelos GGUF directamente en el navegador mediante Wllama.

## Abrir e instalar

**GitHub Pages:** https://samuell-fb.github.io/IA-local-xd/

En Android, abre la dirección con Chrome y selecciona **Instalar app**. La PWA se abre desde su icono como una ventana independiente, aunque técnicamente conserva un origen web.

## Identidad visual

El emblema oficial de SamuGPT usa la paleta verde, verde lima, naranja y blanco. El recurso optimizado `samugpt-logo.webp` se utiliza en el encabezado, la portada, la bienvenida del chat y la identidad de la PWA. Su tamaño optimizado es pequeño para no penalizar la carga en teléfonos con memoria limitada.

La interfaz conserva un fondo oscuro para dar contraste al emblema y utiliza acentos verdes y naranjas en botones, tarjetas, estados y controles.

## Primer uso offline

1. Abre la app con internet.
2. Pulsa **Preparar motor offline** para guardar Wllama y los archivos WebAssembly.
3. Abre el chat y toca el selector de modelo junto a **Enviar**.
4. Elige uno de los modelos de la biblioteca o importa un archivo GGUF desde tu teléfono.
5. Descarga el modelo elegido manualmente y cárgalo.
6. Prueba una conversación, cierra la app y comprueba el arranque en modo avión.

No se descarga ni carga un modelo automáticamente. El Service Worker usa la caché `samugpt-shell-v5` para distinguir la nueva interfaz.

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
