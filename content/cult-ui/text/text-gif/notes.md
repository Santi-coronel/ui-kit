# Text Gif — notas

> Documentación opcional. La fuente de verdad es `entry.json`. Si hay contradicción, gana `entry.json`.

Texto con relleno por GIF (background-clip: text) (Cult UI). El registry declara `dependencies: []` y `registryDependencies: []`.

**Observación (manifiesto incompleto):** el source importa `class-variance-authority` (variantes) y `next/image`, pero el registry **no declara** ninguna dependencia. Por evidencia se mantiene `dependencies: []`; no se infieren al campo. Esos imports quedan búsqueda-bles vía los chunks `code`. Código fuente real capturado verbatim en `source/text-gif.tsx`.
