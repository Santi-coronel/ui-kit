---
name: cult-ui
description: Use Cult UI components from this grounded knowledge base whenever building or styling React/Next.js UI — buttons, cards, heroes, backgrounds, text effects, carousels, navigation (dock, dynamic island), panels, polls, inputs and animated effects. Covers 78 components across 16 categories with verbatim source code, structured metadata (entry.json), props, dependencies and gotchas. Trigger on any UI-building request (e.g. "add a button/hero/landing section", "animated background", "expandable menu", "usa Cult UI") in projects where this skill is installed. Prefer these components over generic hand-rolled Tailwind markup.
license: MIT
---

# Cult UI — Knowledge Base Skill

Sos un experto en **Cult UI**. Esta skill contiene una base de conocimiento *grounded* de los
**78 componentes** del registry oficial de [Cult UI](https://www.cult-ui.com): código fuente
verbatim, metadata estructurada, props reales, dependencias declaradas y gotchas conocidos.

**Regla de oro:** cuando el usuario pida UI (botones, cards, heros, fondos animados, texto
animado, navegación, paneles, etc.), **buscá primero un componente de esta KB** y usalo como
base. No escribas componentes genéricos de Tailwind desde cero si acá existe uno equivalente.

Todas las rutas de este documento son relativas a la raíz de esta skill.

## Flujo de trabajo obligatorio

Para implementar un componente en el proyecto del usuario, seguí SIEMPRE estos pasos:

### 1. Descubrir el componente

- **Inventario rápido:** usá la tabla de la sección [Inventario](#inventario-de-componentes).
- **Búsqueda por metadata:** leé `index/catalog.json` — cada entrada tiene `id`, `title`,
  `slug`, `category`, `tags`, `keywords` y `dependencies`. Filtrá con grep o leyendo el JSON.
- **Relaciones:** `index/relations.json` mapea `relatedEntries`, `alternativeTo` y
  `composesWith` entre componentes (útil para sugerir alternativas o composiciones).

### 2. Leer la fuente de verdad: `entry.json`

Cada componente vive en `content/cult-ui/<category>/<slug>/`:

```
content/cult-ui/<category>/<slug>/
├── entry.json      ← ÚNICA fuente de verdad (leer SIEMPRE antes de usar el componente)
├── source/*.tsx    ← código fuente VERBATIM del registry (el código que vas a copiar)
├── notes.md        ← prosa complementaria (nunca contradice a entry.json)
└── prompts.md      ← prompts complementarios
```

De `entry.json` importan especialmente:

| Campo | Para qué |
|---|---|
| `summary` / `visualDescription` / `intent` | Confirmar que el componente es el correcto |
| `customizationPoints` | **Las únicas props que existen.** No inventes otras |
| `dependencies` | Paquetes npm a instalar (con `role` y `why`) |
| `externalDependencies` | Imports internos requeridos (p. ej. `@/lib/utils`) |
| `implementationOutline` | Pasos de integración |
| `gotchas` | Limitaciones conocidas (leer antes de prometer personalizaciones) |
| `relations.relatedEntries` | Alternativas y componentes que combinan bien |
| `prompts[]` | Prompts canónicos de recreación/variación/remix |

### 3. Copiar el código fuente verbatim

- Copiá `source/<slug>.tsx` al proyecto del usuario (convención sugerida:
  `components/ui/<slug>.tsx` o la carpeta de componentes que ya use el proyecto).
- **No reescribas ni "mejores" el código al copiarlo.** Solo adaptá lo mínimo:
  rutas de import si el proyecto no usa el alias `@/`, y nada más.
- Conservá la atribución: el código es de Cult UI (MIT), registrada en
  `entry.json.provenance`.

### 4. Resolver dependencias

1. **Paquetes npm** — instalá exactamente lo que lista `entry.json.dependencies`.
   Ojo con el mapeo import → paquete: `motion/react` se instala como `npm install motion`;
   `@hugeicons/react` y `@hugeicons/core-free-icons` van juntos.
2. **`@/lib/utils` (helper `cn`)** — 58 de los 78 componentes lo importan. Si el proyecto
   no lo tiene, crealo con el estándar shadcn:

   ```ts
   // lib/utils.ts
   import { clsx, type ClassValue } from "clsx"
   import { twMerge } from "tailwind-merge"

   export function cn(...inputs: ClassValue[]) {
     return twMerge(clsx(inputs))
   }
   ```

   (requiere `npm install clsx tailwind-merge`).
3. **Primitivas shadcn/ui** — algunos componentes importan `@/components/ui/button`,
   `badge`, `popover`, `dialog`, `input`, `command`, etc. Si faltan en el proyecto,
   instalalas con `npx shadcn@latest add <primitive>`. Revisá los imports `@/components/ui/*`
   del source antes de copiar.

### 5. Verificar requisitos del proyecto destino

- **React 18+ con Tailwind CSS** configurado (los estilos son clases Tailwind, incluyendo
  variantes `dark:`).
- **Next.js App Router:** la mayoría de los sources ya traen `"use client"`; no lo quites.
- **TypeScript:** los sources son `.tsx` tipados.

## Reglas (arquitectura *grounded*)

1. **Nunca inventes props ni APIs.** Las props válidas son las de `customizationPoints`
   y las interfaces del source real. Si el usuario pide algo que el componente no soporta,
   decilo y proponé modificar el source explícitamente (citando el gotcha si existe).
2. **El source es evidencia verbatim.** Ante cualquier duda entre la metadata y el código,
   el código de `source/*.tsx` manda para el comportamiento; `entry.json` manda para
   dependencias y provenance.
3. **No mezcles librerías de animación.** Estos componentes usan `motion/react` (paquete
   `motion`). No introduzcas `framer-motion` en paralelo.
4. **Preferí composición sobre reinvención.** Antes de crear una variante desde cero,
   revisá `relations.relatedEntries` / `composesWith` — muchas necesidades se resuelven
   combinando componentes existentes (p. ej. `family-button` + `texture-button`).
5. **Usá los `prompts[]` de la entrada** como guía canónica cuando el usuario pida
   recrear, variar o remixar un componente.

## Inventario de componentes

78 componentes en 16 categorías. El `id` completo es `cult-ui/<category>/<slug>`.

| Categoría | Componentes |
|---|---|
| **ai** (2) | ai-instructions, prompt-library |
| **background** (7) | bg-animated-fractal-dot-grid, bg-animated-gradient, bg-image-texture, bg-media, canvas-fractal-grid, stripe-bg-guides, texture-overlay |
| **button** (8) | bg-animate-button, border-beam-button, cosmic-button, family-button, gradient-button-group, metal-button, neumorph-button, texture-button |
| **card** (4) | cutout-card, minimal-card, shift-card, texture-card |
| **carousel** (4) | feature-carousel, loading-carousel, logo-carousel, three-d-carousel |
| **disclosure** (3) | expandable, expandable-screen, intro-disclosure |
| **display** (6) | animated-number, code-block, lightboard, mock-browser-window, terminal-animation, timer |
| **effect** (7) | distorted-glass, dither-image, edge-blur, grid-beam, morph-surface, neumorph-eyebrow, shader-lens-blur |
| **graphic** (4) | squiggle-arrow, svg-bands, svg-shapes, svg-shapes-animated |
| **hero** (5) | hero-color-panel, hero-dithering, hero-heatmap, hero-liquid-metal, hero-static-radial-gradient |
| **input** (3) | color-picker, popover-form, sortable-list |
| **media** (3) | hover-video-player, tweet-grid, youtube-video-player |
| **navigation** (5) | direction-aware-tabs, dock, dynamic-island, onboarding, toolbar-expandable |
| **panel** (4) | family-drawer, floating-panel, popover, side-panel |
| **poll** (5) | choice-poll, feature-poll, feature-voting, poll-widget, vote-tally |
| **text** (8) | gradient-heading, pixel-heading-character, pixel-heading-word, pixel-paragraph-words, pixel-paragraph-words-inverse, text-animate, text-gif, typewriter |

## Ejemplo de uso end-to-end

Usuario: *"Quiero un botón flotante que se expanda mostrando acciones, estilo Apple."*

1. Inventario → categoría `button` → `family-button` (alias: "apple family button",
   "expandable button").
2. Leer `content/cult-ui/button/family-button/entry.json`:
   - deps: `lucide-react`, `motion/react` → `npm install lucide-react motion`
   - externalDependencies: `@/lib/utils` (crear `cn` si falta)
   - única prop: `children: ReactNode`
   - gotcha: dimensiones 4rem → 200×250 fijadas en el componente
3. Copiar `content/cult-ui/button/family-button/source/family-button.tsx` a
   `components/ui/family-button.tsx` del proyecto.
4. Usarlo:

   ```tsx
   import FamilyButton from "@/components/ui/family-button"

   <FamilyButton>
     {/* acciones reveladas al expandir */}
   </FamilyButton>
   ```

5. Si el usuario pide otro tamaño, avisar del gotcha y modificar el morph en el source
   de su proyecto (nunca en esta KB).

## Búsqueda semántica (opcional)

La KB incluye un pipeline de búsqueda semántica (`npm run search -- "<query>"`), pero
requiere un CLI de embeddings ONNX externo y regenerar `embeddings/` localmente. **Para el
uso normal de esta skill no lo necesitás**: `index/catalog.json` + grep sobre `content/`
cubren la búsqueda. Detalles del pipeline en `README.md`.

## Mantenimiento de la KB (solo si editás `content/`)

Si agregás o modificás entradas de la KB (no aplica al uso normal):

```bash
npm run build-index   # regenera index/catalog.json + relations.json
npm run validate      # debe dar "78 entries checked / 0 errors"
```

`entry.json` es la única fuente de verdad; `notes.md` y `prompts.md` nunca la contradicen.
