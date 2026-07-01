# Morph Surface — notas

> Documentación opcional. La fuente de verdad es `entry.json`. Si hay contradicción, gana `entry.json`.

Superficie que morfea entre estado colapsado y expandido (Cult UI). Registry: `dependencies: ["motion"]`, `registryDependencies: []`. Export `MorphSurface`; `MorphSurfaceProps` con dimensiones (`collapsedWidth`/`collapsedHeight`/`expandedWidth`/`expandedHeight`), animación (`animationSpeed`, `springConfig`), contenido (`triggerLabel`, `triggerIcon`, `placeholder`, `submitLabel`), `onSubmit(FormData)`, callbacks (`onOpen`/`onClose`/`onSuccess`) y estado controlado (`isOpen`/`onOpenChange`). Código fuente real capturado verbatim en `source/morph-surface.tsx`.
