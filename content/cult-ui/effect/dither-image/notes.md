# Dither Image — notas

> Documentación opcional. La fuente de verdad es `entry.json`. Si hay contradicción, gana `entry.json`.

Imagen compound con dither de Bayer por CSS (Cult UI). Registry: `dependencies: ["dither-plugin"]`, `registryDependencies: []`. Exports (compound): `DitherImage`, `DitherImageFrame`, `DitherImageContent`, `DitherImageOverlay`, `DitherImageReveal`, `DitherImageCaption` + types (`DitherSize`, `DitherAspectRatio`, `DitherRevealDirection`, …). Código fuente real capturado verbatim en `source/dither-image.tsx`.

**Observación (manifiesto):** el source importa `next/image` y `cn` (`@/lib/utils`), no declarados en `dependencies`/`registryDependencies` (solo `dither-plugin`). Se preserva lo publicado.

`relatedEntries` incluye `hero-dithering`: ambos comparten la técnica de **dithering** (acá CSS Bayer vía dither-plugin; allá shader Dithering de paper-design).
