import { Fragment } from 'react';
import type { Message } from './ChatLayout';
import './MessageBubble.css';

interface MessageBubbleProps {
  message: Message;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isBot = message.role === 'bot';
  
  // Format time (e.g., "10:30 AM")
  const formatter = new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: 'numeric',
    hour12: true
  });
  const timeString = formatter.format(message.timestamp);

  // A simple markdown rendering function for basic **bold** and `code` etc
  // In a real app we might use react-markdown, but we implement basic inline rendering safely here
  const renderContent = (text: string) => {
    // Basic substitution for paragraphs
    const paragraphs = text.split('\n\n');
    return paragraphs.map((part, i) => (
      <p key={i}>
        {part.split('\n').map((line, j) => (
          <Fragment key={j}>
            {line}
            {j < part.split('\n').length - 1 && <br />}
          </Fragment>
        ))}
      </p>
    ));
  };

  return (
    <div className={`message-wrapper ${isBot ? 'bot-wrapper' : 'user-wrapper'} animate-fade-in`}>
      {isBot && (
        <div className="message-avatar bot-avatar">
          🌿
        </div>
      )}
      
      <div className="message-content-container">
        <div className="message-meta">
          <span className="message-sender">{isBot ? 'Botanica' : 'You'}</span>
          <span className="message-time">{timeString}</span>
        </div>
        
        <div className={`message-bubble ${isBot ? 'bot-bubble' : 'user-bubble'}`}>
          <div className="message-text">
            {renderContent(message.content)}
          </div>
        </div>
      </div>
    </div>
  );
}
