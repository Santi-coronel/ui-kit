# Bg Media — notas

> Documentación opcional. La fuente de verdad es `entry.json`. Si hay contradicción, gana `entry.json`.

Fondo de video/imagen con overlay (Cult UI). Registry: `dependencies: []`, `registryDependencies: []`. Código fuente real capturado verbatim en `source/bg-media.tsx`.

**Observación (manifiesto incompleto):** el source importa `cn` desde `@/lib/utils`, pero el registry declara `registryDependencies: []`. Se preserva lo publicado; no se agrega al campo. Tipos `OverlayVariant` / `MediaType` definidos en el source (valores no listados aquí para no inferir).
