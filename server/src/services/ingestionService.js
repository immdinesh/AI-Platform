import Document from '../models/Document.js';
import DocumentChunk from '../models/DocumentChunk.js';
import { chunkDocument } from './chunkingService.js';
import { getEmbeddings } from './embeddingService.js';

/**
 * Ingest a document: chunk, embed, and store in MongoDB.
 */
export async function ingestDocument(name, type, content) {
  const doc = await Document.create({ name, type, content, status: 'pending' });

  try {
    const chunks = chunkDocument(content);
    if (chunks.length === 0) {
      doc.status = 'failed';
      await doc.save();
      return { success: false, documentId: doc._id, error: 'No chunks produced' };
    }

    const texts = chunks.map((c) => c.content);
    const embeddings = await getEmbeddings(texts);

    const chunkDocs = chunks.map((chunk, i) => ({
      documentId: doc._id,
      documentName: name,
      documentType: type,
      chunkIndex: i,
      content: chunk.content,
      sectionTitle: chunk.sectionTitle || '',
      embedding: embeddings[i],
    }));

    await DocumentChunk.insertMany(chunkDocs);
    doc.chunkCount = chunkDocs.length;
    doc.status = 'indexed';
    await doc.save();

    return { success: true, documentId: doc._id, chunkCount: chunkDocs.length };
  } catch (err) {
    doc.status = 'failed';
    await doc.save();
    throw err;
  }
}
