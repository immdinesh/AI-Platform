import React from 'react';
import './ChatMessage.css';

function ChatMessage({ role, content }) {
  return (
    <div className={`message ${role}`}>
      <div className="message-avatar">
        {role === 'user' ? 'You' : 'AI'}
      </div>
      <div className="message-content">
        {content}
      </div>
    </div>
  );
}

export default ChatMessage;
