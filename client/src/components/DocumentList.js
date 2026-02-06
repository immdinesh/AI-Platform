import React from 'react';
import './DocumentList.css';

function DocumentList({ documents, onRefresh }) {
  if (!documents || documents.length === 0) return null;

  return (
    <div className="document-list">
      <div className="document-list-header">
        <span className="document-list-title">Indexed documents</span>
        <button type="button" className="btn-refresh" onClick={onRefresh} title="Refresh">
          ↻
        </button>
      </div>
      <ul className="document-list-items">
        {documents.map((doc) => (
          <li key={doc._id} className="document-list-item">
            <span className="doc-name">{doc.name}</span>
            <span className={`doc-status ${doc.status}`}>{doc.status}</span>
            <span className="doc-meta">{doc.chunkCount} chunks · {doc.type}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DocumentList;
