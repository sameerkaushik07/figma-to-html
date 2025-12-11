import React from 'react';

const Header = () => (
    <header className="navbar">
        <div className="container">
            <div className="navbar-content">
                
                {/* 1. Logo Section */}
                <div className="logo">
                    {/* Assuming the image is the actual logo content */}
                    <img src="/Leadcrm Logo.png" alt="LeadCRM Logo" />
                </div>
                
                {/* 2. Navigation Links (Hidden on Mobile by CSS) */}
                <nav className="nav-links">
                    {/* Items with dropdowns, simulated with a small triangle */}
                    <a href="#product">Product <span className="dropdown-arrow">▼</span></a>
                    <a href="#pricing">Pricing</a>
                    <a href="#resources">Resources <span className="dropdown-arrow">▼</span></a>
                    <a href="#company">Company <span className="dropdown-arrow">▼</span></a>
                </nav>
                
                {/* 3. Action Buttons (Hidden on Mobile by CSS) */}
                <div className="header-actions">
                    {/* Blue filled button for "Get Your Free Account" */}
                    <a href="#free-account" className="btn btn-primary">
                        Get Your Free Account
                    </a>
                    {/* White outlined button for "Login" */}
                    <a href="#login" className="btn btn-secondary">
                        <span className="login-icon">→</span> Login
                    </a>
                </div>

                {/* 4. Mobile Menu Toggler (Visible on Mobile by CSS) */}
                {/* You will need JavaScript/State management to make this button functional */}
                <div className="menu-toggle">
                    ☰
                </div>
            </div>
        </div>
    </header>
);

export default Header;