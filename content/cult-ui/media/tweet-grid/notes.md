# Tweet Grid — notas

> Documentación opcional. La fuente de verdad es `entry.json`. Si hay contradicción, gana `entry.json`.

Grilla masonry de tarjetas tipo tweet (Cult UI). Registry: `dependencies: []`, `registryDependencies: []`. Export `TweetGrid`; `TweetGridProps` (`tweets: string[]`, `columns` 1–5 default 3, `spacing` sm/md/lg, `className`); cva `tweetGridVariants` (CSS columns) + `tweetItemVariants` (break-inside-avoid). Código fuente real capturado verbatim en `source/tweet-grid.tsx`.

**Observaciones:**
- El source importa `class-variance-authority` (cva) y `cn` (`@/lib/utils`), no declarados en el registry (`dependencies: []`). No se infiere; se documenta.
- El source define un `MockTweet` placeholder (comentario: *"Mock Tweet component to avoid react-tweet CSS import issues"*); **no** renderiza tweets reales vía `react-tweet`. Se documenta tal cual (inconsistencia del registry, no se corrige).
