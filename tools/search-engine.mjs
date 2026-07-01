/*
 * SearchEngine — TOOLING ONLY. Zero dependencies.
 *
 * Definitive public retrieval API. Composes an EmbeddingProvider (to embed the
 * query) and a VectorStore (to find nearest chunks), then aggregates chunk hits
 * into entry-level results. This is the surface a future MCP server will wrap.
 *
 *   search(query, { k, filter, candidates }) -> [
 *     { entryId, score, best:{chunkType,text,score}, chunks:[...], meta? }
 *   ]
 *
 * Swapping the VectorStore implementation (e.g. AgentDB/HNSW) does not change
 * this API.
 */

import { readFileSync, existsSync } from 'node:fs';

export class SearchEngine {
  constructor({ provider, store, catalog = null }) {
    this.provider = provider;
    this.store = store;
    this.catalog = catalog; // optional Map<id, catalogItem> for enrichment
  }

  async search(query, { k = 5, filter, candidates } = {}) {
    const qv = await this.provider.embed(query);
    const want = candidates ?? Math.max(k * 20, 50);
    const hits = await this.store.query(qv, { k: want, filter });

    // Aggregate chunk hits into entry-level results (entry score = best chunk).
    const byEntry = new Map();
    for (const h of hits) {
      const cur = byEntry.get(h.entryId);
      if (!cur) {
        byEntry.set(h.entryId, { entryId: h.entryId, score: h.score, best: h, chunks: [h] });
      } else {
        cur.chunks.push(h);
        if (h.score > cur.score) {
          cur.score = h.score;
          cur.best = h;
        }
      }
    }

    let results = [...byEntry.values()].sort((a, b) => b.score - a.score).slice(0, k);
    if (this.catalog) {
      results = results.map((r) => ({ ...r, meta: this.catalog.get(r.entryId) || null }));
    }
    return results;
  }
}

// Helper: load index/catalog.json into a Map for result enrichment (read-only).
export function loadCatalog(path) {
  if (!existsSync(path)) return null;
  const arr = JSON.parse(readFileSync(path, 'utf8'));
  const m = new Map();
  for (const item of arr) m.set(item.id, item);
  return m;
}
