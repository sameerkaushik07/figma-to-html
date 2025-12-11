


// import React from 'react';

// // Reusing the SolutionCard structure for the smaller top solutions/features
// const TopSolutionCard = ({ icon, title }) => (
//     <div style={{ display: 'flex', alignItems: 'center', margin: '0 20px', textAlign: 'center' }}>
//         <img src={icon} alt={title} style={{ width: '24px', height: '24px', marginRight: '8px' }} />
//         <h4 style={{ fontSize: '16px', fontWeight: '500', color: 'var(--text-dark)' }}>{title}</h4>
//     </div>
// );

// // Component to represent the verified contact card on the left
// const VerifiedContactCard = () => (
//     <div style={{ padding: '20px', backgroundColor: '#fff', borderRadius: 'var(--border-radius-md)', border: '1px solid #eee', width: '45%' }}>
//         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
//             <div style={{ display: 'flex', alignItems: 'center', backgroundColor: '#e6ffe6', color: '#00cc00', padding: '4px 8px', borderRadius: '4px', fontSize: '12px' }}>
//                 Verified Email & Phone
//             </div>
//             <div style={{ display: 'flex', alignItems: 'center', backgroundColor: '#e6f7ff', color: '#0088cc', padding: '4px 8px', borderRadius: '4px', fontSize: '12px' }}>
//                 40+ Search Filters
//             </div>
//         </div>
        
//         <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
//             {/* Using a placeholder for the user image */}
//             <div style={{ width: '60px', height: '60px', borderRadius: '50%', overflow: 'hidden', marginRight: '16px' }}>
//                 <img src="/david-steinhoff-placeholder.jpg" alt="David Steinhoff" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
//             </div>
//             <div>
//                 <h4 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '4px' }}>David Steinhoff</h4>
//                 <p style={{ fontSize: '14px', color: 'var(--text-light)' }}>Found via **snov.io**</p>
//             </div>
//         </div>
        
//         <div style={{ borderTop: '1px solid #eee', paddingTop: '16px' }}>
//             <p style={{ fontSize: '14px', display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
//                 davidsteinoff@gmail.com <span style={{ color: '#00cc00', marginLeft: '8px' }}>✓</span>
//             </p>
//             <p style={{ fontSize: '14px', display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
//                 +1 932 xxx xxx <span style={{ color: '#00cc00', marginLeft: '8px' }}>✓</span>
//             </p>
//             <button style={{ backgroundColor: '#000', color: '#fff', padding: '10px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer', marginTop: '16px' }}>
//                 Contacts Found
//             </button>
//         </div>
//     </div>
// );

// // Component to represent the waterfall enrichment diagram on the right
// const WaterfallDiagram = () => (
//     <div style={{ padding: '20px', backgroundColor: '#fff', borderRadius: 'var(--border-radius-md)', border: '1px solid #eee', width: '45%' }}>
//         <h4 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '16px' }}>If it does not works for you! try our **Advanced Waterfall Enrichment** </h4>
        
//         {/* Waterfall Steps */}
//         <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
//             {/* Vendor 1 */}
//             <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
//                 <p style={{ marginRight: '16px', fontWeight: '700' }}>Vendor 1</p>
//                 <div style={{ display: 'flex', alignItems: 'center', backgroundColor: '#e6f7ff', padding: '8px 16px', borderRadius: '20px', border: '1px solid #0088cc' }}>
//                     <img src="/dropcontact-icon.png" alt="DropContact" style={{ width: '16px', height: '16px', marginRight: '8px' }} />
//                     DropContact
//                 </div>
//                 <p style={{ marginLeft: '16px', color: 'red' }}>X Contacts Not Found</p>
//             </div>
//             <div style={{ width: '2px', height: '20px', backgroundColor: '#ccc', margin: '4px 0' }} />
            
//             {/* Vendor 2 */}
//             <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
//                 <p style={{ marginRight: '16px', fontWeight: '700' }}>Vendor 2</p>
//                 <div style={{ display: 'flex', alignItems: 'center', backgroundColor: '#ffe6f7', padding: '8px 16px', borderRadius: '20px', border: '1px solid #cc0088' }}>
//                     <img src="/datagma-icon.png" alt="Datagma" style={{ width: '16px', height: '16px', marginRight: '8px' }} />
//                     Datagma
//                 </div>
//                 <p style={{ marginLeft: '16px', color: 'red' }}>X Contacts Not Found</p>
//             </div>
//             <div style={{ width: '2px', height: '20px', backgroundColor: '#ccc', margin: '4px 0' }} />
            
//             {/* Vendor 3 */}
//             <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
//                 <p style={{ marginRight: '16px', fontWeight: '700' }}>Vendor 3</p>
//                 <div style={{ display: 'flex', alignItems: 'center', backgroundColor: '#ffffe6', padding: '8px 16px', borderRadius: '20px', border: '1px solid #ccaa00' }}>
//                     <img src="/rocketreach-icon.png" alt="RocketReach" style={{ width: '16px', height: '16px', marginRight: '8px' }} />
//                     Rocket Reach
//                 </div>
//                 <p style={{ marginLeft: '16px', color: 'red' }}>X Contacts Not Found</p>
//             </div>
//             <div style={{ width: '2px', height: '20px', backgroundColor: '#ccc', margin: '4px 0' }} />
            
//             {/* Vendor 4 (Success) */}
//             <div style={{ display: 'flex', alignItems: 'center' }}>
//                 <p style={{ marginRight: '16px', fontWeight: '700' }}>Vendor 4</p>
//                 <div style={{ display: 'flex', alignItems: 'center', backgroundColor: '#e6ffe6', padding: '8px 16px', borderRadius: '20px', border: '1px solid #00cc00' }}>
//                     <img src="/signalhire-icon.png" alt="SignalHire" style={{ width: '16px', height: '16px', marginRight: '8px' }} />
//                     SignalHire
//                 </div>
//                 {/* Success icons not fully implemented in provided CSS, using simple placeholders */}
//                 <span style={{ marginLeft: '16px', color: 'green' }}>✓</span>
//                 <span style={{ marginLeft: '8px', color: 'green' }}>✓</span>
//                 <span style={{ marginLeft: '8px', color: 'green' }}>✓</span>
//             </div>
//         </div>
//     </div>
// );


// const CompleteSolutionsSection = () => (
//     // Note: The image shows a very simple, large container, not necessarily the section class itself
//     <section className="complete-solutions-section" style={{ padding: '40px 0', backgroundColor: '#f9f9f9' }}>
//         <div className="container" style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 20px' }}>

//             {/* --- Header Section (Matching the Image) --- */}
//             <div style={{ textAlign: 'center', marginBottom: '40px' }}>
//                 <h2 style={{ fontSize: '30px', fontWeight: '700', color: 'var(--text-dark)', marginBottom: '8px' }}>Complete LinkedIn Sales Solutions</h2>
//                 <p style={{ fontSize: '18px', color: 'var(--text-light)' }}>Everything you need for professional LinkedIn prospecting</p>
//             </div>
            
//             {/* --- Top Feature Icons (Matching the Image) --- */}
//             <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '40px', borderBottom: '2px solid #ccc', paddingBottom: '16px' }}>
//                 <TopSolutionCard icon="/crm-enrichment-icon.png" title="CRM Data Enrichment" />
//                 <TopSolutionCard icon="/crm-sync-icon.png" title="CRM Data Sync" />
//                 <TopSolutionCard icon="/bulk-export-icon.png" title="Bulk Export & Enrichment" />
//                 <TopSolutionCard icon="/ai-productivity-icon.png" title="AI Productivity" />
//             </div>

//             {/* --- Incomplete Data Banner (Matching the Image) --- */}
//             <div style={{ marginBottom: '40px' }}>
//                 <p style={{ textAlign: 'center', fontSize: '16px' }}>
//                     It's hard to find the accurate contact data for every prospects by 
//                     <span style={{ backgroundColor: '#ffdddd', color: 'red', padding: '4px 8px', borderRadius: '4px', marginLeft: '8px' }}>
//                         Incomplete Data
//                     </span>
//                 </p>
//             </div>

//             {/* --- Main Content: CRM Data Enrichment vs Waterfall (Matching the Image) --- */}
//             <div style={{ display: 'flex', justifyContent: 'space-between', gap: '4%', backgroundColor: '#f0f4f8', padding: '30px', borderRadius: 'var(--border-radius-lg)' }}>
                
//                 {/* Left Column: LeadCRM Enrichment (Mimicking the image's structure) */}
//                 <div style={{ width: '48%', padding: '20px', backgroundColor: '#fff', borderRadius: 'var(--border-radius-md)' }}>
//                     <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '10px' }}>Here is how LeadCRM tackles that situation.</h3>
//                     <a href="#" style={{ color: '#0088cc', textDecoration: 'none', marginBottom: '20px', display: 'block' }}>Try LeadCRM Data Enrichment </a>
//                     <div style={{ display: 'flex', justifyContent: 'space-between', gap: '20px' }}>
//                         {/* Placeholder for Verified Contact Card - simplified implementation */}
//                         <div style={{ width: '48%', backgroundColor: '#f5f5f5', padding: '15px', borderRadius: '8px' }}>
//                              <p style={{ fontWeight: 'bold', marginBottom: '10px' }}>Verified Email & Phone</p>
//                              {/* Simplified David Steinhoff content */}
//                              <p style={{ fontSize: '14px' }}>**David Steinhoff**</p>
//                              <p style={{ fontSize: '12px' }}>davidsteinoff@gmail.com ✓</p>
//                         </div>
//                         {/* Placeholder for Search Filters/Contact List - simplified implementation */}
//                         <div style={{ width: '48%', backgroundColor: '#f5f5f5', padding: '15px', borderRadius: '8px' }}>
//                              <p style={{ fontWeight: 'bold', marginBottom: '10px' }}>40+ Search Filters</p>
//                              <p style={{ fontSize: '12px' }}>Email & Phone List</p>
//                         </div>
//                     </div>
//                 </div>

//                 {/* Right Column: Advanced Waterfall Enrichment (Mimicking the image's structure) */}
//                 <div style={{ width: '48%', padding: '20px', backgroundColor: '#fff', borderRadius: 'var(--border-radius-md)' }}>
//                     <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '10px' }}>If it does not works for you! try our <span style={{ color: '#0088cc' }}>Advanced Waterfall Enrichment</span> </h3>
//                     <div style={{ marginTop: '20px' }}>
//                         {/* Simplified Waterfall Diagram - using inline styling to mimic the flow visually */}
//                         <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
//                             <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
//                                 <span style={{ fontWeight: 'bold', marginRight: '10px' }}>Vendor 1</span>
//                                 <span style={{ padding: '4px 10px', backgroundColor: '#e6f7ff', borderRadius: '15px' }}>DropContact</span>
//                                 <span style={{ color: 'red', marginLeft: '10px' }}>X Contacts Not Found</span>
//                             </div>
//                             <div style={{ width: '2px', height: '15px', backgroundColor: '#ccc' }}></div>
//                             <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
//                                 <span style={{ fontWeight: 'bold', marginRight: '10px' }}>Vendor 2</span>
//                                 <span style={{ padding: '4px 10px', backgroundColor: '#f0e6ff', borderRadius: '15px' }}>Datagma</span>
//                                 <span style={{ color: 'red', marginLeft: '10px' }}>X Contacts Not Found</span>
//                             </div>
//                             <div style={{ width: '2px', height: '15px', backgroundColor: '#ccc' }}></div>
//                             <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
//                                 <span style={{ fontWeight: 'bold', marginRight: '10px' }}>Vendor 3</span>
//                                 <span style={{ padding: '4px 10px', backgroundColor: '#fff0e6', borderRadius: '15px' }}>Rocket Reach</span>
//                                 <span style={{ color: 'red', marginLeft: '10px' }}>X Contacts Not Found</span>
//                             </div>
//                             <div style={{ width: '2px', height: '15px', backgroundColor: '#ccc' }}></div>
//                             <div style={{ display: 'flex', alignItems: 'center' }}>
//                                 <span style={{ fontWeight: 'bold', marginRight: '10px' }}>Vendor 4</span>
//                                 <span style={{ padding: '4px 10px', backgroundColor: '#e6ffe6', borderRadius: '15px' }}>SignalHire</span>
//                                 <span style={{ color: 'green', marginLeft: '10px' }}>✓ ✓ ✓</span>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* The original data-flow-section from your JSX has been replaced by the structured content above to match the image */}
//             {/* The image does not contain the original six solution cards, so they are omitted for exact match */}
//         </div>
//     </section>
// );

// export default CompleteSolutionsSection;



import React from 'react';
// Assuming the CSS file is named CompleteSolutions.css

// Reusing the SolutionCard structure for the smaller top solutions/features
const TopSolutionCard = ({ icon, title }) => (
    <div className="top-solution-card">
        <img src={icon} alt={title} className="top-solution-icon" />
        <h4 className="top-solution-title">{title}</h4>
    </div>
);

// The component structure is simplified here, but the main styles move to CSS
const CompleteSolutionsSection = () => (
    <section className="complete-solutions-section">
        <div className="container">

            {/* --- Header Section --- */}
            <div className="solutions-header">
                <h2 className="solutions-title">Complete LinkedIn Sales Solutions</h2>
                <p className="solutions-subtitle">Everything you need for professional LinkedIn prospecting</p>
            </div>
            
            {/* --- Top Feature Icons --- */}
            <div className="top-features-bar">
                <span >|CRM Data Enrichment</span>
                <span>|CRM Data Sync</span>
                <span>|Bulk Export & Enrichment</span>
                <span>|AI Productivity   </span>
            </div>

            {/* --- Incomplete Data Banner --- */}
            <div className="data-banner-wrapper">
                <p className="data-banner-text">
                    It's hard to find the accurate contact data for every prospects by 
                    <span className="data-banner-highlight">
                        Incomplete Data
                    </span>
                </p>
            </div>

            {/* --- Main Content: Enrichment vs Waterfall Comparison --- */}
            <div className="main-content-grid">
                
                {/* Left Column: LeadCRM Enrichment */}
                <div className="enrichment-card">
                    <h3 className="enrichment-card-title">Here is how LeadCRM tackles that situation.</h3>
                    <a href="#" className="enrichment-cta-link">Try LeadCRM Data Enrichment </a>
                    <div className="enrichment-demo-row">
                        <div className="demo-box demo-box-verified">
                            <p className="demo-box-badge demo-badge-verified">Verified Email & Phone</p>
                            <p className="demo-contact-name">**David Steinhoff**</p>
                            <p className="demo-contact-detail">davidsteinoff@gmail.com ✓</p>
                        </div>
                        <div className="demo-box demo-box-filters">
                            <p className="demo-box-badge demo-badge-filters">40+ Search Filters</p>
                            <p className="demo-contact-detail">Email & Phone List</p>
                        </div>
                    </div>
                </div>

                {/* Right Column: Advanced Waterfall Enrichment */}
                <div className="waterfall-card">
                    <h3 className="waterfall-card-title">If it does not works for you! try our <span className="waterfall-highlight">Advanced Waterfall Enrichment</span> </h3>
                    <div className="waterfall-diagram">
                        {/* Waterfall Steps */}
                        {[['Vendor 1', 'DropContact', '#e6f7ff', '#0088cc', false], ['Vendor 2', 'Datagma', '#f0e6ff', '#cc0088', false], ['Vendor 3', 'Rocket Reach', '#fff0e6', '#ccaa00', false], ['Vendor 4', 'SignalHire', '#e6ffe6', '#00cc00', true]].map(([vendor, tool, bg, border, success], index) => (
                            <React.Fragment key={index}>
                                <div className="waterfall-step">
                                    <span className="vendor-label">{vendor}</span>
                                    <span className="tool-badge" style={{ backgroundColor: bg, border: `1px solid ${border}` }}>{tool}</span>
                                    {success ? (
                                        <span className="step-result success">✓ ✓ ✓</span>
                                    ) : (
                                        <span className="step-result failure">X Contacts Not Found</span>
                                    )}
                                </div>
                                {index < 3 && <div className="waterfall-connector"></div>}
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </section>
);

export default CompleteSolutionsSection;