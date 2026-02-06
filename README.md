# AI Knowledge Base & Customer Service Copilot (MERN Stack)

A mini AI-powered Knowledge Base and Customer Service Copilot that ingests internal documents, indexes them with embeddings, and answers user questions with **source-backed, grounded responses**—no hallucination. Built with the MERN stack (MongoDB, Express, React, Node.js).

## Features

- **Document ingestion**: Add documents (FAQs, policies, guides, manuals) via API or UI; content is chunked, embedded, and stored in MongoDB.
- **Semantic search**: User questions are embedded and matched to the most relevant document chunks using vector similarity.
- **Grounded answers**: An LLM generates answers **only** from retrieved chunks; it refuses to answer when the knowledge base lacks relevant information.
- **Source citations**: Every answer shows which documents and sections were used.
- **Chat UI**: Simple chat interface with message history and a sources sidebar.
- **Optional**: Document upload form and list of indexed documents.

## Tech Stack

| Layer      | Technology |
|-----------|------------|
| Frontend  | React.js   |
| Backend   | Node.js, Express.js |
| Database  | MongoDB (Mongoose) |
| Embeddings| OpenAI `text-embedding-3-small` |
| LLM       | OpenAI `gpt-4o-mini` |
| Vector search | In-app cosine similarity (MongoDB stores embeddings) |

## Prerequisites

- **Node.js** 18+
- **MongoDB** (local or Atlas)
- **OpenAI API key** (for embeddings and LLM)

## Setup

### 1. Clone and install dependencies

```bash
cd AI-powered
npm run install:all
```

Or manually:

```bash
npm install
cd server && npm install
cd ../client && npm install
```

### 2. Configure environment

Copy the server env example and set your values:

```bash
cp server/.env.example server/.env
```

Edit `server/.env`:

- `MONGODB_URI` – e.g. `mongodb://localhost:27017/ai-knowledge-base`
- `OPENAI_API_KEY` – your OpenAI API key
- `PORT` – optional; default is 5000

### 3. Seed the knowledge base (mock documents)

With MongoDB running and `OPENAI_API_KEY` set:

```bash
npm run seed
```

This ingests four mock documents: Product FAQs, Refund & Cancellation Policy, Technical Troubleshooting Guide, and Internal Onboarding Manual.

### 4. Run the app

**Option A – Backend and frontend together (from project root):**

```bash
npm run dev
```

**Option B – Run separately:**

```bash
# Terminal 1 – backend
npm run server

# Terminal 2 – frontend
npm run client
```

- Backend: http://localhost:5000  
- Frontend: http://localhost:3000 (proxies API requests to the backend)

## Usage

1. Open http://localhost:3000 in your browser.
2. Ask a question in natural language, e.g.:
   - “What is the refund policy?”
   - “How do I reset my password?”
   - “What are support hours?”
3. Read the answer and check the **Sources** section to see which documents were used.
4. (Optional) Use **Add document** to ingest new content via the form; it will be chunked, embedded, and indexed.

## API Overview

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/documents` | List all ingested documents |
| POST | `/api/documents/ingest` | Ingest a document (body: `name`, `type`, `content`) |
| POST | `/api/query` | Ask a question (body: `question`); returns `answer`, `sources` |
| GET | `/api/health` | Health check |

## Project Structure

```
AI-powered/
├── client/                 # React frontend
│   ├── public/
│   └── src/
│       ├── components/      # ChatMessage, SourceCitations, DocumentUpload, DocumentList
│       ├── App.js, App.css
│       └── index.js, index.css
├── server/                  # Node + Express backend
│   ├── data/
│   │   └── mockDocuments.js # Mock FAQs, policy, guide, manual
│   ├── scripts/
│   │   └── seedDocuments.js # Seed DB with mock docs
│   ├── src/
│   │   ├── config/          # DB connection
│   │   ├── models/          # Document, DocumentChunk
│   │   ├── routes/          # documents, query
│   │   └── services/        # chunking, embedding, vectorSearch, llm, ingestion
│   └── .env.example
├── DESIGN.md                # Design doc (chunking, embeddings, hallucination, etc.)
├── README.md
└── package.json
```

## Documentation

See **[DESIGN.md](./DESIGN.md)** for:

- Why the MERN stack was chosen
- How document chunking works
- Embedding strategy
- How hallucination is avoided
- How source citations are generated
- Scalability and security considerations
- Future improvements

## License

MIT (or as required by your course/organization).
