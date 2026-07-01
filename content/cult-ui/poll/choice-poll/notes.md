# Choice Poll — notas

> Documentación opcional. La fuente de verdad es `entry.json`. Si hay contradicción, gana `entry.json`.

Poll compound con selección single/multiple y resultados (Cult UI). Registry: `dependencies: ["@radix-ui/react-use-controllable-state", "lucide-react"]`, `registryDependencies: []`. Exports: namespace `ChoicePoll` + `useChoicePoll`. Código fuente real capturado verbatim en `source/choice-poll.tsx`.

**Observación (manifiesto incompleto):** el source importa `class-variance-authority` (optionVariants/indicatorVariants/progressVariants) pero no está en `dependencies`. Se preserva lo publicado; no se infiere. Gemelo publicado de `feature-poll` (misma descripción y deps).
