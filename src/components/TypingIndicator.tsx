
import './TypingIndicator.css';

export default function TypingIndicator() {
  return (
    <div className="typing-container animate-fade-in">
      <div className="typing-avatar">🌿</div>
      <div className="typing-bubble">
        <div className="typing-dot"></div>
        <div className="typing-dot"></div>
        <div className="typing-dot"></div>
      </div>
    </div>
  );
}
