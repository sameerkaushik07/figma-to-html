import React from 'react';

const JoinCommunitySection = () => (
    <section className="join-community-section">
        <div className="community-header">
            <div className="container">
                <div className="header-content">
                    <h2 className="header-title">Your LinkedIn Powerhouse for Smarter Lead Management</h2>
                    <div className="header-tags">
                        <span className="tag">LinkedIn Automation</span>
                        <span className="tag">Sales Prospecting</span>
                        <span className="tag">CRM Integration</span>
                    </div>
                </div>
            </div>
        </div>

        <div className="community-body">
            <div className="container">
                <h2 className="section-title">Join Thousands of Professionals Using LeadCRM</h2>
                <p className="community-subtitle">Grow your business with the most powerful LinkedIn automation tool</p>
                
                <div className="community-features">
                    <div className="feature-item">
                        <span className="feature-number">10K+</span>
                        <span className="feature-text">Active Users</span>
                    </div>
                    <div className="feature-item">
                        <span className="feature-number">500K+</span>
                        <span className="feature-text">Contacts Synced Monthly</span>
                    </div>
                    <div className="feature-item">
                        <span className="feature-number">50M+</span>
                        <span className="feature-text">Hours Saved</span>
                    </div>
                </div>
                
                {/* <div className="community-showcase">
                    <img src="/Product hunt banner image.png" alt="Community showcase" className="community-image" />
                </div> */}
                
                <div className="cta-button-group">
                    <a href="#join" className="btn-primary">Start Your Free Trial</a>
                </div>
            </div>
        </div>
    </section>
);

export default JoinCommunitySection;
