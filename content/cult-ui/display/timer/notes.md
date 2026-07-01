# Timer — notas

> Documentación opcional. La fuente de verdad es `entry.json`. Si hay contradicción, gana `entry.json`.

Timer/cuenta regresiva compound (Cult UI). Registry: `dependencies: []`, `registryDependencies: []`. Exports: `Timer`, `TimerRoot`, `TimerIcon`, `TimerDisplay`, `useTimer` (+ types). Código fuente real capturado verbatim en `source/timer.tsx`.

**Observación (manifiesto incompleto):** el source importa `class-variance-authority` (timerVariants/…), `lucide-react` (Clock) y `cn` (`@/lib/utils`), pero el registry declara `dependencies: []`. No se infiere; se documenta. Quedan búsqueda-bles vía chunks `code`.
