import React, { useState, useRef, useEffect } from 'react';
import ChatMessage from './components/ChatMessage';
import SourceCitations from './components/SourceCitations';
import DocumentUpload from './components/DocumentUpload';
import DocumentList from './components/DocumentList';
import './App.css';

const API_BASE = '/api';

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sources, setSources] = useState([]);
  const [showUpload, setShowUpload] = useState(false);
  const [documents, setDocuments] = useState([]);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const fetchDocuments = async () => {
    try {
      const res = await fetch(`${API_BASE}/documents`);
      if (res.ok) {
        const data = await res.json();
        setDocuments(data);
      }
    } catch (e) {
      console.error('Failed to fetch documents', e);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const question = input.trim();
    if (!question || loading) return;

    setInput('');
    setMessages((prev) => [...prev, { role: 'user', content: question }]);
    setLoading(true);
    setSources([]);

    try {
      const res = await fetch(`${API_BASE}/query`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question }),
      });
      const data = await res.json();

      if (!res.ok) {
        setMessages((prev) => [
          ...prev,
          { role: 'assistant', content: `Error: ${data.error || 'Request failed'}` },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: data.answer },
      ]);
      setSources(data.sources || []);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: `Network error: ${err.message}` },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const onDocumentAdded = () => {
    setShowUpload(false);
    fetchDocuments();
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <h1 className="logo">Knowledge Base Copilot</h1>
          <p className="tagline">Answers from your internal documents</p>
          <div className="header-actions">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => setShowUpload(!showUpload)}
            >
              {showUpload ? 'Hide upload' : 'Add document'}
            </button>
          </div>
        </div>
      </header>

      {showUpload && (
        <section className="upload-section">
          <DocumentUpload onSuccess={onDocumentAdded} onCancel={() => setShowUpload(false)} />
        </section>
      )}

      {documents.length > 0 && (
        <section className="doc-list-section">
          <DocumentList documents={documents} onRefresh={fetchDocuments} />
        </section>
      )}

      <main className="main">
        <div className="chat-container">
          <div className="messages">
            {messages.length === 0 && (
              <div className="empty-state">
                <p>Ask a question about your knowledge base.</p>
                <p className="hint">e.g. What is the refund policy? How do I reset my password?</p>
              </div>
            )}
            {messages.map((msg, i) => (
              <ChatMessage key={i} role={msg.role} content={msg.content} />
            ))}
            {loading && (
              <div className="message assistant">
                <div className="typing-dots">
                  <span></span><span></span><span></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form className="input-form" onSubmit={handleSubmit}>
            <input
              type="text"
              className="input"
              placeholder="Ask a question..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
            />
            <button type="submit" className="btn btn-primary" disabled={loading}>
              Send
            </button>
          </form>
        </div>

        {sources.length > 0 && (
          <aside className="sources-sidebar">
            <SourceCitations sources={sources} />
          </aside>
        )}
      </main>
    </div>
  );
}

export default App;
