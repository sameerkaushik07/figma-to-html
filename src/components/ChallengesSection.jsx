import React from 'react';

const ComparisonCard = ({ title, subtitle, isWithCRM, items, image }) => (
    <div className={`comparison-card ${isWithCRM ? 'with-crm' : 'without-crm'}`}>
        {image && <img src={image} alt={title} className="comparison-image" />}
        <h3 className="comparison-title">
            {title}
            {subtitle && <span className="comparison-badge">{subtitle}</span>}
        </h3>
        <ul className="comparison-list">
            {items.map((item, idx) => (
                <li key={idx} className="comparison-item">
                    {isWithCRM ? (
                        <span className="item-check">✓</span>
                    ) : (
                        <span className="item-x">✕</span>
                    )}
                    <div className="item-content">
                        {typeof item === 'string' ? item : (
                            <>
                                {item.text}
                                {item.highlight && <span className="item-highlight">{item.highlight}</span>}
                            </>
                        )}
                    </div>
                </li>
            ))}
        </ul>
    </div>
);

const ChallengesSection = () => (
    <section className="challenges-section">
        <div className="container">
            <h2 className="section-title">Every LinkedIn Prospector faces these daily challenges</h2>
            
            <div className="comparison-grid">
                <ComparisonCard
                    title="Without LeadCRM"
                    image="/Frame 1171278223.png"
                    isWithCRM={false}
                    items={[
                        {
                            text: "Copying LinkedIn contacts to CRM manually plus losing conversation history",
                            highlight: "3+ Hours wasted daily"
                        },
                        {
                            text: "LinkedIn profiles missing Email and Phones from 700M+ Database",
                            highlight: "60% Data incomplete"
                        },
                        {
                            text: "Can't see existing CRM contacts when browsing LinkedIn profiles",
                            highlight: "Zero context available"
                        },
                        {
                            text: "Writing messages manually plus no AI assistant for reply, invite or comments.",
                            highlight: "No smart assistance"
                        }
                    ]}
                />
                <ComparisonCard
                    title="With LeadCRM"
                    subtitle="4+ Hours/day Saved"
                    image="/Frame 1171278228.png"
                    isWithCRM={true}
                    items={[
                        "Complete Bi-Directional Sync: Automatically sync contacts, messages, and notes between LinkedIn and your CRM in real time.",
                        "700M+ Contacts & Enrichment: Get verified emails and phone numbers from a vast global database.",
                        "CRM Overlay on LinkedIn: See full CRM insights directly on LinkedIn profiles without switching tabs.",
                        "AI Response + Templates & Bulk Exports: Save time with AI-drafted replies, pre-built templates, and one-click data exports."
                    ]}
                />
            </div>
            
            <p className="savings-text">Save 90+ hours every Month</p>
            <div className="cta-button-group">
                <a href="#start-free-trial" className="btn-primary">Get a Free Trial Now!</a>
            </div>
        </div>
    </section>
);

export default ChallengesSection;
