# Onboarding — notas

> Documentación opcional. La fuente de verdad es `entry.json`. Si hay contradicción, gana `entry.json`.

Primitivas composables de onboarding multi-paso (Cult UI). Registry: `dependencies: ["@radix-ui/react-use-controllable-state", "class-variance-authority"]`, `registryDependencies: ["button"]` (shadcn → `externalDependencies`). Exporta `StepIndicator` (cva dots/pills), `Onboarding = Object.assign(OnboardingRoot, {...})`, `OnboardingStep/Header/Navigation/StepIndicator`, `ChoiceGroup` (root + `.Item`), `FeatureCarousel` (root + `.Item`), `TipsList` (root + `.Item`), `useOnboarding`. Código fuente real capturado verbatim en `source/onboarding.tsx`. Relacionado: [[intro-disclosure]].
