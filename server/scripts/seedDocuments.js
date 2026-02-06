import 'dotenv/config';
import mongoose from 'mongoose';
import Document from '../src/models/Document.js';
import DocumentChunk from '../src/models/DocumentChunk.js';
import { mockDocuments } from '../data/mockDocuments.js';
import { chunkDocument } from '../src/services/chunkingService.js';
import { getEmbeddings } from '../src/services/embeddingService.js';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ai-knowledge-base';

async function seed() {
  if (!process.env.OPENAI_API_KEY) {
    console.error('OPENAI_API_KEY is required to generate embeddings. Set it in .env');
    process.exit(1);
  }

  await mongoose.connect(MONGODB_URI);
  console.log('Connected to MongoDB');

  await DocumentChunk.deleteMany({});
  await Document.deleteMany({});
  console.log('Cleared existing documents and chunks');

  for (const doc of mockDocuments) {
    console.log(`Ingesting: ${doc.name}...`);
    const chunks = chunkDocument(doc.content);
    const texts = chunks.map((c) => c.content);
    const embeddings = await getEmbeddings(texts);

    const created = await Document.create({
      name: doc.name,
      type: doc.type,
      content: doc.content,
      chunkCount: chunks.length,
      status: 'indexed',
    });

    const chunkDocs = chunks.map((chunk, i) => ({
      documentId: created._id,
      documentName: doc.name,
      documentType: doc.type,
      chunkIndex: i,
      content: chunk.content,
      sectionTitle: chunk.sectionTitle || '',
      embedding: embeddings[i],
    }));
    await DocumentChunk.insertMany(chunkDocs);
    console.log(`  -> ${chunks.length} chunks indexed`);
  }

  console.log('Seed complete.');
  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
