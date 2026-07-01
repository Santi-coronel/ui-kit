# Bg Image Texture — notas

> Documentación opcional. La fuente de verdad es `entry.json`. Si hay contradicción, gana `entry.json`.

Textura de fondo por background-image (Cult UI). Registry: `dependencies: []`, `registryDependencies: []`. Exports: `TextureVariant` (type) + `BackgroundImageTexture`. Código fuente real capturado verbatim en `source/bg-image-texture.tsx`.

**Observación (manifiesto incompleto):** el source importa `cn` desde `@/lib/utils`, pero el registry declara `registryDependencies: []`. Se preserva lo publicado; no se agrega al campo.
