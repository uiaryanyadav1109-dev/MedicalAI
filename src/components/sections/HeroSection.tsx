import React from 'react';
import { ArrowRight, Compass, ShieldCheck, QrCode, FileText, Globe2 } from 'lucide-react';
import { RoutePath } from '../../types';
import { useAuth } from '../../context/AuthContext';

interface HeroSectionProps {
  onOpenAssessment: () => void;
  onNavigate: (route: RoutePath) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const { user, role, isAuthenticated, isAuthLoading } = useAuth();

  const handleGetStarted = () => {
    if (isAuthLoading) return;

    if (isAuthenticated) {
      if (role === 'doctor' || user?.role === 'doctor') {
        onNavigate('/doctor');
      } else if (user?.hasCompletedOnboarding === false) {
        onNavigate('/onboarding');
      } else {
        onNavigate('/dashboard');
      }
    } else {
      onNavigate('/login');
    }
  };

  return (
    <section className="relative pt-14 pb-16 md:pt-22 md:pb-24 hero-mesh-bg border-b border-[#E5E4DE] dark:border-[#283548] overflow-hidden transition-colors">
      <div className="absolute inset-0 noise-texture pointer-events-none" aria-hidden="true" />
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-6 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#19C7A0]/12 dark:bg-[#19C7A0]/15 border border-[#19C7A0]/30 text-[#0F9F80] dark:text-[#19C7A0] text-xs font-bold tracking-wide uppercase">
            <span className="w-2 h-2 rounded-full bg-[#A78BFA]" />
            <span>MedicalAI · Smarter Care. Clearer Health.</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#172033] dark:text-[#F7F6F2] tracking-tight leading-[1.12] font-heading">
            Your Health, <br />
            <span className="bg-gradient-to-r from-[#0F9F80] via-[#19C7A0] to-[#A78BFA] bg-clip-text text-transparent">
              Better Understood.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-[#697386] dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Understand medical reports, organize your health records, and get AI-assisted health information in one place.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={handleGetStarted}
              disabled={isAuthLoading}
              className="w-full sm:w-auto px-6 py-3 text-sm font-bold btn-gradient-primary disabled:opacity-60 rounded-xl flex items-center justify-center gap-2 cursor-pointer focus-visible:ring-2 focus-visible:ring-[#19C7A0] focus:outline-none"
            >
              <span>{isAuthenticated ? 'Open Health Dashboard' : 'Get Started'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                onNavigate('/features');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-[#172033] dark:text-[#F7F6F2] bg-white/90 dark:bg-[#171F30]/90 hover:bg-white dark:hover:bg-[#202B3C] border border-[#E5E4DE] dark:border-[#283548] rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-2xs"
            >
              <Compass className="w-4 h-4 text-[#A78BFA]" />
              <span>Explore Features</span>
            </button>
          </div>
        </div>

        {/* Concise Patient Trust Strip */}
        <div className="mt-12 pt-8 border-t border-[#E5E4DE]/80 dark:border-[#283548] grid grid-cols-2 md:grid-cols-4 gap-4 text-left max-w-4xl mx-auto">
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#0F9F80] dark:text-[#19C7A0] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-[#172033] dark:text-[#F7F6F2]">Informational Only</p>
              <p className="text-[11px] text-[#697386] dark:text-slate-400">Not a diagnosis or prescription</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <QrCode className="w-4 h-4 text-[#A78BFA] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-[#172033] dark:text-[#F7F6F2]">Consented QR Sharing</p>
              <p className="text-[11px] text-[#697386] dark:text-slate-400">Time-limited doctor access</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <FileText className="w-4 h-4 text-[#0F9F80] dark:text-[#19C7A0] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-[#172033] dark:text-[#F7F6F2]">Report Explainer</p>
              <p className="text-[11px] text-[#697386] dark:text-slate-400">PDF &amp; image analysis</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Globe2 className="w-4 h-4 text-[#FB923C] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-[#172033] dark:text-[#F7F6F2]">Multilingual Access</p>
              <p className="text-[11px] text-[#697386] dark:text-slate-400">English, Hindi &amp; Bengali</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
