import React from 'react';

const SolutionCard = ({ icon, title, description }) => (
    <div className="solution-card">
        <div className="solution-icon">{icon}</div>
        <h4 className="solution-title">{title}</h4>
        <p className="solution-description">{description}</p>
    </div>
);

const CompleteSolutionsSection = () => (
    <section className="complete-solutions-section">
        <div className="container">
            <h2 className="section-title">Complete LinkedIn Sales Solutions</h2>
            
            <div className="solutions-grid">
                <SolutionCard
                    icon="👥"
                    title="CRM Synchronization"
                    description="Bi-directional sync between LinkedIn and your CRM platform"
                />
                <SolutionCard
                    icon="📧"
                    title="Email Enrichment"
                    description="Verify and enhance contact information with accurate data"
                />
                <SolutionCard
                    icon="🤖"
                    title="AI-Powered Assistant"
                    description="Intelligent suggestions for outreach and engagement"
                />
                <SolutionCard
                    icon="📊"
                    title="Power BI Integration"
                    description="Visualize LinkedIn data in comprehensive dashboards"
                />
                <SolutionCard
                    icon="⚡"
                    title="Bulk Operations"
                    description="Import and export contacts at scale efficiently"
                />
                <SolutionCard
                    icon="🔗"
                    title="Integrations"
                    description="Works seamlessly with popular CRM platforms"
                />
            </div>
            
            <div className="data-flow-section">
                <h3 className="flow-title">Seamlessly Connect LinkedIn to Your CRM</h3>
                <p className="flow-subtitle">Visualize how data flows between your platforms</p>
                <img src="/grid blocks 1.png" alt="Data flow diagram" className="flow-diagram" />
            </div>
        </div>
    </section>
);

export default CompleteSolutionsSection;
