import React from 'react';

// --- 1. HEADER / NAVIGATION BAR ---
const Header = () => (
    <header className="navbar">
        <div className="container">
            <div className="logo">
                <img src="/Leadcrm Logo.png" alt="Company Logo" />
            </div>
            <nav className="nav-links">
                <a href="#">Products</a>
                <a href="#">Solutions</a>
                <a href="#">Pricing</a>
                <a href="#">Resources</a>
                <a href="#">Customers</a>
            </nav>
            <div className="cta-buttons">
                <a href="#" className="btn-login">Login</a>
                <a href="#" className="btn-contact">Contact Sales</a>
            </div>
        </div>
    </header>
);

// --- 2. HERO SECTION ---
const HeroSection = () => (
    <section className="hero-section">
        <div className="container">
            <h1 className="hero-title">
                LinkedIn CRM Integration<br />
                Capture, Sync and Enrich in <span className="highlight">Both Ways</span>
            </h1>
            <p className="hero-subtitle">
                Keep data in sync and up-to-date across your LinkedIn ecosystem and CRM.
            </p>
            <div className="hero-cta">
                <a href="#" className="btn-get-started">Get Started</a>
                <a href="#" className="btn-book-demo">Book a Demo</a>
            </div>
            <div className="hero-integrations">
                <img src="/chrome.png" alt="Available in Chrome Web Store" />
            </div>
        </div>
    </section>
);

// --- 3. CHALLENGES SECTION ---
const ComparisonPoint = ({ text, highlight, isCRM }) => {
    return (
        <li className={`comparison-point ${isCRM ? 'crm-point' : 'linkedin-point'}`}>
            {isCRM ? (
                <img src="/Frame.png" alt="X" className="status-icon" />
            ) : (
                // Using a CSS checkmark for the 'With LeadCRM' side
                <span className="status-check">✓</span>
            )}
            <p>
                {text}
                {highlight && <span className="highlight-tag">{highlight}</span>}
            </p>
        </li>
    );
};

const ChallengesSection = () => {
    const withoutLeadCRM = [
        { text: "Copying LinkedIn contacts to CRM manually plus losing conversation history", highlight: "3+ Hours wasted daily" },
        { text: "LinkedIn profiles missing Email and Phones from 700M+ Database", highlight: "60% Data incomplete" },
        { text: "Can't see existing CRM contacts when browsing LinkedIn profiles", highlight: "Zero context available" },
        { text: "Writing messages manually plus no AI assistant for reply, invite or comments.", highlight: "No smart assistance" },
    ];

    const withLeadCRM = [
        "Complete Bi-Directional Sync: Automatically sync contacts, messages, and notes between LinkedIn and your CRM in real time.",
        "700M+ Contacts & Enrichment: Get verified emails and phone numbers from a vast global database.",
        "CRM Overlay on LinkedIn: See full CRM insights directly on LinkedIn profiles without switching tabs.",
        "AI Response + Templates & Bulk Exports: Save time with AI-drafted replies, pre-built templates, and one-click data exports.",
    ];

    return (
        <section className="challenges-section">
            <div className="container">
                <h2 className="section-title">Every LinkedIn Prospector faces these daily challenges</h2>

                <div className="comparison-container">
                    {/* LEFT CARD: WITHOUT LeadCRM */}
                    <div className="comparison-card without-crm">
                        <img src="/Frame 1171278223.png" alt="Sales Navigator Screenshot" className="card-screenshot" />
                        <h3 className="card-header-title">Without LeadCRM</h3>
                        <ul className="comparison-list">
                            {withoutLeadCRM.map((item, index) => (
                                <ComparisonPoint key={index} text={item.text} highlight={item.highlight} isCRM={true} />
                            ))}
                        </ul>
                    </div>

                    {/* RIGHT CARD: WITH LeadCRM */}
                    <div className="comparison-card with-crm">
                        <img src="/Frame 1171278228.png" alt="Sync with CRM Screenshot" className="card-screenshot" />
                        <h3 className="card-header-title">With LeadCRM <span className="save-hours">4+ Hours/day Saved</span></h3>
                        <ul className="comparison-list">
                            {withLeadCRM.map((text, index) => (
                                <ComparisonPoint key={index} text={text} isCRM={false} />
                            ))}
                        </ul>
                    </div>
                </div>

                <p className="save-monthly-text">Save 90+ hours every Month</p>
                <div className="solution-cta">
                <img src="/chrome-1.png" alt="Get a Free Trial Now!" className="cta-trial-image" />
                </div>
            </div>
        </section>
    );
};

// --- 4. TWO-WAY SYNC SECTION ---
const SyncStepCard = ({ step, title, description, imageSrc }) => (
    <div className="sync-step-card">
        <div className="step-number">{step}</div>
        <div className="step-content">
            <h4 className="step-title">{title}</h4>
            <p className="step-description">{description}</p>
        </div>
        <div className="step-image">
            <img src={imageSrc} alt={title} />
        </div>
    </div>
);

const TwoWaySyncSection = () => {
    const syncSteps = [
        {
            step: 1,
            title: "LinkedIn Contact Capture",
            description: "Capture prospect/account contacts & company profile from LinkedIn/Sales Navigator to CRM.",
            imageSrc: "/Group 1171278237.png"
        },
        {
            step: 2,
            title: "Two-way Data Sync",
            description: "Sync activities, notes, and tasks between CRM and LinkedIn Sales Navigator/profile.",
            imageSrc: "/Group 2147224125.png"
        },
        {
            step: 3,
            title: "Auto-enrich CRM Data",
            description: "Automatically enrich contact and company data in CRM using LinkedIn profiles.",
            imageSrc: "/Group 2147224137.png"
        },
        {
            step: 4,
            title: "LinkedIn Power BI for Lead Management",
            description: "Visualize LinkedIn engagement data in Power BI for actionable insights on lead performance.",
            imageSrc: "/Group 2147224153.png"
        },
    ];

    return (
        <section className="two-way-sync-section">
            <div className="container">
                <h2 className="sync-section-title">
                    <span className="highlight">In Both Ways:</span> Capture, Sync, and Enrich Data
                </h2>
                <div className="sync-steps-container">
                    {syncSteps.map((item) => (
                        <SyncStepCard
                            key={item.step}
                            step={item.step}
                            title={item.title}
                            description={item.description}
                            imageSrc={item.imageSrc}
                        />
                    ))}
                </div>
                <div className="solution-cta">
                    <a href="#" className="btn-get-started large-btn">Explore More</a>
                </div>
            </div>
        </section>
    );
};


// --- 5. DETAILED DATA SOLUTION SECTION ---

const TestimonialCard = ({ quote, authorName, authorTitle, companyLogo, avatarSrc }) => (
    <div className="testimonial-card">
        <blockquote className="quote">"{quote}"</blockquote>
        <div className="author-info">
            <img src={avatarSrc} alt={authorName} className="author-avatar" />
            <div className="author-details">
                <p className="author-name">**{authorName}**</p>
                <p className="author-title">{authorTitle}</p>
            </div>
        </div>
        <div className="company-logo-badge">
            <img src={companyLogo} alt="Company Logo" />
        </div>
    </div>
);

const SolutionFeatureCard = ({ title, points, imageSrc }) => (
    <div className="solution-feature-card">
        <div className="feature-header">
            <h4>{title}</h4>
            <div className="feature-points">
                <ul>
                    {points.map((point, index) => (
                        <li key={index}>{point}</li>
                    ))}
                </ul>
            </div>
        </div>
        <div className="feature-image">
            <img src={imageSrc} alt={title} />
        </div>
    </div>
);

const DataSolutionSection = () => {
    const testimonials = [
        {
            quote: "The seamless integration saved our sales team countless hours on manual data entry, leading to higher adoption rates.",
            authorName: "Jane Doe",
            authorTitle: "CRM Manager",
            companyLogo: "/Salesforce Integration.png",
            avatarSrc: "/Ellipse 121.png"
        },
    ];

    const featureData = [
        {
            title: "LinkedIn Contact & Company Profile Capture to CRM",
            points: ["Capture LinkedIn profiles as Contacts/Accounts.", "Capture Company details to CRM Account.", "Custom mapping of fields.", "Automated deduplication checks."],
            imageSrc: "/Group 1171278237.png"
        },
        {
            title: "Two-way Sync of Engagement Data",
            points: ["Sync InMail, messages & notes.", "Sync activities, tasks, and meetings.", "Filter and customize sync records.", "Real-time and scheduled sync options."],
            imageSrc: "/Group 2147224125.png"
        }
    ];

    return (
        <section className="data-solution-section">
            <div className="container">
                <h2 className="section-title-small">Explore Detailed Data Solutions</h2>

                <div className="testimonials-container">
                    <TestimonialCard {...testimonials[0]} />
                    {/* Placeholders for smaller testimonials/columns */}
                    <div className="other-testimonials">
                        <div className="small-testimonial-placeholder"></div>
                        <div className="small-testimonial-placeholder"></div>
                    </div>
                </div>

                <div className="solution-features-container">
                    {featureData.map((feature, index) => (
                        <SolutionFeatureCard key={index} {...feature} />
                    ))}
                </div>

                <div className="mid-section-diagram">
                    <h2 className="section-title">Seamlessly Connect LinkedIn to Your CRM</h2>
                    <p className="diagram-subtitle">Visualize how data flows between your platforms.</p>
                    <img src="/grid blocks 1.png" alt="Data flow diagram" className="data-flow-image" />
                </div>

            </div>
        </section>
    );
};

// --- 6. POWER BI VISUALIZATION ---
const PowerBiSection = () => (
    <section className="powerbi-section">
        <div className="container">
            <h2 className="section-title white-text">
                Quick Look into the LinkedIn Power BI for Smarter Lead Management
            </h2>
            <div className="powerbi-content">
                <img src="/Product hunt banner image.png" alt="Power BI Dashboard Preview" className="dashboard-preview-img" />
                <div className="solution-cta">
                    <a href="#" className="btn-get-started large-btn">View Detailed Power BI Demo</a>
                </div>
            </div>
        </div>
    </section>
);


// --- 7. FOOTER ---
const Footer = () => (
    <footer className="main-footer">
        <div className="container footer-grid">
            <div className="footer-col branding-col">
                <img src="/Leadcrm Logo.png" alt="Company Logo" className="footer-logo" />
                <p className="copyright">&copy; {new Date().getFullYear()} LeadCRM. All Rights Reserved.</p>
            </div>
            <div className="footer-col">
                <h4>Products</h4>
                <ul><li><a href="#">Product 1</a></li><li><a href="#">Product 2</a></li><li><a href="#">API</a></li><li><a href="#">Pricing</a></li></ul>
            </div>
            <div className="footer-col">
                <h4>Solutions</h4>
                <ul><li><a href="#">Sales Enablement</a></li><li><a href="#">Marketing Automation</a></li><li><a href="#">Data Enrichment</a></li><li><a href="#">Integrations</a></li></ul>
            </div>
            <div className="footer-col">
                <h4>Company</h4>
                <ul><li><a href="#">About Us</a></li><li><a href="#">Contact Sales</a></li><li><a href="#">Careers</a></li><li><a href="#">Blog</a></li></ul>
            </div>
            <div className="footer-col">
                <h4>Resources</h4>
                <ul><li><a href="#">Help Center</a></li><li><a href="#">Documentation</a></li><li><a href="#">Case Studies</a></li><li><a href="#">Sitemap</a></li></ul>
            </div>
        </div>
        <div className="footer-bottom">
            <div className="container legal-links">
                <a href="#">Terms & Conditions</a>
                <a href="#">Privacy Policy</a>
                <a href="#">Cookie Policy</a>
            </div>
        </div>
    </footer>
);


// --- 8. FLOATING CTAs ---
const FloatingCTAs = () => (
    <div className="floating-ctas">
        {/* Red Button (Contact Sales) */}
        <a href="#" className="floating-btn red-btn" title="Contact Sales">
            {/* The provided Ellipse image is just the background color, assuming we need a white icon inside */}
            <span className="floating-icon-placeholder">📞</span> 
        </a>
        {/* Green Button (Live Chat/Sync) */}
        <a href="#" className="floating-btn green-btn" title="Live Chat">
            <img src="/6220901 1.png" alt="Chat/Sync" className="floating-icon"/>
        </a>
    </div>
);


// --- MAIN APP COMPONENT ---
const App = () => {
    return (
        <>
            <Header />
            <main>
                <HeroSection />
                <ChallengesSection />
                <TwoWaySyncSection />
                <DataSolutionSection />
                <PowerBiSection />
            </main>
            <Footer />
            <FloatingCTAs />
        </>
    );
};

export default App;