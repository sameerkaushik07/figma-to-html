import React from 'react';

const HeroSection = () => (
    <section className="hero-section">
        <div className="container">
            <div className="hero-content">
                <h1 className="hero-title">
                    LinkedIn CRM Integration<br />
                    Capture, Sync and Enrich in <span className="highlight-text">Both Ways</span>
                </h1>
                <p className="hero-subtitle">
                    Keep data in sync and up-to-date across your LinkedIn ecosystem and CRM.
                </p>
                <div className="hero-buttons">
                    <a href="#get-started" className="btn-primary">Get Started</a>
                    <a href="#book-demo" className="btn-secondary">Book a Demo</a>
                </div>
                <div className="hero-badges">
                    <span className="badge">Available on Chrome Web Store</span>
                </div>
                <div className="hero-icons">
                    <span className="integration-icon">💬</span>
                    <span className="integration-icon">📊</span>
                    <span className="integration-icon">⚙️</span>
                </div>
            </div>
        </div>
    </section>
);

export default HeroSection;
