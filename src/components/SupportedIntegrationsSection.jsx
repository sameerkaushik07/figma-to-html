import React from 'react';

const IntegrationCard = ({ name, icon, description }) => (
    <div className="integration-card">
        <div className="integration-icon">{icon}</div>
        <h4 className="integration-name">{name}</h4>
        <p className="integration-description">{description}</p>
    </div>
);

const SupportedIntegrationsSection = () => {
    const integrations = [
        {
            name: 'Salesforce',
            icon: '☁️',
            description: 'Sync contacts and activities directly to Salesforce CRM'
        },
        {
            name: 'HubSpot',
            icon: '🎯',
            description: 'Seamless integration with HubSpot sales platform'
        },
        {
            name: 'Pipedrive',
            icon: '📈',
            description: 'Connect LinkedIn data with Pipedrive pipeline'
        },
        {
            name: 'Microsoft Dynamics',
            icon: '🔷',
            description: 'Full integration with Dynamics 365 CRM'
        },
        {
            name: 'Zoho CRM',
            icon: '🌐',
            description: 'Automated data sync with Zoho CRM'
        },
        {
            name: 'Close',
            icon: '✨',
            description: 'Native integration with Close CRM platform'
        },
        {
            name: 'Freshsales',
            icon: '🚀',
            description: 'Connect with Freshsales for lead management'
        },
        {
            name: 'Zendesk',
            icon: '💼',
            description: 'Integrate with Zendesk for support teams'
        }
    ];

    return (
        <section className="supported-integrations-section">
            <div className="container">
                <h2 className="section-title">Our Supported LeadCRM</h2>
                <p className="integrations-subtitle">Integrate with your favorite tools and platforms</p>
                
                <div className="integrations-grid">
                    {integrations.map((integration, index) => (
                        <IntegrationCard
                            key={index}
                            name={integration.name}
                            icon={integration.icon}
                            description={integration.description}
                        />
                    ))}
                </div>
                
                <div className="cta-button-group">
                    <a href="#integrations" className="btn-primary">Explore All Integrations</a>
                </div>
            </div>
        </section>
    );
};

export default SupportedIntegrationsSection;
