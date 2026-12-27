import React from 'react';
import { RoutePath } from '../../types';
import { HeroSection } from '../sections/HeroSection';
import { CoreCapabilitiesSection } from '../sections/CoreCapabilitiesSection';
import { HowItWorksSection } from '../sections/HowItWorksSection';
import { PrivacySecuritySection } from '../sections/PrivacySecuritySection';
import { FaqSection } from '../sections/FaqSection';
import { FinalCtaSection } from '../sections/FinalCtaSection';

interface HomePageProps {
  onOpenAssessment: () => void;
  onNavigate: (route: RoutePath) => void;
  onOpenDownloadModal?: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onOpenAssessment,
  onNavigate
}) => {
  return (
    <div className="space-y-0">
      {/* 1. Concise Hero & Patient Value Proposition */}
      <HeroSection onOpenAssessment={onOpenAssessment} onNavigate={onNavigate} />

      {/* 2. Four Main Capabilities: AI Assistant, Report Explainer, Health Records, Doctor Collaboration */}
      <CoreCapabilitiesSection onNavigate={onNavigate} onOpenAssessment={onOpenAssessment} />

      {/* 3. Simple Visual Explanation of How It Works */}
      <HowItWorksSection onOpenAssessment={onOpenAssessment} onNavigate={onNavigate} />

      {/* 4. Privacy, Security & Medical Safety */}
      <PrivacySecuritySection onNavigate={onNavigate} />

      {/* 5. Short FAQ */}
      <FaqSection compact onNavigate={onNavigate} />

      {/* 6. Final CTA */}
      <FinalCtaSection onOpenAssessment={onOpenAssessment} onNavigate={onNavigate} />
    </div>
  );
};

export default HomePage;
