import React from 'react';


// Dummy components for logos/icons (in a real app these would be SVGs or image imports)
const HubSpotLogo = () => <svg viewBox="0 0 24 24" fill="#FF7A59" className="crm-logo-icon"><circle cx="12" cy="12" r="10"/></svg>;
const PipedriveLogo = () => <svg viewBox="0 0 24 24" fill="#58C39F" className="crm-logo-icon"><path d="M12 2L2 22h20L12 2z"/></svg>;
const SalesforceLogo = () => <svg viewBox="0 0 24 24" fill="#00A1E0" className="crm-logo-icon"><rect x="4" y="4" width="16" height="16" rx="2"/></svg>;
const LeadCRMLogo = () => <span className="logo-emoji">🚀</span>; // Placeholder for the small logo in the top badge

const HeroSection = () => (
    <section className="hero-section">
        <div className="hero-content">
            {/* Top Badge */}
            <div className="top-badge">
                <LeadCRMLogo />
                <span>Thousands of Professional using LeadCRM</span>
            </div>

            {/* Main Title */}
            <h1 className="hero-title">
                LinkedIn CRM Integration<br />
                Capture, Sync and Enrich in  <span className="highlight-text">Both Ways</span>
            </h1>

            {/* Subtitle/Description */}
            <p className="hero-subtitle">
                Automatically sync LinkedIn prospects to your CRM and overlay existing CRM contacts on <br />
                LinkedIn profiles. Complete bi-directional integration with HubSpot, Salesforce, and Pipedrive.
            </p>

            {/* Works With Section (The CRM Logos Block) */}
            <div className="works-with-container">
                <div className="works-with-label">Works with</div>
                <div className="crm-logos">
                    {/* These icons must match the exact colors and shapes in the image */}
                    <div className="crm-logo-pill hubspot-bg"><HubSpotLogo /></div>
                    <div className="crm-logo-pill pipedrive-bg"><PipedriveLogo /></div>
                    <div className="crm-logo-pill salesforce-bg"><SalesforceLogo /></div>
                </div>
            </div>

            {/* Ratings and Buttons */}
            <div className="ratings-and-buttons">
                {/* Rating 1 - Chrome Web Store (left) */}
                <div className="rating-block">
                    <span className="rating-emoji">🏆</span>
                    <div className="star-rating">
                        <span>★★★★★</span>
                        <span className="rating-value">5/5</span>
                    </div>
                </div>

                {/* Rating 2 - Pipedrive Marketplace (right) - Based on the visual look, assuming another badge */}
                <div className="rating-block">
                    <span className="rating-emoji">✈️</span>
                    <div className="star-rating">
                        <span>★★★★★</span>
                        <span className="rating-value">5/5</span>
                    </div>
                </div>
            </div>

            <div className="action-buttons">
                <a href="#chrome-web-store" className="btn-dark-badge">
                    Available in <br />
                    **Chrome Web Store**
                </a>
                <a href="#free-trial" className="btn-success">
                    Get a Free Trial Now!
                </a>
            </div>

            {/* Footer Features/Icons */}
            <div className="footer-features">
                <div className="feature-item">
                    <span className="feature-icon">👤</span>
                    Access to **700M+ Contacts**
                </div>
                <div className="feature-item">
                    <span className="feature-icon">🖐️</span>
                    **One click push to CRM**
                </div>
                <div className="feature-item">
                    <span className="feature-icon">🎨</span>
                    Custom Field Mapping
                </div>
                <div className="feature-item">
                    <span className="feature-icon">💻</span>
                    Advanced **Waterfall Enrichment**
                </div>
            </div>
        </div>
    </section>
);

export default HeroSection;