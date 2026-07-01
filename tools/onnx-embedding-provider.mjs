/*
 * OnnxEmbeddingProvider — TOOLING ONLY.
 *
 * Bridges to the user's EXISTING local ONNX infra (ruflo embeddings CLI), so no
 * new dependency is added to this repo — it shells out to the already-installed
 * ruflo (model: Xenova/all-MiniLM-L6-v2, 384-dim, L2-normalized).
 *
 * Fully ENCAPSULATED: the rest of ui-kb (SearchEngine, VectorStore, scripts)
 * never sees ruflo, spawn, onnxruntime, tensors or sessions — only the
 * EmbeddingProvider surface: embed/embedMany -> number[] (L2-normalized),
 * identical to the mock provider. Swapping this bridge (e.g. for an in-process
 * @xenova model, or an MCP transport) touches ONLY this file.
 *
 * NOTE (vs ADR-008): this couples embedding to ruflo at runtime and spawns a
 * process per call (slow at scale). Acceptable for ingestion + single-query
 * search now; revisit if query latency matters.
 */

import { spawnSync } from 'node:child_process';
import { EmbeddingProvider } from './embedding-provider.mjs';

export class OnnxEmbeddingProvider extends EmbeddingProvider {
  constructor({ command = 'npx ruflo@latest embeddings generate', model = null, modelLabel = 'all-MiniLM-L6-v2' } = {}) {
    super();
    this.command = command;
    this.modelOpt = model;
    this.model = `onnx:${model || modelLabel}`; // exposed label, like mock's .model
    this.dim = null;
  }

  async embed(text) {
    // Single-line, shell-safe text (embeddings are robust to this cleanup).
    const safe = String(text ?? '')
      .replace(/\s+/g, ' ')
      .replace(/["`$\\!%^&|<>]/g, ' ')
      .trim();

    let cmd = `${this.command} -t "${safe}" -o json`;
    if (this.modelOpt) cmd += ` -m ${this.modelOpt}`;

    const res = spawnSync(cmd, { shell: true, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });

    if (res.error) {
      throw new Error(
        `OnnxEmbeddingProvider: cannot run ruflo embeddings CLI (${res.error.message}). ` +
          `Is ruflo installed and 'embeddings init' done?`,
      );
    }
    if (res.status !== 0) {
      throw new Error(
        `OnnxEmbeddingProvider: ruflo embeddings exited ${res.status}: ${(res.stderr || '').trim().slice(0, 300)}`,
      );
    }

    const out = res.stdout || '';
    const start = out.indexOf('{');
    const end = out.lastIndexOf('}');
    if (start === -1 || end === -1 || end < start) {
      throw new Error('OnnxEmbeddingProvider: no JSON object found in ruflo output');
    }
    let obj;
    try {
      obj = JSON.parse(out.slice(start, end + 1));
    } catch (e) {
      throw new Error(`OnnxEmbeddingProvider: cannot parse ruflo JSON — ${e.message}`);
    }
    const vec = obj.embedding;
    if (!Array.isArray(vec) || vec.length === 0) {
      throw new Error('OnnxEmbeddingProvider: ruflo output had no embedding array');
    }
    this.dim = vec.length;
    return l2(vec);
  }
  // embedMany() inherited (sequential, one process per text).
}

function l2(v) {
  const m = Math.sqrt(v.reduce((s, x) => s + x * x, 0)) || 1;
  return v.map((x) => x / m);
}
