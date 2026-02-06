import express from 'express';
import { getEmbedding } from '../services/embeddingService.js';
import { findSimilarChunks } from '../services/vectorSearchService.js';
import { generateAnswer } from '../services/llmService.js';

const router = express.Router();
const TOP_K = 5;

/** Process a user question: retrieve chunks, generate answer, return with sources */
router.post('/', async (req, res) => {
  try {
    const { question } = req.body;
    if (!question || typeof question !== 'string') {
      return res.status(400).json({ error: 'Missing or invalid question' });
    }

    const queryEmbedding = await getEmbedding(question.trim());
    const chunks = await findSimilarChunks(queryEmbedding, TOP_K);

    if (chunks.length === 0) {
      return res.json({
        answer: "I don't have any documents in the knowledge base yet. Please add documents first.",
        sources: [],
      });
    }

    const answer = await generateAnswer(question, chunks);

    const sources = chunks.map((c) => ({
      documentName: c.documentName,
      documentType: c.documentType,
      sectionTitle: c.sectionTitle,
      chunkIndex: c.chunkIndex,
      score: Math.round(c.score * 100) / 100,
    }));

    res.json({ answer, sources, chunks: chunks.map((c) => ({ ...c, score: undefined })) });
  } catch (err) {
    console.error('Query error:', err);
    res.status(500).json({ error: err.message || 'Query failed' });
  }
});

export default router;
