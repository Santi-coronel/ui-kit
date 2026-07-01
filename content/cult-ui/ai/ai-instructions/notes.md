# AI Instructions — notas

> Documentación opcional. La fuente de verdad es `entry.json`. Si hay contradicción, gana `entry.json`.

Sistema compound para gestionar instrucciones de IA (Cult UI). Registry: `dependencies: ["@hugeicons/core-free-icons", "@hugeicons/react"]`, `registryDependencies: []`. Exporta `Instruction`, `InstructionsContextValue`, `useInstructions`, `Instructions` (root) y subcomponentes `InstructionsTrigger/Content/Search/List/Empty/Group/Separator/Item/ItemTitle/ItemDescription`. Código fuente real capturado verbatim en `source/ai-instructions.tsx`. Gemelo estructural: [[prompt-library]].

**Observación (manifiesto incompleto):** el source se construye sobre componentes shadcn/ui — `Button`, `PopoverContent`, `CommandInput`, `CommandList`, `CommandEmpty`, `CommandGroup`, `CommandSeparator` (vía `ComponentProps<typeof …>`) — que **no** están declarados en `registryDependencies` (`[]`). No se infiere; se documenta.
