# Compatibilidad de modelos locales en móviles de 4 GB

Fecha de revisión: 29 de diciembre de 2026.

Referencia de hardware: Moto G30, Android 12, Snapdragon 662 y GPU Adreno 610. Los 4 GB físicos no están disponibles íntegramente para un modelo: Android, Chrome, el motor y sus búferes consumen una parte. Los proyectos de Android nativo tampoco son intercambiables directamente con esta PWA.

## Imagen a texto: analizar fotografías

### SmolVLM-256M-Instruct

- Entrada: imagen + pregunta de texto.
- Salida: descripción, reconocimiento de objetos y respuesta textual.
- Es un modelo visión-lenguaje pequeño de Hugging Face.
- El model card tiene una conversión LiteRT/TFLite, pero advierte que este modelo no se integra con la MediaPipe LLM Inference API estándar; utiliza una pipeline C++ personalizada.
- No es un GGUF de texto y no se puede cargar con el botón actual de Wllama.

Fuentes:
- https://huggingface.co/HuggingFaceTB/SmolVLM-256M-Instruct
- https://huggingface.co/litert-community/SmolVLM-256M-Instruct

### Ruta Adreno/OpenCL

El proyecto `adreno-llms` incluye SmolVLM-256M-Instruct y LFM2.5-VL-450M, y declara que su motor está pensado para GPU Adreno 6xx, incluyendo Adreno 610 entre sus objetivos. Su README identifica como dispositivos verificados el Motorola Razr 2020 con Adreno 620 y Snapdragon 765G, y una tablet con Adreno 619. Por tanto, la Adreno 610 es un objetivo declarado, pero no equivale a una prueba validada en el Moto G30.

- Motor nativo: https://github.com/a8nova/adreno-llms
- App Android que incorpora el motor: https://play.google.com/store/apps/details?id=com.edgi.app

**Decisión:** SmolVLM-256M es el candidato preferido para investigar en visión, pero la integración en SamuGPT necesitaría un componente nativo Android/OpenCL o una conversión multimodal compatible. No se marca todavía como descargable dentro de la PWA.

### Google AI Edge Gallery

La ficha oficial de Google Play describe una función Ask Image para analizar fotos desde la cámara o galería, inferencia local y funcionamiento sin conexión después de preparar los modelos. También informa de Android 12 o superior. No publica una garantía de RAM mínima para el Moto G30; hay que medirlo en el teléfono.

- Google Play: https://play.google.com/store/apps/details?id=com.google.ai.edge.gallery
- Código fuente: https://github.com/google-ai-edge/gallery

Esta es una alternativa independiente para probar visión local en Android; no es un motor conectado a SamuGPT.

## Texto a imagen: generar ilustraciones

### SDXS-512

SDXS-512 es una familia de difusión de una etapa que busca generar imágenes rápidamente. Existen distintos paquetes y cuantizaciones, pero el tamaño de los pesos no representa la memoria máxima durante la generación.

- Modelo original: https://huggingface.co/IDKiro/sdxs-512-0.9
- Un proyecto Android nativo, Inferno, publica una variante SDXS-512 de aproximadamente 0.7 GB y ofrece generación de imágenes local. Sin embargo, el mismo proyecto declara **Android 13+ y 6 GB de RAM mínimo**, por lo que no es compatible con el perfil actual Moto G30 de Android 12 y 4 GB.
- Proyecto: https://github.com/cesp99/Inferno

### FastSD CPU

FastSD CPU documenta soporte de Android mediante Termux y publica una tabla que indica 2 GB de RAM mínima para su configuración LCM con SD Turbo, 512 × 512 y un paso. Sin embargo, su benchmark de velocidad publicado corresponde a un Intel Core i7-12700, no al Snapdragon 662. Es un candidato para experimento nativo/Termux, no una garantía de rendimiento o estabilidad en el Moto G30, y no puede ejecutarse desde el motor Wllama de esta PWA.

- Proyecto y requisitos: https://github.com/rupeshs/fastsdcpu

## Conclusiones

1. **Visión:** investigar primero SmolVLM-256M mediante la ruta Adreno/OpenCL y contrastar con la prueba independiente Google AI Edge Gallery.
2. **Generación de imágenes:** no integrar Inferno como si fuese compatible con 4 GB; sus requisitos publicados son 6 GB de RAM y Android 13.
3. FastSD CPU/SD Turbo es solo un candidato experimental; la tabla de 2 GB no sustituye una prueba en Snapdragon 662.
4. Los modelos de visión y difusión no se agregan al selector GGUF porque requieren motores y formatos distintos.
5. No descargar modelos multimodales ni de imagen automáticamente.
6. Antes de habilitar estas modalidades dentro de SamuGPT, medir memoria pico, tiempo de respuesta, temperatura y estabilidad en el dispositivo real.

