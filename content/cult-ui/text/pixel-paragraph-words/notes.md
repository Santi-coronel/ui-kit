# Pixel Paragraph (Pixel Words) — notas

> Documentación opcional. La fuente de verdad es `entry.json`. Si hay contradicción, gana `entry.json`.

Párrafo con palabras en fuente pixel interactiva (Cult UI). Registry: `dependencies: ["geist"]`, `registryDependencies: []`. Export `PixelParagraph`; segmentación `Segment = { type: "plain" } | { type: "pixel" }`; `pixelFont` por defecto `"square"`. Código fuente real capturado verbatim en `source/pixel-paragraph-words.tsx`.

**Observación:** el source importa `cn` (`@/lib/utils`), no declarado en el registry. No se infiere; se documenta.
