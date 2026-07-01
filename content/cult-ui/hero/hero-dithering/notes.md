# Hero Dithering — notas

> Documentación opcional. La fuente de verdad es `entry.json`. Si hay contradicción, gana `entry.json`.

Hero de layout dividido (Cult UI). El visual lo genera el shader `Dithering` de `@paper-design/shaders-react`, memoizado con `React.memo`. Registry dependencies (shadcn): `badge`, `button`. El código fuente real está en el registry (`r/hero-dithering.json` → `registry/default/ui/hero-dithering.tsx`) y aún no fue capturado en `source/`.

**Corrección:** una versión previa de esta entrada listaba `three` / `@react-three/fiber` y un shader GLSL propio — eso era incorrecto. El registry confirma que el visual proviene de `@paper-design/shaders-react` (componente `Dithering`), sin GLSL propio.
