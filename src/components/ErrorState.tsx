

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export default function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="error-container animate-fade-in">
      <div className="error-icon">🥀</div>
      <div className="error-content">
        <h4>Connection Issue</h4>
        <p>{message}</p>
        <button onClick={onRetry} className="retry-btn">
          Try Again
        </button>
      </div>
    </div>
  );
}
