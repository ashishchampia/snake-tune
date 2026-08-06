import React from 'react';
import { useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  return (
    <header className="lt-navbar">
      <div className="lt-navbar-left">
        <div className="lt-logo">SnakeTune</div>
      </div>

      <div className="lt-navbar-right">
        <button className="lt-play-btn" onClick={() => navigate('/game')}>Play Now</button>
      </div>
    </header>
  );
}

export default Navbar;
