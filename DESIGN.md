# Design Documentation: AI Knowledge Base & Customer Service Copilot

## 1. Why MERN Stack Was Chosen

- **MongoDB**: Flexible schema for document metadata and chunk records; supports storing vector embeddings in arrays; can be extended to use Atlas Vector Search for production-scale similarity search. Document-oriented model fits “chunk + embedding” records well.
- **Express**: Lightweight, unopinionated backend for REST APIs (document ingestion, query, health). Easy to add middleware (CORS, rate limiting, auth) and keep the AI pipeline separate from HTTP handling.
- **React**: Component-based UI for chat, message list, source citations, and document upload. Single-page experience with clear state (messages, loading, sources) and good fit for real-time interaction.
- **Node.js**: Same language on frontend and backend (JavaScript), large ecosystem (OpenAI SDK, Mongoose), and async-first model suited to I/O-heavy workflows (DB, embedding API, LLM API).

Together, MERN allows a single team to build and maintain the full stack with consistent tooling and minimal context switching.

---

## 2. How Document Chunking Works

Chunking turns long documents into smaller segments so that:
- Each segment fits within embedding model input limits.
- Retrieval returns the most relevant *parts* of documents, not entire files.
- Semantic coherence is preserved where possible.

**Strategy implemented:**

- **Split by paragraphs**: Content is split on double newlines (`\n\s*\n`) so that natural paragraph boundaries are respected.
- **Chunk size**: A target maximum of ~1,800 characters per chunk (and a minimum of ~200) keeps chunks within typical embedding limits while avoiding tiny fragments.
- **Section titles**: Short lines that look like headers (e.g. under 100 chars, no trailing period) are detected and stored as `sectionTitle` for that chunk, improving citation clarity.
- **No overlap**: Chunks do not overlap; each span of text appears in one chunk to avoid duplicate retrieval. Overlap can be added later if needed for boundary issues.

Chunking is implemented in `server/src/services/chunkingService.js` and used during ingestion and in the seed script.

---

## 3. Embedding Strategy

- **Model**: OpenAI `text-embedding-3-small` (1536 dimensions). Good balance of cost, speed, and quality for semantic search.
- **When embeddings are created**: Only at ingestion time. Each chunk’s text is sent to the embeddings API; the returned vector is stored in the `DocumentChunk` collection in MongoDB.
- **Batch usage**: The ingestion path uses batch embedding (multiple chunks per API call) where possible to reduce latency and cost.
- **Input length**: Chunk text is trimmed and limited to 8,000 characters before sending to the API to stay within model limits.
- **Query embedding**: Each user question is embedded with the same model so that query and chunk vectors live in the same space for similarity comparison.

Embeddings are stored in a field that is not returned by default in API responses (`select: false` in the schema) to keep payloads small; they are explicitly selected only when running similarity search.

---

## 4. How Hallucination Is Avoided

- **Retrieval-first**: The system never answers from the LLM alone. For every question, the flow is: embed query → retrieve top-k chunks → pass *only* those chunks as context to the LLM.
- **Strict system prompt**: The LLM is instructed to answer *only* from the provided context and to say “I don’t have that information in our knowledge base” when the answer is not in the context. It is told not to invent or assume information.
- **Low temperature**: Answer generation uses a low temperature (0.2) to reduce creativity and keep outputs factual and consistent with the context.
- **Source citations**: Every answer is tied to specific document chunks. The UI shows which documents and sections were used, so users can verify and so the system does not present unsourced information as internal knowledge.

These measures keep responses grounded in ingested documents and make it clear when the knowledge base does not contain relevant information.

---

## 5. How Source Citations Are Generated

- **At query time**: After vector search, the top-k chunks are returned with metadata: `documentName`, `documentType`, `sectionTitle`, `chunkIndex`, and similarity `score`.
- **Passed to the LLM**: The same chunks (with document name and section) are formatted into the context string so the model can reference them in its answer.
- **Returned to the client**: The API response includes an `sources` array: one entry per retrieved chunk, with document name, type, section title, chunk index, and (optionally) relevance score.
- **UI**: The React app displays this list in a “Sources” sidebar (or equivalent on small screens), so each answer is clearly tied to specific documents and sections. No citation is shown for answers that do not use retrieved chunks (e.g. “no documents” or error messages).

Citations are therefore generated from the same retrieval result that was used to generate the answer, ensuring consistency between what the model saw and what is cited.

---

## 6. Scalability Considerations

- **Vector search**: The current implementation loads chunk embeddings into memory and computes cosine similarity in the application. This is fine for small to medium knowledge bases (e.g. hundreds to low thousands of chunks). For larger scale, MongoDB Atlas Vector Search or a dedicated vector DB (e.g. Pinecone, Weaviate) should be used so that similarity search is done in the database with proper indexing.
- **Embedding storage**: Storing 1536-dimension vectors in MongoDB is acceptable at moderate scale; for very large corpora, a dedicated vector store can reduce latency and cost.
- **Rate limiting**: The query endpoint is rate-limited (e.g. 60 requests per 15 minutes per IP) to protect the backend and external APIs (OpenAI). Limits can be tuned or made role-based as needed.
- **Chunking and indexing**: Ingestion is synchronous per document. For large batches, a job queue (e.g. Bull, BullMQ) and background workers would allow non-blocking ingestion and retries.
- **Caching**: Repeated or similar questions could be cached (e.g. by hashed question or by embedding similarity to recent queries) to reduce LLM and embedding calls.

---

## 7. Security Considerations

- **API keys**: The OpenAI API key is read from environment variables (e.g. `.env`) and never sent to the client. The server is the only component that calls OpenAI.
- **Rate limiting**: Applied on the query route to mitigate abuse and control cost. Document ingestion can be rate-limited or restricted to authenticated/admin users in production.
- **Input validation**: Document ingestion and query endpoints validate required fields (name, type, content; question). Request body size is limited (e.g. 1 MB) to avoid oversized payloads.
- **CORS**: CORS is enabled with defaults suitable for development; in production, origin should be restricted to the frontend’s domain.
- **Database**: MongoDB connection string and credentials belong in environment variables. In production, use TLS and restrict network access to the database.
- **Future**: Authentication (e.g. JWT, sessions), role-based access (e.g. who can ingest documents vs. who can query), and audit logging would strengthen security for multi-tenant or sensitive deployments.

---

## 8. Future Improvements

- **MongoDB Atlas Vector Search**: Create a vector index on the `embedding` field and use `$vectorSearch` for retrieval instead of in-memory similarity, improving scale and latency.
- **Role-based access**: Different permissions for viewing answers, ingesting documents, and managing knowledge bases.
- **Multiple knowledge bases**: Allow separate collections or namespaces per team/product and let users or admins choose which base to query.
- **Feedback system**: Thumbs up/down (or more detailed feedback) on answers, stored with question/answer/sources for tuning retrieval and prompts.
- **Conversation memory**: Persist conversation history per user/session and optionally include recent turns in context for follow-up questions.
- **Document upload UI**: Support file upload (PDF, DOCX, TXT) with server-side parsing and extraction of text before chunking and ingestion.
- **Streaming responses**: Stream LLM tokens to the client for a more responsive chat experience.
- **Monitoring**: Logging, metrics (latency, error rates, token usage), and alerting for ingestion and query pipelines.
