# Cult UI Knowledge Base

Una **base de conocimiento (Knowledge Base) local, estructurada y 100 % *grounded*** del
registry oficial de [Cult UI](https://www.cult-ui.com). Cada componente del registry se
ingiere, se transforma en una representación estructurada (`entry.json`), se conserva su
código fuente **verbatim** como evidencia, se valida contra un JSON Schema y se indexa para
**búsqueda semántica** offline.

El objetivo no es ser una librería de UI, sino una **fuente de conocimiento consultable por
agentes** (Claude Code, Cursor, Codex, MCP Servers y asistentes de código) para recrear
patrones de UI sin volver a Internet.

```
78 componentes · 16 categorías · 1448 chunks · validación 0 errores
```

---

## Características

| Característica | Detalle |
|---|---|
| **78 componentes** | Cobertura completa del registry `registry:ui` de Cult UI (los 79 demos `*-demo` se excluyen a propósito). |
| **16 categorías** | `ai · background · button · card · carousel · disclosure · display · effect · graphic · hero · input · media · navigation · panel · poll · text` |
| **Metadata estructurada** | Cada entrada es un `entry.json` con summary, técnicas, anatomía, props/customización, prompts, provenance, etc. |
| **Relaciones entre componentes** | `relatedEntries`, `alternativeTo`, `composesWith` — sólo cuando existe evidencia objetiva. |
| **Búsqueda semántica** | Embeddings ONNX (`all-MiniLM-L6-v2`, 384-dim) + store vectorial en memoria (coseno). |
| **Validación por schema** | JSON Schema draft 2020-12 con `additionalProperties: false` + chequeos estructurales. |
| **Arquitectura *grounded*** | Nada se infiere: props desde el source, dependencias desde el registry. |
| **Código fuente verbatim** | El `source/*.tsx` se guarda tal cual viene del registry, sin resumir ni modificar. |
| **Embeddings incrementales** | Fingerprint por chunk: sólo se re-embeben los chunks nuevos o modificados. |
| **Indexado incremental** | `catalog.json` + `relations.json` se regeneran de forma determinística desde `content/`. |

---

## Arquitectura

```
cult-ui-knowledge-base/
├── content/     # FUENTE DE VERDAD — las entradas de conocimiento
│   └── <source>/<category>/<slug>/
│       ├── entry.json      # ← única fuente de verdad
│       ├── notes.md        # prosa opcional (nunca contradice a entry.json)
│       ├── prompts.md      # prosa opcional
│       ├── source/         # código fuente VERBATIM del registry (evidencia)
│       ├── assets/         # placeholders (.gitkeep)
│       └── examples/       # placeholders (.gitkeep)
├── schema/      # contratos: entry.schema.json · enums.json · source.schema.json
├── scripts/     # pipeline CLI: build-index · validate · embed · search
├── tools/       # runtime de tooling: providers de embeddings, vector store, search engine
├── index/       # DERIVADO (trackeado): catalog.json · relations.json
├── embeddings/  # DERIVADO (ignorado): vectores + modelo ONNX
├── mcp/         # placeholder del futuro MCP Server (aún no implementado)
└── docs/        # documentación
```

| Carpeta | Rol | ¿Fuente o derivado? |
|---|---|---|
| `content/` | Las 78 entradas de conocimiento. `entry.json` es la fuente de verdad; `source/*.tsx` es evidencia verbatim. | **Fuente** |
| `schema/` | Contratos JSON Schema: `entry.schema.json` (la entrada), `enums.json` (vocabularios cerrados), `source.schema.json` (fuentes). | **Fuente** |
| `scripts/` | Pipeline por CLI: `build-index.mjs`, `validate.mjs`, `embed.mjs`, `search.mjs`. | **Fuente** |
| `tools/` | Runtime del tooling: `provider-factory.mjs`, `onnx-embedding-provider.mjs`, `local-embedding-provider.mjs`, `vector-store.mjs`, `in-memory-vector-store.mjs`, `search-engine.mjs`. | **Fuente** |
| `index/` | `catalog.json` + `relations.json` — derivados de `content/`, pero se trackean por ser chicos, legibles y diffables. Los índices binarios (`hnsw/`, `*.bin`) se ignoran. | **Derivado (trackeado)** |
| `embeddings/` | Vectores (`vectors/`) y pesos del modelo (`models/`) — regenerables, se ignoran. | **Derivado (ignorado)** |
| `mcp/` | Reservado para un MCP Server que exponga la KB. **Todavía no implementado** (placeholder). | — |
| `docs/` | Documentación del proyecto. | **Fuente** |

---

## Pipeline

El conocimiento fluye en etapas desacopladas, desde el registry hasta la búsqueda semántica:

```
   ┌────────────┐
   │  Registry  │   r/<slug>.json de cult-ui.com (fuente autoritativa)
   └─────┬──────┘
         │  fetch verbatim de files[].content → source/<slug>.tsx
         ▼
   ┌────────────┐
   │ Extraction │   grep del source real: exports, Props, imports, deps del JSON crudo
   └─────┬──────┘
         │
         ▼
   ┌──────────────────┐
   │ Grounded metadata│   entry.json: props SÓLO del source, deps SÓLO del registry
   └─────┬────────────┘
         │
         ▼
   ┌────────────┐
   │ Validation │   node scripts/validate.mjs  →  "78 entries checked / 0 errors"
   └─────┬──────┘
         │
         ▼
   ┌────────────┐
   │   Index    │   node scripts/build-index.mjs  →  catalog.json + relations.json
   └─────┬──────┘
         │
         ▼
   ┌────────────┐
   │ Embeddings │   node scripts/embed.mjs  →  chunks por entrada, incrementales
   └─────┬──────┘
         │
         ▼
   ┌────────────────┐
   │ Semantic Search│   node scripts/search.mjs "<query>"
   └────────────────┘
```

| Etapa | Qué hace |
|---|---|
| **Registry** | Se descarga el JSON crudo `r/<slug>.json` del registry de Cult UI. Es la única fuente autoritativa. |
| **Extraction** | Se guarda `files[].content` verbatim en `source/` y se extrae evidencia objetiva del código real (exports, interfaces de props, imports) y de las `dependencies`/`registryDependencies` declaradas en el JSON. |
| **Grounded metadata** | Se sintetiza `entry.json`: las props salen del source, las dependencias del registry. Los imports no declarados se documentan como *observación*, nunca como dependencia. |
| **Validation** | `validate.mjs` valida cada entrada contra el schema + chequeos estructurales (id == path, provenance coherente, artifacts existen, relaciones resuelven, índice sincronizado). Debe dar **0 errores**. |
| **Index** | `build-index.mjs` genera `catalog.json` (búsqueda no-semántica y por dependencia) y `relations.json` de forma determinística. |
| **Embeddings** | `embed.mjs` divide cada entrada en *chunks* tipados y los embebe de forma incremental (ver abajo). |
| **Semantic Search** | `search.mjs` embebe la consulta y recupera por similitud coseno, agregando los hits de chunk a nivel de entrada. |

### Tipos de chunk

Cada entrada se descompone en chunks tipados antes de embeber:

`summary` · `visual` · `intent` · `technique` · `implementation` · `prompt` · `dependency` · `code`

El chunk `code` proviene del `source/` real (ventanas de 40 líneas; extensiones `.tsx .ts .jsx .js .css .scss .glsl`), lo que permite búsqueda por fragmentos de código y por API.

---

## Uso como Agent Skill

Este repositorio también es una **[Agent Skill](https://code.claude.com/docs/en/skills)**: el
archivo [`SKILL.md`](./SKILL.md) en la raíz le enseña a Claude Code (y a otros agentes
compatibles) cómo y cuándo usar los componentes de Cult UI de esta KB.

Para instalarla en cualquier proyecto:

```bash
npx skills add Santi-coronel/ui-kit
```

Con la skill instalada, al pedirle UI al agente (botones, heros, fondos animados, etc.) éste
consultará esta KB, copiará el source verbatim del componente adecuado e instalará sus
dependencias reales — en lugar de inventar componentes genéricos de Tailwind.

---

## Instalación

```bash
npm install
```

Requisitos:

- **Node.js ≥ 18** (se usa `fetch` global y APIs modernas).
- El tooling es **cero-dependencias** (sólo módulos nativos de Node), por lo que `npm install`
  no descarga paquetes: sólo habilita los scripts `npm run`.
- El **provider ONNX** de embeddings delega en un CLI de embeddings externo (modelo
  `all-MiniLM-L6-v2`, 384-dim, L2-normalizado) mediante un *bridge* por proceso. Existe
  además un **provider `mock`** local para pruebas offline sin ese CLI.

---

## Construcción

El pipeline se ejecuta por pasos. El orden canónico es **build-index → validate → embed**.

```bash
npm run build-index   # genera index/catalog.json + index/relations.json desde content/
npm run validate      # valida todas las entradas contra el schema (debe dar 0 errores)
npm run embed         # embeddings incrementales (provider ONNX) hacia embeddings/vectors/
```

| Script | Comando real | Resultado |
|---|---|---|
| `build-index` | `node scripts/build-index.mjs` | `catalog.json` (78 entries) + `relations.json` |
| `validate` | `node scripts/validate.mjs` | `78 entries checked / 0 errors` |
| `embed` | `node scripts/embed.mjs --provider onnx` | `chunks embedded: N · reused: M · files removed: K` |

Variantes:

```bash
npm run embed:mock    # usa el provider mock (sin CLI externo)
npm run embed:force   # re-embebe todo, ignorando el fingerprint
```

### Embeddings incrementales (por qué es rápido)

`embed.mjs` calcula un **fingerprint determinístico por chunk**:

```
fingerprint = sha256(entryId + chunkType + text)
```

En cada corrida: **reusa** el vector si el fingerprint ya existe (mismo modelo), **embebe**
sólo los chunks nuevos o modificados, y **elimina** los vectores huérfanos. El resultado es
idéntico a un embed completo, pero sólo paga el costo de lo que cambió.

> Nota operativa: el bridge ONNX es lento en entradas grandes y `embed.mjs` vuelca su resumen
> **sólo al final**; un stdout vacío a mitad de corrida es normal. El progreso se mide por la
> cantidad de archivos en `embeddings/vectors/`.

---

## Búsqueda

```bash
npm run search -- "drag and drop reorderable list"
```

Ejemplo de salida:

```
1. Sortable List [component/input]   score=0.8146
   cult-ui/input/sortable-list
2. Feature Voting [component/poll]   score=0.2951
   cult-ui/poll/feature-voting
```

Cómo funciona:

1. La consulta se embebe con el mismo modelo que el corpus.
2. Se calcula **similitud coseno** contra todos los chunks en un vector store en memoria.
3. Los hits a nivel de chunk se **agregan a nivel de entrada** y se enriquecen con `catalog.json`.

Flags útiles:

```bash
npm run search -- "Reorder.Group values onReorder" --type code   # sólo chunks de código
npm run search -- "hugeicons popover command" --k 5              # top-5 resultados
npm run search -- "morphing surface" --entry cult-ui/effect/morph-surface  # acotar a una entrada
```

| Flag | Efecto |
|---|---|
| `--type <chunkType>` | Filtra por tipo de chunk (`code`, `dependency`, `technique`, …). |
| `--k <N>` | Cantidad de resultados (top-N). |
| `--entry <id>` | Restringe la búsqueda a una entrada concreta. |
| `--provider <mock\|onnx>` | Selecciona el provider de embeddings (por defecto `onnx`). |

> Las entradas están redactadas en español; el modelo `all-MiniLM-L6-v2` es EN-céntrico, por
> lo que las consultas en español rankean mejor que las consultas EN sobre contenido ES. La
> búsqueda por nombres exactos y por código (chunks `code`) funciona en cualquier idioma.

---

## Filosofía

La KB es **conocimiento, no una librería**. El contenido nunca se compila, empaqueta ni
publica; el único runtime es el tooling (indexado, validación, embeddings, búsqueda).

- **`entry.json` es la única fuente de verdad.** Todo lo demás (`notes.md`, `prompts.md`,
  índices, vectores) deriva de él o lo elabora, y nunca lo contradice.
- **`source/*.tsx` se conserva verbatim.** El código es *evidencia*: se guarda tal como viene
  del registry, sin resumir ni corregir.
- **Nunca se inventan props ni dependencias.** Las props se extraen del source real; las
  dependencias, del JSON del registry.
- **Sólo se documenta lo que existe** en el source y el registry. Si el registry es
  inconsistente (por ejemplo, un import no declarado), se documenta como *observación* — no se
  corrige ni se infiere.

---

## Qué NO se versiona

Se excluyen deliberadamente los **artefactos derivados reconstruibles** y el runtime local:

| Ignorado | Motivo |
|---|---|
| `embeddings/vectors/` | Vectores regenerables con `npm run embed`. |
| `embeddings/models/` | Pesos del modelo ONNX, descargables bajo demanda (grandes). |
| `index/hnsw/`, `index/*.bin` | Índices vectoriales binarios reconstruibles. |
| `node_modules/` | Dependencias de runtime del tooling. |
| `*.log`, caches, `.env*` | Logs, cachés y secretos: estado local, nunca fuente. |

> `index/catalog.json` y `index/relations.json` **sí** se versionan a propósito: son chicos,
> legibles y útiles para queries no-semánticas y para revisar diffs.

---

## Roadmap

Ideas futuras (aún **no** implementadas):

- [ ] **MCP Server** — exponer la KB (`search`, `get_entry`, `related_entries`, `search_by_dependency`, …) a través de MCP.
- [ ] **Búsqueda híbrida** — combinar recuperación semántica (embeddings) con léxica (catalog/keywords).
- [ ] **Generación automática de ejemplos** — poblar `examples/` a partir del source y los prompts.
- [x] **Integración con Claude Code** — vía [`SKILL.md`](./SKILL.md) (`npx skills add Santi-coronel/ui-kit`).
- [ ] **Integración con Cursor**.
- [ ] **Integración con OpenAI Codex**.

---

## Licencia

**MIT License** para el tooling y la estructura de este repositorio.

El código fuente ingerido en `content/**/source/` proviene de **Cult UI** y conserva su
licencia y atribución originales (**MIT**), registradas en el campo `provenance` de cada
`entry.json`.
