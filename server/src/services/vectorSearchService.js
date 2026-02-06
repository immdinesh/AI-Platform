import DocumentChunk from '../models/DocumentChunk.js';

/**
 * Cosine similarity between two vectors.
 */
function cosineSimilarity(a, b) {
  if (a.length !== b.length) return 0;
  let dot = 0, normA = 0, normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  return denom === 0 ? 0 : dot / denom;
}

/**
 * Retrieve top-k document chunks by vector similarity.
 * Fetches chunks with embeddings, computes cosine similarity in memory.
 */
export async function findSimilarChunks(queryEmbedding, topK = 5) {
  const chunks = await DocumentChunk.find({}).select('+embedding');
  const withScore = chunks.map((chunk) => ({
    chunk,
    score: cosineSimilarity(queryEmbedding, chunk.embedding),
  }));
  withScore.sort((a, b) => b.score - a.score);
  return withScore.slice(0, topK).map(({ chunk, score }) => ({
    documentName: chunk.documentName,
    documentType: chunk.documentType,
    sectionTitle: chunk.sectionTitle,
    content: chunk.content,
    chunkIndex: chunk.chunkIndex,
    score,
  }));
}
