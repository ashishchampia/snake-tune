import React from 'react';

function FeaturesSection() {
  return (
    <div className="lt-features">
      <div className="lt-feature-card">
        <div className="lt-feature-title">🎸 Real-Time Pitch Detection</div>
        <div className="lt-feature-desc">Uses your microphone to recognize guitar notes instantly.</div>
      </div>

      <div className="lt-feature-card">
        <div className="lt-feature-title">🐍 Fun Gameplay</div>
        <div className="lt-feature-desc">Control the snake using musical notes instead of keyboard arrows.</div>
      </div>

      <div className="lt-feature-card">
        <div className="lt-feature-title">🎯 Multiple Difficulty Modes</div>
        <div className="lt-feature-desc">Easy, Medium and Hard modes with different note mappings.</div>
      </div>
    </div>
  );
}

export default FeaturesSection;
