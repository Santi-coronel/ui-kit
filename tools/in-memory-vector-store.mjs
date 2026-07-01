/*
 * InMemoryVectorStore — TOOLING ONLY. Zero dependencies.
 *
 * Simple brute-force cosine search over all chunk vectors held in memory.
 * Correct but O(n) — intended to be swapped for AgentDB/HNSW later behind the
 * unchanged VectorStore interface.
 */

import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { VectorStore } from './vector-store.mjs';

export class InMemoryVectorStore extends VectorStore {
  constructor() {
    super();
    this.records = [];
  }

  async add(records) {
    for (const r of records) this.records.push(r);
    return this.records.length;
  }

  async query(vector, { k = 10, filter } = {}) {
    const f = normalizeFilter(filter);
    const scored = [];
    for (const r of this.records) {
      if (!matchFilter(r, f)) continue;
      scored.push({
        id: r.id,
        entryId: r.entryId,
        chunkType: r.chunkType,
        text: r.text,
        score: cosine(vector, r.vector),
      });
    }
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, k);
  }

  // Convenience loader for the ui-kb embeddings/vectors/ layout.
  // NOT part of the VectorStore contract — backend-specific.
  static async fromVectorsDir(dir) {
    const store = new InMemoryVectorStore();
    if (!existsSync(dir)) return store;
    const records = [];
    for (const file of readdirSync(dir)) {
      if (!file.endsWith('.json')) continue;
      const data = JSON.parse(readFileSync(join(dir, file), 'utf8'));
      const entryId = file.replace(/\.json$/, '').split('__').join('/');
      (data.chunks || []).forEach((c, i) => {
        records.push({
          id: `${entryId}#${c.chunkType}#${i}`,
          entryId,
          chunkType: c.chunkType,
          text: c.text,
          vector: c.vector,
        });
      });
    }
    await store.add(records);
    return store;
  }
}

function cosine(a, b) {
  if (!a || !b || a.length !== b.length) return 0;
  let dot = 0;
  let na = 0;
  let nb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    na += a[i] * a[i];
    nb += b[i] * b[i];
  }
  const denom = Math.sqrt(na) * Math.sqrt(nb);
  return denom === 0 ? 0 : dot / denom;
}

function normalizeFilter(filter) {
  if (!filter) return null;
  const norm = {};
  for (const key of ['chunkType', 'entryId']) {
    if (filter[key] == null) continue;
    norm[key] = Array.isArray(filter[key]) ? filter[key] : [filter[key]];
  }
  return Object.keys(norm).length ? norm : null;
}

function matchFilter(record, f) {
  if (!f) return true;
  for (const key of Object.keys(f)) {
    if (!f[key].includes(record[key])) return false;
  }
  return true;
}
