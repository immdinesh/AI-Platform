import React from 'react';
import './SourceCitations.css';

function SourceCitations({ sources }) {
  if (!sources || sources.length === 0) return null;

  return (
    <div className="sources-citations">
      <h3 className="sources-title">Sources</h3>
      <p className="sources-subtitle">Documents used for this answer</p>
      <ul className="sources-list">
        {sources.map((src, i) => (
          <li key={i} className="source-card">
            <span className="source-badge">{src.documentType}</span>
            <span className="source-name">{src.documentName}</span>
            {src.sectionTitle && (
              <span className="source-section">{src.sectionTitle}</span>
            )}
            {typeof src.score === 'number' && (
              <span className="source-score">Relevance: {(src.score * 100).toFixed(0)}%</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SourceCitations;
