import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ChallengesSection from './components/ChallengesSection';
import HowItWorksSection from './components/HowItWorksSection';
import TestimonialsSection from './components/TestimonialsSection';
import CompleteSolutionsSection from './components/CompleteSolutionsSection';
import SupportedIntegrationsSection from './components/SupportedIntegrationsSection';
import FeatureCTA from './components/FeatureCTA';
import JoinCommunitySection from './components/JoinCommunitySection';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';

const App = () => {
    return (
        <div className="app-container">
            <Header />
            <main className="main-content">
                <HeroSection />
                <ChallengesSection />
                <HowItWorksSection />
                <TestimonialsSection />
                <CompleteSolutionsSection />
                <SupportedIntegrationsSection />
                <FeatureCTA />
                <JoinCommunitySection />
            </main>
            <Footer />
            <FloatingActions />
        </div>
    );
};

export default App;
