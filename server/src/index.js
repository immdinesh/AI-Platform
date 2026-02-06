import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import { connectDB } from './config/db.js';
import documentsRouter from './routes/documents.js';
import queryRouter from './routes/query.js';

const app = express();
const PORT = process.env.PORT || 5000;

if (!process.env.OPENAI_API_KEY) {
  console.warn('Warning: OPENAI_API_KEY not set. Embedding and LLM calls will fail.');
}
if (!process.env.MONGODB_URI) {
  console.warn('Warning: MONGODB_URI not set. Defaulting to localhost.');
}

connectDB();

app.use(cors());
app.use(express.json({ limit: '1mb' }));

// Rate limiting: 60 requests per 15 minutes per IP for query endpoint
const queryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 60,
  message: { error: 'Too many requests, please try again later.' },
});
app.use('/api/query', queryLimiter);

app.use('/api/documents', documentsRouter);
app.use('/api/query', queryRouter);

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
