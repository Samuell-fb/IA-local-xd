# Lista de verificación de publicación y prueba

## Publicación web
- [ ] Confirmar que `main` contiene la interfaz de chat completa, `sw.js`, manifiesto e iconos.
- [ ] Confirmar que GitHub Pages terminó el despliegue del commit esperado.
- [ ] Abrir la URL pública y comprobar que carga el diseño actualizado.
- [ ] Recargar la PWA y confirmar que el Service Worker activa `samugpt-shell-v5`.

## Chat y selector de modelos
- [ ] Tocar **Abrir chat** y comprobar que se muestra a pantalla completa con animación.
- [ ] Confirmar que el modelo activo aparece en la barra superior.
- [ ] Abrir el selector junto a **Enviar**.
- [ ] Probar las dos rutas: importar un GGUF desde Archivos y abrir la biblioteca de modelos.
- [ ] Confirmar que aparecen los modelos de la biblioteca y los GGUF descargados/importados.
- [ ] Descargar y cargar un modelo de la biblioteca manualmente.

## Memoria
- [ ] Mantener una conversación con varios mensajes y respuestas.
- [ ] Cerrar y volver a abrir la PWA.
- [ ] Confirmar que historial y memoria local siguen disponibles.
- [ ] Abrir **Memoria**, revisar el resumen y probar el borrado con confirmación.

## Archivos adjuntos
- [ ] Adjuntar una imagen y comprobar su vista previa en el chat.
- [ ] Adjuntar un video y comprobar sus controles de reproducción.
- [ ] Adjuntar un PDF u otro documento y comprobar que aparece como tarjeta.
- [ ] Adjuntar un TXT/MD/CSV/JSON pequeño y confirmar que su texto se incorpora al contexto.
- [ ] Verificar que los modelos actuales de texto no se presentan como modelos de visión.

## RAM y rendimiento
- [ ] Comprobar la nota independiente de heap JavaScript debajo de cada respuesta.
- [ ] Recordar que la métrica no incluye la memoria WebAssembly ni toda la RAM de Android.
- [ ] Probar con el Moto G30, cerrando otras apps y usando primero el modelo más pequeño.
- [ ] Comprobar que no se producen cierres al adjuntar archivos y generar texto.

## Prueba offline
- [ ] Con conexión, preparar el motor offline.
- [ ] Descargar un GGUF y cargarlo al menos una vez.
- [ ] Cerrar la aplicación, activar modo avión y abrirla desde el icono.
- [ ] Verificar que la interfaz, el modelo y la generación siguen disponibles.

## Límites conocidos
Las pruebas de sintaxis y estructura del repositorio no sustituyen una prueba real en el Moto G30. Las vistas previas de adjuntos viven durante la sesión actual; tras recargar se conserva la ficha del adjunto, no el archivo multimedia completo. Las imágenes y videos se muestran en el chat, pero la versión actual de Wllama solo transmite texto al modelo. PDF y archivos Office aparecen como adjuntos, sin extracción de texto automática.
