


import './WelcomeScreen.css';

interface WelcomeScreenProps {
  onSelectPrompt: (prompt: string) => void;
}

export default function WelcomeScreen({ onSelectPrompt }: WelcomeScreenProps) {
  const suggestedPrompts = [
    "How often should I water my snake plant?",
    "Why are the leaves on my Pothos turning yellow?",
    "What are the best low-light indoor plants?",
    "How do I treat spider mites organically?"
  ];

  return (
    <div className="welcome-screen animate-fade-in">
      <div className="welcome-icon">🌱</div>
      <h2>Welcome to Botanica</h2>
      <p>I'm your AI plant care assistant. How can I help your green friends today?</p>
      
      <div className="suggested-prompts">
        {suggestedPrompts.map((prompt, index) => (
          <button 
            key={index}
            className="prompt-chip"
            onClick={() => onSelectPrompt(prompt)}
          >
            {prompt}
          </button>
        ))}
      </div>
    </div>
  );
}
