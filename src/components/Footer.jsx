import React from 'react';

const Footer = () => (
    <footer className="main-footer">
        <div className="container">
            <div className="footer-grid">
                <div className="footer-column footer-brand">
                    <img src="/Leadcrm Logo.png" alt="LeadCRM Logo" className="footer-logo" />
                    <div className="social-links">
                        <a href="#" className="social-icon">f</a>
                        <a href="#" className="social-icon">in</a>
                        <a href="#" className="social-icon">tw</a>
                        <a href="#" className="social-icon">ig</a>
                    </div>
                </div>
                
                <div className="footer-column">
                    <h4 className="footer-heading">Integrations</h4>
                    <ul className="footer-links">
                        <li><a href="#salesforce">Salesforce</a></li>
                        <li><a href="#hubspot">HubSpot</a></li>
                        <li><a href="#pipedrive">Pipedrive</a></li>
                        <li><a href="#zendesk">Zendesk</a></li>
                    </ul>
                </div>
                
                <div className="footer-column">
                    <h4 className="footer-heading">Alternatives</h4>
                    <ul className="footer-links">
                        <li><a href="#phantombuster">Phantombuster</a></li>
                        <li><a href="#dripify">Dripify</a></li>
                        <li><a href="#apollo">Apollo</a></li>
                        <li><a href="#hunter">Hunter.io</a></li>
                    </ul>
                </div>
                
                <div className="footer-column">
                    <h4 className="footer-heading">Legal</h4>
                    <ul className="footer-links">
                        <li><a href="#terms">Terms & Conditions</a></li>
                        <li><a href="#privacy">Privacy Policy</a></li>
                        <li><a href="#cookies">Cookie Policy</a></li>
                        <li><a href="#contact">Contact Us</a></li>
                    </ul>
                </div>
            </div>
            
            <div className="footer-bottom">
                <p className="copyright">&copy; {new Date().getFullYear()} LeadCRM. All Rights Reserved.</p>
                <div className="footer-legal-links">
                    <a href="#terms">Terms</a>
                    <a href="#privacy">Privacy</a>
                    <a href="#cookies">Cookies</a>
                </div>
            </div>
        </div>
    </footer>
);

export default Footer;
