# Lista de verificación de publicación y prueba

Esta lista permite comprobar la instalación y el funcionamiento offline de SamuGPT Local después de cada actualización.

## Publicación web
- [ ] Confirmar que la versión más reciente de `main` contiene `index.html`, `manifest.webmanifest`, `sw.js` y los iconos PNG.
- [ ] Comprobar que GitHub Pages terminó el despliegue del commit esperado.
- [ ] Abrir la URL pública y verificar que se muestra la interfaz nueva, sin errores de carga.

## Instalación Android
- [ ] Abrir la página desde Chrome actualizado.
- [ ] Instalar SamuGPT Local desde el botón de la aplicación o el menú de Chrome.
- [ ] Confirmar que el icono aparece en el lanzador y abre la interfaz en modo independiente.

## Preparación offline
- [ ] Con conexión, preparar los archivos Wllama y WebAssembly.
- [ ] Descargar un solo modelo GGUF y comprobar que quedó guardado.
- [ ] Cargar el modelo y verificar que genera una respuesta.
- [ ] Cerrar la aplicación, activar modo avión y abrirla desde el icono.
- [ ] Comprobar que la interfaz y el modelo siguen disponibles y que se genera una respuesta.

## Límites conocidos
La validación del repositorio no sustituye la prueba en un teléfono físico. En dispositivos con memoria limitada puede haber lentitud o cierres durante la carga del modelo. Borrar los datos del sitio o el almacenamiento de Chrome puede eliminar la caché y los modelos locales.
