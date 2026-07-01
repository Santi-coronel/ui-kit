#!/usr/bin/env node
/*
 * ui-kb knowledge validator  —  TOOLING ONLY (the only runtime in this repo).
 *
 * Validates Knowledge Entries against schema/entry.schema.json + structural rules.
 * It does NOT embed, index, build, compile, or package anything.
 * The content is knowledge, never a package.
 *
 * Zero dependencies on purpose: pure Node, no npm install, no node_modules.
 * Implements the subset of JSON Schema Draft 2020-12 our schemas actually use
 * (type, required, properties, additionalProperties:false, items, enum, const,
 *  pattern, minLength, format[uri|date], and $ref to enums.json / local #).
 * Can be upgraded to Ajv later behind this same entry point if complexity grows.
 *
 * Usage:
 *   node scripts/validate.mjs                 # validate every entry under content/
 *   node scripts/validate.mjs content/cult-ui/hero/hero-dithering
 */

import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, relative, resolve, sep, isAbsolute } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SCHEMA_DIR = join(ROOT, 'schema');
const CONTENT_DIR = join(ROOT, 'content');
const INDEX_DIR = join(ROOT, 'index');

function loadJson(p) {
  return JSON.parse(readFileSync(p, 'utf8'));
}

const entrySchema = loadJson(join(SCHEMA_DIR, 'entry.schema.json'));
const sourceSchema = loadJson(join(SCHEMA_DIR, 'source.schema.json'));
const enums = loadJson(join(SCHEMA_DIR, 'enums.json'));

/* ---------------- minimal JSON Schema (Draft 2020-12 subset) ---------------- */

function pointerGet(doc, pointer) {
  if (!pointer || pointer === '/') return doc;
  const parts = pointer.split('/').slice(1).map((p) => p.replace(/~1/g, '/').replace(/~0/g, '~'));
  let cur = doc;
  for (const part of parts) cur = cur == null ? undefined : cur[part];
  return cur;
}

function resolveRef(ref) {
  if (ref.startsWith('enums.json#')) return pointerGet(enums, ref.slice('enums.json#'.length));
  if (ref.startsWith('#')) return pointerGet(entrySchema, ref.slice(1));
  throw new Error(`Unsupported $ref: ${ref}`);
}

function typeOf(v) {
  if (v === null) return 'null';
  if (Array.isArray(v)) return 'array';
  if (typeof v === 'number' && Number.isInteger(v)) return 'integer';
  return typeof v;
}

function matchesType(v, t) {
  if (Array.isArray(t)) return t.some((tt) => matchesType(v, tt));
  const a = typeOf(v);
  if (t === 'number') return a === 'number' || a === 'integer';
  if (t === 'integer') return a === 'integer';
  return a === t;
}

const FORMATS = {
  uri: (s) => /^[a-z][a-z0-9+.-]*:\/\/.+/i.test(s),
  date: (s) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s)),
};

function validate(data, schema, path, errors) {
  if (schema.$ref) return validate(data, resolveRef(schema.$ref), path, errors);

  if (schema.const !== undefined && data !== schema.const)
    errors.push(`${path}: must equal ${JSON.stringify(schema.const)}`);

  if (schema.enum && !schema.enum.includes(data))
    errors.push(`${path}: ${JSON.stringify(data)} is not one of ${JSON.stringify(schema.enum)}`);

  if (schema.type && !matchesType(data, schema.type)) {
    errors.push(`${path}: expected type ${JSON.stringify(schema.type)}, got ${typeOf(data)}`);
    return; // further checks are unsafe on wrong type
  }

  if (typeof data === 'string') {
    if (schema.minLength !== undefined && data.length < schema.minLength)
      errors.push(`${path}: shorter than minLength ${schema.minLength}`);
    if (schema.pattern && !new RegExp(schema.pattern).test(data))
      errors.push(`${path}: does not match pattern ${schema.pattern}`);
    if (schema.format && FORMATS[schema.format] && !FORMATS[schema.format](data))
      errors.push(`${path}: invalid ${schema.format} format`);
  }

  if (typeOf(data) === 'array' && schema.items)
    data.forEach((item, i) => validate(item, schema.items, `${path}[${i}]`, errors));

  if (typeOf(data) === 'object') {
    if (Array.isArray(schema.required))
      for (const r of schema.required)
        if (!(r in data)) errors.push(`${path}: missing required property '${r}'`);

    if (schema.properties) {
      for (const [key, value] of Object.entries(data)) {
        if (schema.properties[key]) {
          validate(value, schema.properties[key], `${path}/${key}`, errors);
        } else if (schema.additionalProperties === false) {
          errors.push(
            `${path}/${key}: unexpected property (additionalProperties:false) — distribution/build fields are not allowed`,
          );
        }
      }
    }
  }
}

/* ---------------- structural (knowledge integrity) checks ---------------- */

function validateEntryDir(dir) {
  const errors = [];
  const relDir = relative(CONTENT_DIR, dir).split(sep).join('/');

  // 1. required file present (golden rule: only entry.json is required; notes/prompts optional)
  const entryPath = join(dir, 'entry.json');
  if (!existsSync(entryPath)) return { relDir, errors: [`missing required file entry.json`] };

  let data;
  try {
    data = loadJson(entryPath);
  } catch (e) {
    return { relDir, errors: [`entry.json: invalid JSON — ${e.message}`] };
  }

  // 2. JSON Schema validation
  validate(data, entrySchema, 'entry', errors);

  // 3 + 4. id valid (pattern handled by schema) + id matches the on-disk path
  const expectedId = relDir;
  if (data.id && data.id !== expectedId)
    errors.push(`entry/id: '${data.id}' does not match path-derived id '${expectedId}'`);

  // 5. provenance.source matches id source segment
  const idSource = String(data.id || '').split('/')[0];
  if (data.provenance && data.provenance.source && idSource && data.provenance.source !== idSource)
    errors.push(
      `entry/provenance/source: '${data.provenance.source}' must equal id source '${idSource}'`,
    );

  // 6. artifact files exist
  (data.artifacts || []).forEach((a, i) => {
    if (a && a.path && !existsSync(join(dir, a.path)))
      errors.push(`entry/artifacts[${i}]/path: file not found '${a.path}'`);
  });

  // 7. relation targets exist (when present)
  const rel = data.relations || {};
  for (const key of ['relatedEntries', 'composesWith', 'alternativeTo', 'basedOn']) {
    (rel[key] || []).forEach((refId, i) => {
      const refDir = join(CONTENT_DIR, ...String(refId).split('/'));
      if (!existsSync(join(refDir, 'entry.json')))
        errors.push(`entry/relations/${key}[${i}]: referenced entry not found '${refId}'`);
    });
  }

  return { relDir, errors };
}

function findEntryDirs(base) {
  const out = [];
  if (!existsSync(base)) return out;
  for (const name of readdirSync(base)) {
    const p = join(base, name);
    if (!statSync(p).isDirectory()) continue;
    if (existsSync(join(p, 'entry.json'))) out.push(p);
    out.push(...findEntryDirs(p));
  }
  return out;
}

/* ---------------- sources (extension) ---------------- */

function findSourceFiles(base) {
  const out = [];
  if (!existsSync(base)) return out;
  for (const name of readdirSync(base)) {
    const p = join(base, name);
    if (!statSync(p).isDirectory()) continue;
    const sf = join(p, 'source.json');
    if (existsSync(sf)) out.push(sf);
  }
  return out;
}

function validateSourceFile(file) {
  const rel = relative(CONTENT_DIR, file).split(sep).join('/');
  const errors = [];
  let data;
  try {
    data = loadJson(file);
  } catch (e) {
    return { rel, errors: [`source.json: invalid JSON — ${e.message}`] };
  }
  validate(data, sourceSchema, 'source', errors);
  const folder = relative(CONTENT_DIR, dirname(file)).split(sep).join('/');
  if (data.id && data.id !== folder)
    errors.push(`source/id: '${data.id}' must equal source folder '${folder}'`);
  return { rel, errors };
}

// Every entry's provenance.source must have a content/<source>/source.json
function crossCheckEntrySources(entryDirs) {
  const errors = [];
  for (const dir of entryDirs) {
    const entryPath = join(dir, 'entry.json');
    if (!existsSync(entryPath)) continue;
    let data;
    try {
      data = loadJson(entryPath);
    } catch {
      continue;
    }
    const src = data && data.provenance && data.provenance.source;
    const relDir = relative(CONTENT_DIR, dir).split(sep).join('/');
    if (src && !existsSync(join(CONTENT_DIR, src, 'source.json')))
      errors.push(`${relDir}: entry.provenance.source '${src}' has no content/${src}/source.json`);
  }
  return errors;
}

/* ---------------- derived index (extension) ---------------- */

function validateIndex(entryDirs) {
  const errors = [];

  const entries = [];
  for (const dir of entryDirs) {
    const ep = join(dir, 'entry.json');
    if (!existsSync(ep)) continue;
    let d;
    try {
      d = loadJson(ep);
    } catch {
      continue;
    }
    entries.push(d);
  }

  const entryIds = entries.map((e) => e.id).filter(Boolean);
  const idSet = new Set(entryIds);

  // no duplicate ids
  const idCount = {};
  for (const id of entryIds) idCount[id] = (idCount[id] || 0) + 1;
  for (const [id, c] of Object.entries(idCount))
    if (c > 1) errors.push(`duplicate entry id '${id}' (${c} occurrences)`);

  // no duplicate slugs within the same source
  const slugCount = {};
  for (const e of entries) {
    const src = e.provenance && e.provenance.source;
    if (!src || !e.slug) continue;
    const key = `${src}::${e.slug}`;
    slugCount[key] = (slugCount[key] || 0) + 1;
  }
  for (const [key, c] of Object.entries(slugCount))
    if (c > 1) {
      const [src, slug] = key.split('::');
      errors.push(`duplicate slug '${slug}' within source '${src}' (${c} occurrences)`);
    }

  // catalog.json must contain exactly all entries
  const catalogPath = join(INDEX_DIR, 'catalog.json');
  if (!existsSync(catalogPath)) {
    errors.push('index/catalog.json not found — run: node scripts/build-index.mjs');
  } else {
    let catalog = null;
    try {
      catalog = loadJson(catalogPath);
    } catch (e) {
      errors.push(`index/catalog.json: invalid JSON — ${e.message}`);
    }
    if (Array.isArray(catalog)) {
      const catIds = new Set(catalog.map((c) => c.id));
      for (const id of idSet) if (!catIds.has(id)) errors.push(`index/catalog.json: missing entry '${id}'`);
      for (const id of catIds) if (!idSet.has(id)) errors.push(`index/catalog.json: stale entry '${id}' (not in content/)`);
    } else if (catalog !== null) {
      errors.push('index/catalog.json: expected an array');
    }
  }

  // relations.json must contain exactly all entries, and every target must exist
  const relPath = join(INDEX_DIR, 'relations.json');
  if (!existsSync(relPath)) {
    errors.push('index/relations.json not found — run: node scripts/build-index.mjs');
  } else {
    let relations = null;
    try {
      relations = loadJson(relPath);
    } catch (e) {
      errors.push(`index/relations.json: invalid JSON — ${e.message}`);
    }
    if (relations && typeof relations === 'object' && !Array.isArray(relations)) {
      const relKeys = new Set(Object.keys(relations));
      for (const id of idSet) if (!relKeys.has(id)) errors.push(`index/relations.json: missing entry '${id}'`);
      for (const id of relKeys) if (!idSet.has(id)) errors.push(`index/relations.json: stale entry '${id}' (not in content/)`);
      for (const [id, rel] of Object.entries(relations)) {
        for (const key of ['relatedEntries', 'composesWith', 'alternativeTo', 'basedOn']) {
          for (const target of rel[key] || []) {
            if (!idSet.has(target))
              errors.push(`index/relations.json: '${id}'.${key} -> '${target}' does not exist`);
          }
        }
      }
    } else if (relations !== null) {
      errors.push('index/relations.json: expected an object');
    }
  }

  return errors;
}

/* ---------------- main ---------------- */

function main() {
  const arg = process.argv[2];
  let dirs;
  if (arg) {
    const dir = isAbsolute(arg) ? arg : resolve(process.cwd(), arg);
    dirs = [dir];
  } else {
    dirs = findEntryDirs(CONTENT_DIR);
  }

  console.log('ui-kb knowledge validator');
  console.log('─────────────────────────');

  if (dirs.length === 0) {
    console.log('No entries found under content/. Nothing to validate.');
    return;
  }

  let totalErrors = 0;
  for (const dir of dirs) {
    const { relDir, errors } = validateEntryDir(dir);
    if (errors.length === 0) {
      console.log(`✓ ${relDir}`);
    } else {
      totalErrors += errors.length;
      console.log(`✗ ${relDir}`);
      for (const e of errors) console.log(`    • ${e}`);
    }
  }

  // --- sources (extension) ---
  const sourceFiles = findSourceFiles(CONTENT_DIR);
  if (sourceFiles.length > 0) {
    console.log('Sources:');
    for (const file of sourceFiles) {
      const { rel, errors } = validateSourceFile(file);
      if (errors.length === 0) {
        console.log(`✓ ${rel}`);
      } else {
        totalErrors += errors.length;
        console.log(`✗ ${rel}`);
        for (const e of errors) console.log(`    • ${e}`);
      }
    }
  }

  // --- entry <-> source cross-check (extension) ---
  const crossErrors = crossCheckEntrySources(dirs);
  if (crossErrors.length > 0) {
    console.log('Cross-check:');
    totalErrors += crossErrors.length;
    for (const e of crossErrors) console.log(`    • ${e}`);
  }

  // --- derived index (extension) ---
  const indexErrors = validateIndex(dirs);
  console.log('Index:');
  if (indexErrors.length === 0) {
    console.log('✓ catalog.json & relations.json in sync');
  } else {
    totalErrors += indexErrors.length;
    for (const e of indexErrors) console.log(`    • ${e}`);
  }

  console.log('─────────────────────────');
  console.log(`${dirs.length} ${dirs.length === 1 ? 'entry' : 'entries'} checked`);
  console.log(`${totalErrors} ${totalErrors === 1 ? 'error' : 'errors'}`);
  process.exitCode = totalErrors > 0 ? 1 : 0;
}

main();
