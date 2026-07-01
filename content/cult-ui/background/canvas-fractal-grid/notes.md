# Canvas Fractal Grid — notas

> Documentación opcional. La fuente de verdad es `entry.json`. Si hay contradicción, gana `entry.json`.

Grilla de puntos fractal interactiva en canvas (Cult UI). Registry: `dependencies: ["motion"]`, `registryDependencies: []`. Export `CanvasFractalGrid`. Técnicas reales: `getContext('2d')`, `requestAnimationFrame`, mouse tracking (stiffness/damping), gradientes animados, FPS. Código fuente real capturado verbatim en `source/canvas-fractal-grid.tsx`.

**Observación:** el source publicado incluye grandes bloques de código **comentado** (líneas ~500+). Se preservan verbatim tal como están en el registry; no se editan.

`alternativeTo` `bg-animated-fractal-dot-grid` (comparten el set de props base; esta versión agrega mouse tracking + gradientes animados).
