/*
 * Embedding provider factory — TOOLING ONLY.
 *
 * Selects an EmbeddingProvider implementation by name. Keeps scripts decoupled
 * from concrete providers: they only know 'mock' | 'onnx'.
 */

import { LocalEmbeddingProvider } from './local-embedding-provider.mjs';
import { OnnxEmbeddingProvider } from './onnx-embedding-provider.mjs';

export function createEmbeddingProvider(name = 'mock', opts = {}) {
  switch (String(name || 'mock').toLowerCase()) {
    case 'mock':
      return new LocalEmbeddingProvider(opts);
    case 'onnx':
      return new OnnxEmbeddingProvider(opts);
    default:
      throw new Error(`unknown --provider '${name}' (use: mock | onnx)`);
  }
}
