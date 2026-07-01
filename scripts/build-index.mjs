#!/usr/bin/env node
/*
 * ui-kb index builder — TOOLING ONLY (no deps, no npm, nothing installed).
 *
 * Generates derived, fully reconstructable indexes from content/ (the single
 * source of truth). It NEVER mutates content/. It does not embed, compile,
 * package, or fetch anything.
 *
 *   index/catalog.json    small metadata catalog for non-semantic search
 *   index/relations.json  relation graph, one record per entry id
 *                         (empty arrays when an entry has no relations)
 *
 * Usage:  node scripts/build-index.mjs
 */

import { readFileSync, writeFileSync, readdirSync, statSync, existsSync, mkdirSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const CONTENT_DIR = join(ROOT, 'content');
const INDEX_DIR = join(ROOT, 'index');

const REL_KEYS = ['relatedEntries', 'composesWith', 'alternativeTo', 'basedOn'];

function loadJson(p) {
  return JSON.parse(readFileSync(p, 'utf8'));
}

function findEntryFiles(base) {
  const out = [];
  if (!existsSync(base)) return out;
  for (const name of readdirSync(base)) {
    const p = join(base, name);
    if (!statSync(p).isDirectory()) continue;
    const ef = join(p, 'entry.json');
    if (existsSync(ef)) out.push(ef);
    out.push(...findEntryFiles(p));
  }
  return out;
}

function emptyRelations() {
  return { relatedEntries: [], composesWith: [], alternativeTo: [], basedOn: [] };
}

function main() {
  const files = findEntryFiles(CONTENT_DIR);
  const catalog = [];
  const relations = {};

  for (const file of files) {
    const e = loadJson(file);

    // Only small, non-semantic metadata. NEVER implementationOutline/prompts/notes/artifacts.
    catalog.push({
      id: e.id,
      title: e.title,
      slug: e.slug,
      kind: e.kind,
      category: e.category,
      source: e.provenance ? e.provenance.source : null,
      tags: e.tags || [],
      keywords: e.keywords || [],
      dependencies: (e.dependencies || []).map((d) => d.name),
      externalDependencies: (e.externalDependencies || []).map((d) => d.name),
      confidence: e.confidence ?? null,
      difficulty: e.difficulty ?? null,
    });

    const rel = e.relations || {};
    const out = emptyRelations();
    for (const k of REL_KEYS) out[k] = rel[k] || [];
    relations[e.id] = out;
  }

  // deterministic, diffable output
  catalog.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  const relSorted = {};
  for (const k of Object.keys(relations).sort()) relSorted[k] = relations[k];

  if (!existsSync(INDEX_DIR)) mkdirSync(INDEX_DIR, { recursive: true });
  writeFileSync(join(INDEX_DIR, 'catalog.json'), JSON.stringify(catalog, null, 2) + '\n');
  writeFileSync(join(INDEX_DIR, 'relations.json'), JSON.stringify(relSorted, null, 2) + '\n');

  const n = catalog.length;
  console.log('ui-kb index builder');
  console.log('─────────────────────────');
  console.log(`✓ index/catalog.json   (${n} ${n === 1 ? 'entry' : 'entries'})`);
  console.log(`✓ index/relations.json (${Object.keys(relSorted).length} ${Object.keys(relSorted).length === 1 ? 'entry' : 'entries'})`);
}

main();
