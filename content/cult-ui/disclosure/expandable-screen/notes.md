# Expandable Screen — notas

> Documentación opcional. La fuente de verdad es `entry.json`. Si hay contradicción, gana `entry.json`.

Expandible a pantalla completa con morphing por shared `layoutId` (Cult UI). Registry: `dependencies: ["motion", "lucide-react"]`, `registryDependencies: []`. Exporta `ExpandableScreen` (root), `ExpandableScreenTrigger`, `ExpandableScreenContent`, `ExpandableScreenBackground` (+ hook `useExpandableScreen`). `layoutId` por defecto `"expandable-card"`; cierra con ícono `X` de `lucide-react` (declarado). Código fuente real capturado verbatim en `source/expandable-screen.tsx`. Sistema general: [[expandable]].
