# Texture Overlay — notas

> Documentación opcional. La fuente de verdad es `entry.json`. Si hay contradicción, gana `entry.json`.

Overlay de textura por gradientes CSS (Cult UI). Registry: `dependencies: []`, `registryDependencies: []`. Export `TextureOverlay`; `export type TextureType` con 13 valores: `dots`, `grid`, `noise`, `crosshatch`, `diagonal`, `scatteredDots`, `halftone`, `triangular`, `chevron`, `paperGrain`, `horizontalLines`, `verticalLines`, `none`. `texturePatterns: Record<TextureType, string>` mapea cada textura a clases `bg-[…]`. Solo CSS, sin dependencias npm. Código fuente real capturado verbatim en `source/texture-overlay.tsx`.

**Relación objetiva:** [[mock-browser-window]] declara `texture-overlay` en sus `registryDependencies` (lo compone).
