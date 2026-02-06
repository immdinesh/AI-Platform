import express from 'express';
import Document from '../models/Document.js';
import { ingestDocument } from '../services/ingestionService.js';

const router = express.Router();

/** List all ingested documents */
router.get('/', async (req, res) => {
  try {
    const docs = await Document.find().sort({ createdAt: -1 });
    res.json(docs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/** Ingest a new document (JSON body: name, type, content) */
router.post('/ingest', async (req, res) => {
  try {
    const { name, type, content } = req.body;
    if (!name || !type || !content) {
      return res.status(400).json({ error: 'Missing name, type, or content' });
    }
    const result = await ingestDocument(name, type, content);
    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
