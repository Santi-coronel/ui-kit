# Bg Animated Fractal Dot Grid — notas

> Documentación opcional. La fuente de verdad es `entry.json`. Si hay contradicción, gana `entry.json`.

Fondo de grilla de puntos fractal en canvas (Cult UI). Registry: `dependencies: ["motion"]`, `registryDependencies: []`. Export `FractalDotGrid`. Técnicas reales del source: `getContext('2d')`, `requestAnimationFrame`, medición de FPS, mouse glow (`radial-gradient`), overlay de ruido. Código fuente real capturado verbatim en `source/bg-animated-fractal-dot-grid.tsx`.

Relación `alternativeTo` con `canvas-fractal-grid`: comparten casi el mismo set de props (grilla de puntos fractal); canvas-fractal-grid agrega tracking de mouse y gradientes animados.
