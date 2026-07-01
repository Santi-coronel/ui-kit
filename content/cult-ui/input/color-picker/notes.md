# Color Picker — notas

> Documentación opcional. La fuente de verdad es `entry.json`. Si hay contradicción, gana `entry.json`.

Selector de color HSL con presets (Cult UI). Registry: `dependencies: ["motion"]`, `registryDependencies: []`. Export `ColorPicker` (named + default); props `{ color: string, onChange: (color: string) => void }`; estado `hsl: [h, s, l]`; input acepta `#RRGGBB` o `hsl(h, s%, l%)`. Código fuente real capturado verbatim en `source/color-picker.tsx`.
