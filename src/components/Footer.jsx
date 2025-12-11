// import React from 'react';

// const Footer = () => (
//     <footer className="main-footer">
//         <div className="container">
//             <div className="footer-grid">
//                 <div className="footer-column footer-brand">
//                     <img src="/Leadcrm Logo.png" alt="LeadCRM Logo" className="footer-logo" />
//                     <div className="social-links">
//                         <a href="#" className="social-icon">f</a>
//                         <a href="#" className="social-icon">in</a>
//                         <a href="#" className="social-icon">tw</a>
//                         <a href="#" className="social-icon">ig</a>
//                     </div>
//                 </div>
                
//                 <div className="footer-column">
//                     <h4 className="footer-heading">Integrations</h4>
//                     <ul className="footer-links">
//                         <li><a href="#salesforce">Salesforce</a></li>
//                         <li><a href="#hubspot">HubSpot</a></li>
//                         <li><a href="#pipedrive">Pipedrive</a></li>
//                         <li><a href="#zendesk">Zendesk</a></li>
//                     </ul>
//                 </div>
                
//                 <div className="footer-column">
//                     <h4 className="footer-heading">Alternatives</h4>
//                     <ul className="footer-links">
//                         <li><a href="#phantombuster">Phantombuster</a></li>
//                         <li><a href="#dripify">Dripify</a></li>
//                         <li><a href="#apollo">Apollo</a></li>
//                         <li><a href="#hunter">Hunter.io</a></li>
//                     </ul>
//                 </div>
                
//                 <div className="footer-column">
//                     <h4 className="footer-heading">Legal</h4>
//                     <ul className="footer-links">
//                         <li><a href="#terms">Terms & Conditions</a></li>
//                         <li><a href="#privacy">Privacy Policy</a></li>
//                         <li><a href="#cookies">Cookie Policy</a></li>
//                         <li><a href="#contact">Contact Us</a></li>
//                     </ul>
//                 </div>
//             </div>
            
//             <div className="footer-bottom">
//                 <p className="copyright">&copy; {new Date().getFullYear()} LeadCRM. All Rights Reserved.</p>
//                 <div className="footer-legal-links">
//                     <a href="#terms">Terms</a>
//                     <a href="#privacy">Privacy</a>
//                     <a href="#cookies">Cookies</a>
//                 </div>
//             </div>
//         </div>
//     </footer>
// );

// export default Footer;



import React from 'react';
 

// --- Icon Placeholders for simplicity ---
// In a real project, you would import these from a library like react-icons
const MailIcon = () => <span style={{ marginRight: '8px' }}>📧</span>;
const PhoneIcon = () => <span style={{ marginRight: '8px' }}>📞</span>;
const HelpIcon = () => <span style={{ marginRight: '8px' }}>❓</span>;
const FacebookIcon = () => <span>f</span>; // Or a proper SVG/icon
const XIcon = () => <span>X</span>; // The 'X' icon
const LinkedInIcon = () => <span>in</span>;
const InstagramIcon = () => <span>ig</span>;

const Footer = () => (
    <footer className="main-footer">
        <div className="container">
            <div className="footer-grid">
                
                {/* 1. Brand & Description Column */}
                <div className="footer-column footer-brand">
                    <img src="/Leadcrm Logo.png" alt="LeadCRM.IO Logo" className="footer-logo" />
                    <p className="brand-description">
                        LeadCRM is LinkedIn integration tool for your CRM.
                    </p>
                    <div className="social-links">
                        <a href="#" className="social-icon facebook"><FacebookIcon /></a>
                        <a href="#" className="social-icon x"><XIcon /></a>
                        <a href="#" className="social-icon linkedin"><LinkedInIcon /></a>
                        <a href="#" className="social-icon instagram"><InstagramIcon /></a>
                    </div>
                </div>
                
                {/* 2. Integrations Column */}
                <div className="footer-column">
                    <h4 className="footer-heading">Integrations</h4>
                    <ul className="footer-links">
                        <li><a href="#hubspot">HubSpot</a></li>
                        <li><a href="#salesforce">Salesforce</a></li>
                        <li><a href="#pipedrive">Pipedrive</a></li>
                        {/* Items with 'Coming Soon' badge */}
                        <li>
                            <a href="#closeio">Close.io</a>
                            <span className="badge coming-soon">Coming Soon</span>
                        </li>
                        <li>
                            <a href="#insightly">Insightly</a>
                            <span className="badge coming-soon">Coming Soon</span>
                        </li>
                    </ul>
                </div>
                
                {/* 3. Alternative Column */}
                <div className="footer-column">
                    <h4 className="footer-heading">Alternative</h4>
                    <ul className="footer-links">
                        <li><a href="#surfe">Surfe VS LeadCRM</a></li>
                        <li><a href="#linkmatch">Linkmatch Alternative</a></li>
                    </ul>
                </div>
                
                {/* 4. Legal Column */}
                <div className="footer-column">
                    <h4 className="footer-heading">Legal</h4>
                    <ul className="footer-links">
                        <li><a href="#privacy">Privacy Policy</a></li>
                        <li><a href="#terms">Terms of Use</a></li>
                    </ul>
                </div>
                
                {/* 5. Contact Us Column (New Structure/Placement) */}
                <div className="footer-column footer-contact">
                    <h4 className="footer-heading">Contact Us</h4>
                    <ul className="contact-info">
                        <li><MailIcon /><a href="mailto:support@leadcrm.io">support@leadcrm.io</a></li>
                        <li><PhoneIcon /><a href="tel:+12315387486">+1 231-538-7486</a></li>
                        <li className="help-center"><HelpIcon /><a href="#help-center">Help Center</a></li>
                    </ul>

                    {/* Chrome Extension Badge */}
                    <a href="#chrome-extension" className="chrome-badge-link">
                        <div className="chrome-badge">
                            <span className="badge-text">Available in</span>
                            <span className="badge-platform">Chrome</span>
                            <img src="/chrome-icon.png" alt="Chrome Icon" className="chrome-icon" />
                        </div>
                    </a>
                </div>
            </div>
            
            {/* Disclaimer and Copyright/Legal Links */}
            <div className="disclaimer-area">
                <p className="disclaimer">
                    Disclaimer : LeadCRM is not endorsed or certified by LinkedIn. All LinkedIn(tm) logos and trademarks displayed on this tool are property of LinkedIn. LeadCRM is distributed AS IS. Your use of LeadCRM is at your own risk.
                </p>
            </div>
            
            <div className="footer-copyright-area">
                <p className="copyright">&copy; Copyright &copy; {new Date().getFullYear()} LeadCRM. All Rights Reserved.</p>
            </div>
        </div>
    </footer>
);

export default Footer;