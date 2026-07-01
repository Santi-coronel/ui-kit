# Pixel Paragraph (Inverse — Plain Words) — notas

> Documentación opcional. La fuente de verdad es `entry.json`. Si hay contradicción, gana `entry.json`.

Inverso de pixel-paragraph-words: cuerpo en fuente pixel, palabras destacadas en sans/mono (Cult UI). Registry: `dependencies: ["geist"]`, `registryDependencies: []`. Export `PixelParagraphInverse`; `PlainFont = "sans" | "mono"` (default `"sans"`); segmentación `Segment = { type: "pixel" } | { type: "plain" }`. Código fuente real capturado verbatim en `source/pixel-paragraph-words-inverse.tsx`.

**Observación:** el source importa `cn` (`@/lib/utils`), no declarado en el registry. No se infiere; se documenta.
