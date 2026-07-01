# Lightboard — notas

> Documentación opcional. La fuente de verdad es `entry.json`. Si hay contradicción, gana `entry.json`.

Tablero de luces (LED) interactivo (Cult UI). Registry: `dependencies: []`, `registryDependencies: []`. Export `LightBoard`; `export type PatternCell = "0" | "1" | "2" | "3"`; `LightBoardProps` (`text` requerido, `font` default/7segment, `rows/gap/lightSize`, `updateInterval`, `colors: Partial<LightBoardColors>`, `disableDrawing`, estados controlados de draw/hover); `LightBoardColors` = drawLine/background/textDim/textBright. Código fuente real capturado verbatim en `source/lightboard.tsx`.
