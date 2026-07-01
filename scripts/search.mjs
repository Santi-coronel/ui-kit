#!/usr/bin/env node
/*
 * ui-kb search — TOOLING ONLY. Zero dependencies.
 *
 * Demonstrates the retrieval engine end-to-end over the existing mock vectors:
 *   query text -> EmbeddingProvider -> VectorStore -> SearchEngine -> results
 *
 * NOTE: with mock-local embeddings the scores are NOT semantically meaningful
 * (an exact text match scores ~1.0; everything else is near-random). Quality
 * arrives when the ONNX provider replaces the mock — no API changes needed.
 *
 * Usage:
 *   node scripts/search.mjs "<query>" [--k N] [--type <chunkType>] [--entry <id>]
 */

import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createEmbeddingProvider } from '../tools/provider-factory.mjs';
import { InMemoryVectorStore } from '../tools/in-memory-vector-store.mjs';
import { SearchEngine, loadCatalog } from '../tools/search-engine.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const VECTORS_DIR = join(ROOT, 'embeddings', 'vectors');
const CATALOG = join(ROOT, 'index', 'catalog.json');

function parseArgs(argv) {
  const args = { _: [], k: 5, type: undefined, entry: undefined, provider: 'mock' };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--k') args.k = Number(argv[++i]);
    else if (a === '--type') args.type = argv[++i];
    else if (a === '--entry') args.entry = argv[++i];
    else if (a === '--provider') args.provider = argv[++i];
    else args._.push(a);
  }
  return args;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const query = args._.join(' ').trim();
  if (!query) {
    console.error('usage: node scripts/search.mjs "<query>" [--k N] [--type <chunkType>] [--entry <id>]');
    process.exitCode = 1;
    return;
  }

  const provider = createEmbeddingProvider(args.provider);
  const store = await InMemoryVectorStore.fromVectorsDir(VECTORS_DIR);
  const catalog = loadCatalog(CATALOG);
  const engine = new SearchEngine({ provider, store, catalog });

  const filter = {};
  if (args.type) filter.chunkType = args.type;
  if (args.entry) filter.entryId = args.entry;

  const results = await engine.search(query, {
    k: args.k,
    filter: Object.keys(filter).length ? filter : undefined,
  });

  const entries = new Set(store.records.map((r) => r.entryId)).size;
  console.log(`ui-kb search · model=${provider.model} · dim=${provider.dim ?? '(unknown)'} · query="${query}"`);
  console.log(`store: ${entries} entries · ${store.records.length} chunks`);
  console.log('─────────────────────────');
  if (results.length === 0) {
    console.log('(no results)');
  } else {
    results.forEach((r, i) => {
      const title = r.meta ? r.meta.title : r.entryId;
      const tag = r.meta ? ` [${r.meta.kind}/${r.meta.category}]` : '';
      console.log(`${i + 1}. ${title}${tag}  score=${r.score.toFixed(4)}`);
      console.log(`   ${r.entryId}`);
      console.log(`   best: ${r.best.chunkType} — "${r.best.text.replace(/\n/g, ' ').slice(0, 70)}"`);
    });
  }
  console.log('─────────────────────────');
  if (provider.model === 'mock-local') {
    console.log('Note: mock-local embeddings → scores are NOT semantic yet (ONNX later).');
  }
}

main().catch((e) => {
  console.error(String(e.message || e));
  process.exitCode = 1;
});
