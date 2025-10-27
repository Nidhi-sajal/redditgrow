import React from 'react';
import HeroSection from './components/sections/HeroSection';
import ProblemSection from './components/sections/ProblemSection';
import SolutionSection from './components/sections/SolutionSection';
import HowItWorksSection from './components/sections/HowItWorksSection';
import SocialProofSection from './components/sections/SocialProofSection';
import PricingSection from './components/sections/PricingSection';

const LandingPage: React.FC = () => {
  return (
    <div className="bg-primary text-text-primary">
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <HowItWorksSection />
      <SocialProofSection />
      <PricingSection />
    </div>
  );
};

export default LandingPage;
