import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const EMBEDDING_MODEL = 'text-embedding-3-small';
const EMBEDDING_DIMENSIONS = 1536;

/**
 * Generate embedding for a single text using OpenAI.
 */
export async function getEmbedding(text) {
  const response = await openai.embeddings.create({
    model: EMBEDDING_MODEL,
    input: text.trim().slice(0, 8000), // API limit
  });
  return response.data[0].embedding;
}

/**
 * Generate embeddings for multiple texts in batch (more efficient).
 */
export async function getEmbeddings(texts) {
  const trimmed = texts.map((t) => t.trim().slice(0, 8000));
  const response = await openai.embeddings.create({
    model: EMBEDDING_MODEL,
    input: trimmed,
  });
  return response.data.sort((a, b) => a.index - b.index).map((d) => d.embedding);
}

export { EMBEDDING_DIMENSIONS, EMBEDDING_MODEL };
