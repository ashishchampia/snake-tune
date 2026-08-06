import React from 'react';
import { useNavigate } from 'react-router-dom';

function CTASection() {
  const navigate = useNavigate();

  return (
    <div className="lt-cta-card">
      <div className="lt-cta-title">Ready to Train Your Ear?</div>
      <div className="lt-cta-sub">Play SnakeTune Now</div>
      <button className="lt-cta-play" onClick={() => navigate('/game')}>Play Now</button>
    </div>
  );
}

export default CTASection;
