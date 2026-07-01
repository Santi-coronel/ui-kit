# Pixel Heading (Whole-Word) — notas

> Documentación opcional. La fuente de verdad es `entry.json`. Si hay contradicción, gana `entry.json`.

Heading pixel de palabra completa con swap/cycle en hover (Cult UI). Registry: `dependencies: ["geist"]`, `registryDependencies: []`. Export `PixelHeading`; `PixelFont = "square" | "grid" | "circle" | "triangle" | "line"`. Código fuente real capturado verbatim en `source/pixel-heading-word.tsx`.

**Observaciones:**
- El source importa `cn` (`@/lib/utils`), no declarado en el registry. No se infiere; se documenta.
- Exporta `PixelHeading`, **mismo nombre** que `pixel-heading-character`. Usarlas juntas requiere alias en el import (inconsistencia del registry, no se corrige).
