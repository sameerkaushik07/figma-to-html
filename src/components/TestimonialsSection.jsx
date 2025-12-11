import React from 'react';

const TestimonialItem = ({ quote, author, title, avatar, company, rating = 5 }) => (
    <div className="testimonial-item">
        <div className="testimonial-stars">
            {Array.from({ length: rating }).map((_, i) => (
                <span key={i} className="star">★</span>
            ))}
        </div>
        <p className="testimonial-quote">"{quote}"</p>
        <div className="testimonial-author">
            {avatar && <img src={avatar} alt={author} className="author-avatar" />}
            <div className="author-details">
                <p className="author-name">{author}</p>
                <p className="author-title">{title}</p>
            </div>
        </div>
        {company && <img src={company} alt="Company" className="company-badge" />}
    </div>
);

const TestimonialsSection = () => (
    <section className="testimonials-section">
        <div className="container">
            <h2 className="section-title">What people are saying about LeadCRM</h2>
            
            <div className="testimonials-grid">
                <TestimonialItem
                    quote="The seamless integration saved our sales team countless hours on manual data entry, leading to higher adoption rates."
                    author="David Fletcher"
                    title="Sales Manager"
                    avatar="/Ellipse 121.png"
                    company="/Salesforce Integration.png"
                    rating={5}
                />
                <TestimonialItem
                    quote="We've increased our lead quality significantly since implementing LeadCRM. It's a game-changer for our pipeline management."
                    author="Emma Williams"
                    title="Sales Director"
                    avatar="/Ellipse 121.png"
                    company="/Salesforce Integration.png"
                    rating={5}
                />
                <TestimonialItem
                    quote="LeadCRM transformed how we approach LinkedIn prospecting. The data enrichment alone is worth every penny."
                    author="Michael"
                    title="CRM Manager"
                    avatar="/Ellipse 121.png"
                    company="/Salesforce Integration.png"
                    rating={5}
                />
            </div>
        </div>
    </section>
);

export default TestimonialsSection;
