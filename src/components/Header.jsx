// import React from 'react';

// const Header = () => (
//     <header className="navbar">
//         <div className="container">
//             <div className="navbar-content">
//                 <div className="logo">
//                     <img src="/Leadcrm Logo.png" alt="LeadCRM Logo" />
//                 </div>
//                 <nav className="nav-links">
//                     <a href="#products">Products</a>
//                     <a href="#pricing">Pricing</a>
//                     <a href="#resources">Resources</a>
//                     <a href="#customers">Customers</a>
//                 </nav>
//                 <div className="header-actions">
//                     <a href="#login" className="btn-login">Login</a>
//                     <a href="#contact" className="btn-contact-sales">Contact Sales</a>
//                 </div>
//             </div>
//         </div>
//     </header>
// );

// export default Header;


import React from 'react';

const Header = () => (
    <header className="navbar">
        <div className="container">
            <div className="navbar-content">
                <div className="logo">
                    {/* Assuming you have a component/tag for the logo and text "LEADCRM.IO" */}
                    <img src="/Leadcrm-Logo-and-Text.png" alt="LEADCRM.IO Logo" className="logo-img" />
                    {/* For illustration: If you don't have the image, you might use:
                    <span className="logo-text">LEADCRM.IO</span> */}
                </div>
                <nav className="nav-links">
                    {/* Items with dropdowns, simulated with a small triangle */}
                    <a href="#product">Product <span className="dropdown-arrow">▼</span></a>
                    <a href="#pricing">Pricing</a>
                    <a href="#resources">Resources <span className="dropdown-arrow">▼</span></a>
                    <a href="#company">Company <span className="dropdown-arrow">▼</span></a>
                </nav>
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
            </div>
        </div>
    </header>
);

export default Header;