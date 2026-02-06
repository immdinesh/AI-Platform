/**
 * Document chunking strategy:
 * - Split by paragraphs first, then merge small chunks to meet min size.
 * - Max chunk size ~500 tokens (~2000 chars) to fit embedding context and keep semantic units.
 * - Overlap is optional; we use no overlap to avoid duplicate retrieval.
 */

const MAX_CHUNK_CHARS = 1800;
const MIN_CHUNK_CHARS = 200;
const PARAGRAPH_SPLIT = /\n\s*\n/;

/**
 * Split raw document content into overlapping-friendly chunks.
 * Tries to break on paragraph boundaries to keep semantic coherence.
 */
export function chunkDocument(content, sectionTitle = '') {
  if (!content || typeof content !== 'string') return [];

  const paragraphs = content.split(PARAGRAPH_SPLIT).map((p) => p.trim()).filter(Boolean);
  const chunks = [];
  let current = '';
  let currentTitle = sectionTitle;

  for (const para of paragraphs) {
    // Detect section headers (short lines that might be titles)
    const couldBeTitle = para.length < 100 && !para.endsWith('.');
    if (couldBeTitle && current.length > MIN_CHUNK_CHARS) {
      flushChunk();
      currentTitle = para;
      current = para + '\n\n';
      continue;
    }

    const next = current ? current + '\n\n' + para : para;
    if (next.length >= MAX_CHUNK_CHARS) {
      if (current.length >= MIN_CHUNK_CHARS) {
        flushChunk();
        current = para;
      } else {
        current = next;
      }
    } else {
      current = next;
    }
  }

  function flushChunk() {
    if (current.trim()) {
      chunks.push({ content: current.trim(), sectionTitle: currentTitle });
    }
    current = '';
    currentTitle = '';
  }

  flushChunk();
  return chunks;
}
