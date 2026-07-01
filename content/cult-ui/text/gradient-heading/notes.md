# Gradient Heading — notas

> Documentación opcional. La fuente de verdad es `entry.json`. Si hay contradicción, gana `entry.json`.

Heading con texto en gradiente (Cult UI). Dependencia npm declarada: `@radix-ui/react-slot`. Sin registry dependencies. Código fuente real capturado verbatim en `source/gradient-heading.tsx`.

**Observación (manifiesto incompleto):** el source importa además `class-variance-authority` (headingVariants), pero el registry declara `dependencies: ["@radix-ui/react-slot"]` únicamente. No se infiere cva al campo `dependencies`; queda igualmente búsqueda-ble por los chunks `code`.
