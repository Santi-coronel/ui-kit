/*
 * VectorStore — abstract contract. TOOLING ONLY.
 *
 * Definitive public surface for vector storage + nearest-neighbour query.
 * A simple in-memory implementation backs it today; it can be replaced by
 * AgentDB/HNSW later WITHOUT changing this interface or its callers.
 *
 * Record shape:
 *   { id, entryId, chunkType, text, vector:number[] }
 *
 * query() returns scored hits (cosine), highest first:
 *   { id, entryId, chunkType, text, score }   // score in [-1, 1]
 *
 * Filters are DECLARATIVE (not JS predicates) so a DB backend can translate
 * them to native queries:
 *   filter = { chunkType?: string|string[], entryId?: string|string[] }
 */

export class VectorStore {
  // eslint-disable-next-line no-unused-vars
  async add(records) {
    throw new Error('VectorStore.add() not implemented');
  }

  // eslint-disable-next-line no-unused-vars
  async query(vector, options) {
    throw new Error('VectorStore.query() not implemented');
  }
}
