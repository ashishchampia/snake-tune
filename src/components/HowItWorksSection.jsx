import React from 'react';

function HowItWorksSection() {
  return (
    <div className="lt-how">
      <div className="lt-step">
        <div className="lt-step-icon">🎤</div>
        <div className="lt-step-title">Enable Microphone</div>
        <div className="lt-step-desc">Give the game access to your microphone to detect notes.</div>
      </div>

      <div className="lt-step">
        <div className="lt-step-icon">🎸</div>
        <div className="lt-step-title">Play Guitar Notes</div>
        <div className="lt-step-desc">Strum or pluck notes — pitch detection analyzes them in real time.</div>
      </div>

      <div className="lt-step">
        <div className="lt-step-icon">⬆️⬅️⬇️➡️</div>
        <div className="lt-step-title">Control the Snake</div>
        <div className="lt-step-desc">Mapped notes control the snake to navigate and score.</div>
      </div>
    </div>
  );
}

export default HowItWorksSection;
