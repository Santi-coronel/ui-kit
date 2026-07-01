# Side Panel — notas

> Documentación opcional. La fuente de verdad es `entry.json`. Si hay contradicción, gana `entry.json`.

Panel lateral deslizable y medido dinámicamente (Cult UI). Registry: `dependencies: []`, `registryDependencies: []`. Export `SidePanel` (forwardRef). Código fuente real capturado verbatim en `source/side-panel.tsx`.

**Observación (manifiesto incompleto):** el source importa `motion/react` y `react-use-measure`, pero el registry declara `dependencies: []`. No se derivan desde imports; se documentan acá y quedan búsqueda-bles vía chunks `code`.
