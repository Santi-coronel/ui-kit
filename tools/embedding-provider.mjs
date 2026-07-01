/*
 * EmbeddingProvider — abstract contract. TOOLING ONLY.
 *
 * Decoupled from any concrete model. Implementations (mock, ONNX, ...) extend
 * this and implement embed(). embedMany() defaults to mapping embed().
 *
 * Surface (nothing else):
 *   embed(text)        -> Promise<number[]>
 *   embedMany(texts)   -> Promise<number[][]>
 */

export class EmbeddingProvider {
  // eslint-disable-next-line no-unused-vars
  async embed(text) {
    throw new Error('EmbeddingProvider.embed() not implemented');
  }

  async embedMany(texts) {
    const out = [];
    for (const t of texts) out.push(await this.embed(t));
    return out;
  }
}
