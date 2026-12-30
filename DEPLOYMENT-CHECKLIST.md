# Lista de verificación de publicación y prueba

## Publicación
- [ ] Confirmar que la rama `main` contiene el chat completo, el logo, la PWA y la caché `samugpt-shell-v9`.
- [ ] Confirmar que GitHub Pages terminó el despliegue del commit esperado.
- [ ] Abrir la PWA, recargar con internet y comprobar la nueva versión del Service Worker.

## Chat, selector y memoria
- [ ] Abrir el chat a pantalla completa y comprobar la animación.
- [ ] Confirmar que el modelo activo aparece arriba y el selector junto a Enviar.
- [ ] Probar importar GGUF y activar un modelo descargado desde la biblioteca.
- [ ] Enviar varios mensajes, cerrar la PWA y comprobar restauración de historial y memoria.
- [ ] Abrir la vista de memoria y borrar memoria/historial cuando se solicite.

## Archivos adjuntos persistentes
- [ ] Adjuntar una imagen y confirmar que aparece en el chat.
- [ ] Cerrar la PWA, abrirla de nuevo y confirmar que la miniatura se restaura desde IndexedDB.
- [ ] Repetir con un video y comprobar los controles de reproducción.
- [ ] Adjuntar un PDF u otro documento y confirmar que su tarjeta y enlace aparecen tras reabrir.
- [ ] Comprobar que el borrado de memoria/historial elimina también los blobs de adjuntos.
- [ ] Probar con archivos grandes sin agotar almacenamiento; validar el mensaje cuando IndexedDB no pueda guardar un adjunto.

## Medición de memoria
- [ ] Confirmar la nota de heap JavaScript bajo cada respuesta.
- [ ] Recordar que la métrica no incluye toda la memoria de WebAssembly ni Android.
- [ ] Probar en el Moto G30 con pocas aplicaciones abiertas.

## Modelos multimodales
- [ ] No habilitar SmolVLM dentro de Wllama: requiere otro runtime.
- [ ] Investigar una integración nativa OpenCL/Adreno y medirla en Adreno 610.
- [ ] No tratar Inferno como compatible: declara Android 13+ y 6 GB de RAM mínimo.
- [ ] Si se prueba FastSD CPU, medir memoria pico y estabilidad en Snapdragon 662; su benchmark publicado no es de este teléfono.

## Preparación completa sin conexión
- [ ] Con internet, abrir la nueva versión y esperar a que el Service Worker v8 controle la página.
- [ ] Pulsar **Preparar SamuGPT para modo avión** y comprobar que interfaz, Wllama y WASM están guardados.
- [ ] Descargar manualmente o importar un GGUF y confirmar que aparece en modelos guardados.
- [ ] Cargar el GGUF y generar una respuesta.
- [ ] Cerrar la PWA, activar modo avión y abrirla desde su icono.
- [ ] Cargar manualmente el GGUF guardado y comprobar otra respuesta sin conexión.
- [ ] Confirmar que la app informa si falta la interfaz, el motor o un modelo local.

## Preparación completa sin conexión
- [ ] Con internet, abrir la nueva versión y esperar a que el Service Worker v8 controle la página.
- [ ] Pulsar **Preparar SamuGPT para modo avión** y comprobar que interfaz, Wllama y WASM están guardados.
- [ ] Descargar manualmente o importar un GGUF y confirmar que aparece en modelos guardados.
- [ ] Cargar el GGUF y generar una respuesta.
- [ ] Cerrar la PWA, activar modo avión y abrirla desde su icono.
- [ ] Cargar manualmente el GGUF guardado y comprobar otra respuesta sin conexión.
- [ ] Confirmar que la app informa si falta la interfaz, el motor o un modelo local.

## Optimización y restauración del último modelo
- [ ] Descargar un modelo, cerrar la PWA y comprobar que se selecciona y carga automáticamente al volver a abrir.
- [ ] Importar un GGUF personalizado, cerrar y reabrir; comprobar restauración automática.
- [ ] Eliminar el último GGUF y comprobar que la app informa que ya no está disponible sin bloquearse.
- [ ] Verificar que el contexto 512 y la salida máxima 80 funcionan con cada modelo.
- [ ] Confirmar que el logo principal aparece y que se activa el icono alternativo si falla.

## Modo offline
- [ ] Preparar el motor y descargar manualmente un GGUF.
- [ ] Cargarlo y generar una respuesta.
- [ ] Probar reinicio en modo avión con la caché y archivos locales presentes.

Las comprobaciones de sintaxis no sustituyen las pruebas físicas. La limpieza de los datos del sitio o del almacenamiento de Chrome puede eliminar historial, memoria, adjuntos y modelos.
