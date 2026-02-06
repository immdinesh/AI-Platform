import mongoose from 'mongoose';

const documentChunkSchema = new mongoose.Schema({
  documentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Document', required: true },
  documentName: { type: String, required: true },
  documentType: { type: String, required: true }, // e.g. 'faq', 'policy', 'guide', 'manual'
  chunkIndex: { type: Number, required: true },
  content: { type: String, required: true },
  sectionTitle: { type: String, default: '' },
  embedding: {
    type: [Number],
    required: true,
    select: false, // don't return by default in JSON to reduce payload
  },
}, {
  timestamps: true,
});

// Index for vector similarity (MongoDB 6.0+ vector search)
// For in-app cosine similarity we query all and compute; for Atlas we could use $vectorSearch
documentChunkSchema.index({ documentId: 1, chunkIndex: 1 });

const DocumentChunk = mongoose.model('DocumentChunk', documentChunkSchema);
export default DocumentChunk;
