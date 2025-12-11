import React from 'react';

const StepCard = ({ number, title, description, image }) => (
    <div className="step-card">
        <div className="step-number">{number}</div>
        <div className="step-details">
            <h4 className="step-title">{title}</h4>
            <p className="step-description">{description}</p>
        </div>
        {image && <img src={image} alt={title} className="step-image" />}
    </div>
);

const HowItWorksSection = () => (
    <section className="how-it-works-section">
        <div className="container">
            <h2 className="section-title">How it Works</h2>
            <p className="section-subtitle">Four simple steps to transform your LinkedIn prospecting</p>
            
            <div className="steps-grid">
                <StepCard
                    number="1"
                    title="Install the Extension"
                    description="Add our extension to your Chrome browser from the Web Store"
                    image="/Group 1171278237.png"
                />
                <StepCard
                    number="2"
                    title="Browse LinkedIn"
                    description="Start browsing LinkedIn Sales Navigator with enriched insights"
                    image="/Group 2147224125.png"
                />
                <StepCard
                    number="3"
                    title="Get Enriched Data"
                    description="Get verified emails, phone numbers and company details instantly"
                    image="/Group 2147224137.png"
                />
                <StepCard
                    number="4"
                    title="Sync to CRM Instantly"
                    description="Sync contacts with messages and notes directly to your CRM"
                    image="/Group 2147224153.png"
                />
            </div>
            
            <div className="cta-button-group">
                <a href="#explore" className="btn-primary">Explore More</a>
            </div>
        </div>
    </section>
);

export default HowItWorksSection;
