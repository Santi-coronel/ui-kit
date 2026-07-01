# Prompt Library — notas

> Documentación opcional. La fuente de verdad es `entry.json`. Si hay contradicción, gana `entry.json`.

Sistema compound para explorar/insertar/gestionar plantillas de prompts (Cult UI). Registry: `dependencies: ["@hugeicons/core-free-icons", "@hugeicons/react"]`, `registryDependencies: []`. Exporta `Prompt`, `PromptLibraryContextValue`, `usePromptLibrary`, `PromptLibrary` (root) y subcomponentes `PromptLibraryTrigger/Content/Search/List/Empty/Group/Separator/Item/ItemTitle/ItemDescription`. Estructura paralela a [[ai-instructions]]. Código fuente real capturado verbatim en `source/prompt-library.tsx`.

**Observación (manifiesto incompleto):** al igual que ai-instructions, el source se construye sobre componentes shadcn/ui (`Button`, `PopoverContent`, `CommandInput/List/Empty/Group/Separator`) **no** declarados en `registryDependencies` (`[]`). No se infiere; se documenta.
