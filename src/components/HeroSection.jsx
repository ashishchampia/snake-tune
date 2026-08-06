import React from 'react';

function HeroSection() {
  return (
    <div className="lt-hero">
      <div className="lt-hero-text">
        <h1 className="lt-title">SnakeTune</h1>
        <h3 className="lt-subtitle">Control Snake Using Your Guitar</h3>
        <p className="lt-desc">Play Snake using real-time guitar note detection. Improve your note recognition while having fun.</p>
      </div>

      <div className="lt-hero-illustration" aria-hidden="true">
        <svg viewBox="0 0 600 360" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="g1" x1="0" x2="1">
              <stop offset="0" stopColor="#1AFF9B" stopOpacity="0.18" />
              <stop offset="1" stopColor="#00FF66" stopOpacity="0.04" />
            </linearGradient>
            <linearGradient id="g2" x1="0" x2="1">
              <stop offset="0" stopColor="#4DFAB0" stopOpacity="0.28" />
              <stop offset="1" stopColor="#00B33C" stopOpacity="0.06" />
            </linearGradient>
          </defs>

          <rect x="10" y="10" width="580" height="340" rx="18" fill="url(#g1)" />

          <g transform="translate(80,40)">
            <ellipse cx="220" cy="130" rx="140" ry="80" fill="url(#g2)" />
            <circle cx="220" cy="60" r="36" fill="#39ff6b" opacity="0.95" />
            <rect x="40" y="180" width="120" height="10" rx="5" fill="#2c5" opacity="0.9" />
            <path d="M 20 120 C 60 40, 220 20, 320 120" stroke="#39ff6b" strokeWidth="4" strokeOpacity="0.9" fill="none" strokeLinecap="round" />
          </g>

          <g transform="translate(380,220) scale(0.9)">
            <rect x="-30" y="-20" width="120" height="80" rx="10" fill="#0c0f0e" stroke="#1a1f1e" />
            <circle cx="30" cy="20" r="22" fill="#2df07f" />
          </g>

        </svg>
      </div>
    </div>
  );
}

export default HeroSection;
