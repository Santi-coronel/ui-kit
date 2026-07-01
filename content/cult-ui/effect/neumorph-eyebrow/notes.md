# Neumorph Eyebrow — notas

> Documentación opcional. La fuente de verdad es `entry.json`. Si hay contradicción, gana `entry.json`.

Etiqueta 'eyebrow' neumórfica (Cult UI). Registry: `dependencies: []`, `registryDependencies: []`. Export `NeumorphEyebrow` (named + default); `neumorphEyebrowVariants` (cva) con `intent`: default/primary/secondary; `NeumorphEyebrowProps extends VariantProps` (children, className). Código fuente real capturado verbatim en `source/neumorph-eyebrow.tsx`.

**Observación (manifiesto incompleto):** el source importa `class-variance-authority` (cva/VariantProps) pero el registry declara `dependencies: []`. No se infiere; se documenta.
