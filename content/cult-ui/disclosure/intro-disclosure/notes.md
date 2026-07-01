# Intro Disclosure — notas

> Documentación opcional. La fuente de verdad es `entry.json`. Si hay contradicción, gana `entry.json`.

Disclosure de introducción multi-paso (Cult UI). Registry: `dependencies: ["motion", "react-use-measure"]`, `registryDependencies: ["button", "aspect-ratio"]` (ambos shadcn → `externalDependencies`). Export `IntroDisclosure` (props `FeatureDisclosureProps`: `steps`, `open`, `setOpen`, `featureId`, `onComplete`, `onSkip`, `showProgressBar`, `forceVariant`). `Step`: `{ title, short_description, full_description, action?, media? }`. Responsivo (useMediaQuery 768px) con persistencia de visibilidad por `featureId`. Código fuente real capturado verbatim en `source/intro-disclosure.tsx`.
