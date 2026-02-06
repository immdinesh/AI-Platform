import React, { useState } from 'react';
import './DocumentUpload.css';

const API_BASE = '/api';

const DOC_TYPES = [
  { value: 'faq', label: 'FAQ' },
  { value: 'policy', label: 'Policy' },
  { value: 'guide', label: 'Guide' },
  { value: 'manual', label: 'Manual' },
];

function DocumentUpload({ onSuccess, onCancel }) {
  const [name, setName] = useState('');
  const [type, setType] = useState('faq');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !content.trim()) {
      setError('Name and content are required.');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/documents/ingest`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), type, content: content.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');
      onSuccess();
      setName('');
      setContent('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="document-upload">
      <h3>Add document</h3>
      <form onSubmit={handleSubmit}>
        <label>
          Document name
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Product FAQs"
          />
        </label>
        <label>
          Type
          <select value={type} onChange={(e) => setType(e.target.value)}>
            {DOC_TYPES.map((t) => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
        </label>
        <label>
          Content (paste full text)
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Paste your document content here..."
            rows={8}
          />
        </label>
        {error && <p className="upload-error">{error}</p>}
        <div className="upload-actions">
          <button type="button" className="btn btn-ghost" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Ingesting…' : 'Ingest document'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default DocumentUpload;
