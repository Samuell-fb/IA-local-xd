# SamuGPT Local

Asistente experimental de inteligencia artificial que ejecuta modelos GGUF directamente en el navegador, sin enviar los mensajes a una API de IA.

## Abrir la aplicación

**GitHub Pages:** https://samuell-fb.github.io/IA-local-xd/

La aplicación está diseñada como PWA instalable. En Android, abre la página con Chrome y utiliza **Instalar app**. Si Chrome no muestra el aviso, abre el menú del navegador y selecciona **Instalar aplicación** o **Añadir a pantalla principal**.

## Preparación para usar sin conexión

La primera preparación requiere internet:

1. Abre SamuGPT Local y deja que cargue la interfaz.
2. Pulsa **Preparar motor offline**. Esto guarda localmente Wllama y sus recursos WebAssembly.
3. Selecciona uno de los modelos GGUF disponibles.
4. Pulsa **Descargar modelo** y espera a que se guarde por completo.
5. Pulsa **Cargar modelo** y comprueba que genera una respuesta.
6. Cuando la preparación haya terminado, prueba a cerrar la aplicación, activar el modo avión y abrirla otra vez desde su icono.

La descarga del motor y la del modelo son acciones separadas y manuales. No se descarga ningún modelo automáticamente al abrir la página.

## Modelos incluidos en el selector

| Modelo | Cuantización | Tamaño aproximado |
| --- | --- | ---: |
| Qwen2.5 0.5B Instruct | Q4_K_M | 491 MB |
| Qwen3 0.6B | Q4_K_M | 484 MB |
| SmolLM2 360M Instruct | Q4_K_M | 271 MB |

Los tamaños son aproximados y pueden cambiar según el archivo publicado por el proveedor. Un archivo pequeño no garantiza que el modelo vaya a ejecutarse con fluidez: el motor también necesita memoria para cargar los pesos, el contexto y los búferes.

## Funciones

- Instalación como PWA en dispositivos compatibles.
- Interfaz adaptable a teléfonos y pantallas grandes.
- Preparación manual del motor Wllama 4.1.0 y sus archivos WebAssembly.
- Descarga manual de modelos GGUF a OPFS.
- Carga, importación y eliminación de modelos locales.
- Generación local en el dispositivo, sin una API de IA.
- Caché del shell de la aplicación para permitir el arranque offline después de prepararla.

## Compatibilidad y límites

- Se necesita un navegador moderno con soporte para módulos JavaScript, Service Workers, WebAssembly y Origin Private File System (OPFS).
- La aplicación debe abrirse desde HTTPS, como GitHub Pages, no desde una ruta `file://`.
- Los teléfonos con 4 GB de RAM pueden experimentar lentitud o falta de memoria al cargar modelos. Se han reducido el contexto a 768 tokens y los hilos de CPU a uno para limitar el consumo, pero no se garantiza compatibilidad con todos los dispositivos.
- La memoria que muestra el navegador es una estimación del heap JavaScript; no representa toda la RAM usada por WebAssembly o Android.
- La PWA sigue teniendo un origen web. Instalarla permite abrirla desde un icono en una ventana independiente, pero no la convierte en un APK nativo.
- El almacenamiento local está sujeto a las políticas del navegador y del sistema. Borrar los datos del sitio, limpiar el almacenamiento o desinstalar la aplicación puede borrar la caché y los modelos descargados.
- El proyecto no ha sido validado físicamente en todos los dispositivos Android. La prueba final offline debe hacerse en el teléfono donde se utilizará.

## Solución de problemas

**La app no aparece como instalable:** usa Chrome actualizado, abre la URL HTTPS y espera a que cargue completamente. También puedes revisar el menú de Chrome.

**El botón de preparar motor falla:** verifica la conexión, vuelve a abrir la app y repite la preparación. El proceso necesita descargar los archivos del motor la primera vez.

**El modelo no se descarga:** comprueba el espacio disponible y la conexión. No cierres la app mientras se guarda el archivo.

**El modelo no carga o el navegador se cierra:** puede ser falta de memoria o incompatibilidad del dispositivo. Cierra otras pestañas y prueba un modelo más pequeño.

**La app no abre offline:** primero debe haberse abierto online, preparado el motor, descargado el GGUF y cargado el modelo al menos una vez. Comprueba que el almacenamiento del sitio siga presente.

## Desarrollo

La aplicación está construida con HTML5, CSS y JavaScript, utiliza Wllama 4.1.0 para inferencia GGUF y guarda los modelos en OPFS. El Service Worker mantiene en caché la interfaz y los recursos locales del motor.

---

**Proyecto experimental:** SamuGPT Local  
**Repositorio:** https://github.com/Samuell-fb/IA-local-xd
