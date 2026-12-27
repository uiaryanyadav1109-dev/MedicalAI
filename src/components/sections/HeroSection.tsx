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
    <section className="relative pt-14 pb-16 md:pt-22 md:pb-24 bg-gradient-to-b from-[#F4F7FC] via-white to-[#F4F7FC] dark:from-[#071326] dark:via-[#0B1B36] dark:to-[#071326] border-b border-[#DCE6EF] dark:border-[#1B2E4F] transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-6 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#24D6B0]/10 dark:bg-[#24D6B0]/15 border border-[#24D6B0]/30 text-[#0EA58A] dark:text-[#24D6B0] text-xs font-bold tracking-wide uppercase">
            <span className="w-2 h-2 rounded-full bg-[#8065F5]" />
            <span>CareNova · Smarter Care. Clearer Health.</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#071326] dark:text-[#F4F7FC] tracking-tight leading-[1.12] font-heading">
            Your Health, <br />
            <span className="text-[#0EA58A] dark:text-[#24D6B0]">
              Better Understood.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-[#475569] dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Understand medical reports, organize your health records, and get AI-assisted health information in one place.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={handleGetStarted}
              disabled={isAuthLoading}
              className="w-full sm:w-auto px-6 py-3 text-sm font-bold text-[#071326] bg-[#24D6B0] hover:bg-[#1EC19E] active:bg-[#16A688] disabled:opacity-60 rounded-xl shadow-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{isAuthenticated ? 'Open Health Dashboard' : 'Get Started'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                onNavigate('/features');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-[#071326] dark:text-[#F4F7FC] bg-white dark:bg-[#0D1B35] hover:bg-slate-50 dark:hover:bg-[#132647] border border-[#DCE6EF] dark:border-[#1B2E4F] rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-2xs"
            >
              <Compass className="w-4 h-4 text-[#8065F5]" />
              <span>Explore Features</span>
            </button>
          </div>
        </div>

        {/* Concise Patient Trust Strip */}
        <div className="mt-12 pt-8 border-t border-[#DCE6EF]/80 dark:border-[#1B2E4F] grid grid-cols-2 md:grid-cols-4 gap-4 text-left max-w-4xl mx-auto">
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#0EA58A] dark:text-[#24D6B0] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-[#071326] dark:text-[#F4F7FC]">Informational Only</p>
              <p className="text-[11px] text-[#64748B] dark:text-slate-400">Not a diagnosis or prescription</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <QrCode className="w-4 h-4 text-[#8065F5] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-[#071326] dark:text-[#F4F7FC]">Consented QR Sharing</p>
              <p className="text-[11px] text-[#64748B] dark:text-slate-400">Time-limited doctor access</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <FileText className="w-4 h-4 text-[#0EA58A] dark:text-[#24D6B0] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-[#071326] dark:text-[#F4F7FC]">Report Explainer</p>
              <p className="text-[11px] text-[#64748B] dark:text-slate-400">PDF &amp; image analysis</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Globe2 className="w-4 h-4 text-[#8065F5] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-[#071326] dark:text-[#F4F7FC]">Multilingual Access</p>
              <p className="text-[11px] text-[#64748B] dark:text-slate-400">English, Hindi &amp; Bengali</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
