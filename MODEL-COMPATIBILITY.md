# Compatibilidad de modelos locales en móviles de 4 GB

Fecha de revisión: 29 de diciembre de 2026.

Este documento toma como referencia un Android de 4 GB de RAM de la clase del Moto G30. Qualcomm identifica el Snapdragon 662 con GPU Adreno 610. La memoria RAM disponible para el modelo siempre es menor que los 4 GB físicos porque Android, Chrome, la interfaz y los búferes también la utilizan.

## Imagen a texto (visión)

### SmolVLM-256M-Instruct

- Familia: modelo visión-lenguaje pequeño de Hugging Face.
- Entrada: imagen + texto.
- Salida: texto, descripción de imágenes y preguntas visuales.
- El model card informa de inferencia con menos de 1 GB de memoria GPU para una imagen.
- Hay un port de terceros optimizado con OpenCL para GPU Qualcomm Adreno 6xx, probado públicamente en Adreno 620. Eso no demuestra todavía que funcione de forma estable en Adreno 610.
- El runtime de este proyecto es Wllama y no carga SmolVLM mediante el selector GGUF actual. Requiere integrar un motor multimodal distinto.

Fuentes:
- https://huggingface.co/HuggingFaceTB/SmolVLM-256M-Instruct
- https://huggingface.co/HuggingFaceTB/SmolVLM-256M-Instruct/discussions/28
- https://www.qualcomm.com/smartphones/products/6-series/snapdragon-662-mobile-platform

### Alternativa Android para probar visión

Edgi anuncia modelos de visión locales sobre un motor OpenCL para Qualcomm Adreno, además de modelos de chat y voz. Es una aplicación independiente y su compatibilidad concreta con este teléfono debe comprobarse; no es una integración de SamuGPT Local.

- Google Play: https://play.google.com/store/apps/details?id=com.edgi.app

Google AI Edge Gallery también permite cargar modelos locales y ejecutar tareas en el dispositivo, pero la lista de modelos y la memoria mínima cambia por versión. Modelos multimodales de mayor tamaño pueden requerir bastante más de 4 GB.

- Google Play: https://play.google.com/store/apps/details?id=com.google.ai.edge.gallery
- Documentación: https://gemma.ai/deployment/ai-edge-gallery/

## Texto a imagen (generación)

No encontré una combinación de modelo + runtime con respaldo técnico suficiente para afirmar que la generación local de imágenes vaya a funcionar bien en un teléfono Android de 4 GB de esta clase.

- SD-Turbo Mobile INT8 LiteRT publica artefactos de alrededor de 1.32 GB, pero su documentación apunta a teléfonos de 12–16 GB de RAM. El tamaño descargado no equivale a RAM máxima.
- Bonsai Image 4B necesita un conjunto de trabajo aproximado de 3.97 GiB en su configuración pequeña documentada, por lo que no es realista para Android con 4 GB físicos.
- SDXS-512 aparece en proyectos Android de terceros con archivos de modelo por debajo de 1 GB, pero eso por sí solo no demuestra la memoria máxima ni compatibilidad con Adreno 610.

Fuentes:
- https://huggingface.co/frankdu/SD-Turbo-Mobile-INT8-LiteRT
- https://huggingface.co/litert-community/Bonsai-Image-ternary-4B
- https://github.com/google-ai-edge/litert-samples/tree/main/samples/litert/image_generation
- https://github.com/cesp99/Inferno

## Decisión para SamuGPT Local

1. Mantener los modelos de texto GGUF pequeños como opción principal.
2. Mantener SmolVLM-256M como candidato de investigación para imagen-a-texto, no como modelo instalable todavía.
3. No ofrecer Bonsai Image 4B ni SD-Turbo Mobile como descargas compatibles con 4 GB.
4. No descargar modelos multimodales ni de imagen automáticamente.
5. Antes de integrar un motor de visión o difusión, medir uso real de memoria y estabilidad en el Moto G30, ya que una estimación del navegador no cuenta toda la memoria WebAssembly ni la de Android.
