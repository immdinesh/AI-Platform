import mongoose from 'mongoose';

const documentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, required: true }, // faq, policy, guide, manual
  content: { type: String, required: true },
  chunkCount: { type: Number, default: 0 },
  status: { type: String, enum: ['pending', 'indexed', 'failed'], default: 'pending' },
}, {
  timestamps: true,
});

const Document = mongoose.model('Document', documentSchema);
export default Document;
