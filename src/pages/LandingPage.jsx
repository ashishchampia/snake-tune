import React from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import FeaturesSection from '../components/FeaturesSection';
import HowItWorksSection from '../components/HowItWorksSection';
import CTASection from '../components/CTASection';
import './LandingPage.css';

function LandingPage() {
  return (
    <div className="lt-landing-root">
      <Navbar />

      <main className="lt-container">
        <div className="lt-hero-row">
          <HeroSection />
        </div>

        <div className="lt-features-row">
          <FeaturesSection />
        </div>

        <div className="lt-how-row">
          <HowItWorksSection />
        </div>

        <div className="lt-cta-row">
          <CTASection />
        </div>
      </main>
    </div>
  );
}

export default LandingPage;
