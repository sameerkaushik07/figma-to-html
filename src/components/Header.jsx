import React from 'react';

const Header = () => (
    <header className="navbar">
        <div className="container">
            <div className="navbar-content">
                <div className="logo">
                    <img src="/Leadcrm Logo.png" alt="LeadCRM Logo" />
                </div>
                <nav className="nav-links">
                    <a href="#products">Products</a>
                    <a href="#pricing">Pricing</a>
                    <a href="#resources">Resources</a>
                    <a href="#customers">Customers</a>
                </nav>
                <div className="header-actions">
                    <a href="#login" className="btn-login">Login</a>
                    <a href="#contact" className="btn-contact-sales">Contact Sales</a>
                </div>
            </div>
        </div>
    </header>
);

export default Header;
