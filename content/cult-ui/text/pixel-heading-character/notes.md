# Pixel Heading (Per-Character) — notas

> Documentación opcional. La fuente de verdad es `entry.json`. Si hay contradicción, gana `entry.json`.

Heading pixel por carácter con 4 modos de animación (Cult UI). Registry: `dependencies: ["geist"]`, `registryDependencies: []`. Export `PixelHeading`; `PixelHeadingMode = "uniform" | "multi" | "wave" | "random"`. Código fuente real capturado verbatim en `source/pixel-heading-character.tsx`.

**Observaciones:**
- El source importa `cn` (`@/lib/utils`), no declarado en el registry. No se infiere; se documenta.
- Exporta `PixelHeading`, **mismo nombre** que `pixel-heading-word`. Usarlas juntas requiere alias en el import (inconsistencia del registry, no se corrige).
