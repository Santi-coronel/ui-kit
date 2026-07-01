/*
 * LocalEmbeddingProvider — TOOLING ONLY. Zero dependencies.
 *
 * First version: deterministic MOCK vectors (hash -> vector) so the whole
 * embedding pipeline can be built and validated WITHOUT a real model yet.
 * It is NOT semantically meaningful. The ONNX model plugs in later at the
 * marked integration point, keeping the EmbeddingProvider surface unchanged.
 */

import { createHash } from 'node:crypto';
import { EmbeddingProvider } from './embedding-provider.mjs';

const DEFAULT_DIM = 256;

export class LocalEmbeddingProvider extends EmbeddingProvider {
  constructor({ dim = DEFAULT_DIM } = {}) {
    super();
    this.dim = dim;
    this.model = 'mock-local';
    // --- ONNX integration point (future) ---
    // Load the onnxruntime session + tokenizer here and switch embed() to use it.
    // The EmbeddingProvider contract (embed/embedMany) stays identical.
  }

  async embed(text) {
    return mockVector(String(text ?? ''), this.dim);
  }
}

// Deterministic hash -> normalized vector. Placeholder until ONNX.
function mockVector(text, dim) {
  const vec = new Array(dim).fill(0);
  let seed = createHash('sha256').update(text.toLowerCase()).digest();
  let i = 0;
  while (i < dim) {
    for (let b = 0; b < seed.length && i < dim; b++, i++) {
      vec[i] = (seed[b] / 255) * 2 - 1; // map byte -> [-1, 1]
    }
    seed = createHash('sha256').update(seed).digest(); // deterministic expansion
  }
  const mag = Math.sqrt(vec.reduce((s, v) => s + v * v, 0)) || 1;
  return vec.map((v) => Number((v / mag).toFixed(6))); // L2-normalized, compact
}
