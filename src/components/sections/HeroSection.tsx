import React from 'react';
import { ArrowRight, MessageSquareText, ShieldCheck, Globe2, QrCode, FileText } from 'lucide-react';
import { RoutePath } from '../../types';
import { useAuth } from '../../context/AuthContext';

interface HeroSectionProps {
  onOpenAssessment: () => void;
  onNavigate: (route: RoutePath) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const { user, isAuthenticated } = useAuth();

  const handleGetStarted = () => {
    if (isAuthenticated) {
      if (user?.hasCompletedOnboarding === false) {
        onNavigate('/onboarding');
      } else {
        onNavigate('/dashboard');
      }
    } else {
      onNavigate('/signup');
    }
  };

  return (
    <section className="relative pt-14 pb-16 md:pt-22 md:pb-24 bg-gradient-to-b from-[#F5F9FC] via-white to-[#F5F9FC] dark:from-[#0B1320] dark:via-[#0F1B2F] dark:to-[#0B1320] border-b border-[#DCE6EF] dark:border-[#1E2E47] transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-6 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-900/60 text-[#1769AA] dark:text-[#38BDF8] text-xs font-bold tracking-wide uppercase">
            <span className="w-2 h-2 rounded-full bg-[#16A6A1]" />
            <span>MedicalAI · Patient Health Platform</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#102A43] dark:text-white tracking-tight leading-[1.12]">
            Understand your health. <br />
            <span className="text-[#1769AA] dark:text-[#38BDF8]">
              Share it safely with your doctor.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-[#475569] dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Organize your medical history, translate lab reports into plain language, and prepare clear health summaries in English, Hindi, or Bengali—under your full consent.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={handleGetStarted}
              className="w-full sm:w-auto px-6 py-3 text-sm font-bold text-white bg-[#1769AA] hover:bg-[#102A43] active:bg-[#0B1320] rounded-xl shadow-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{isAuthenticated ? 'Open Health Dashboard' : 'Get Started Free'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onNavigate('/chat')}
              className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-[#243447] dark:text-slate-200 bg-white dark:bg-[#111D30] hover:bg-slate-50 dark:hover:bg-slate-800/80 border border-[#DCE6EF] dark:border-[#1E2E47] rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-2xs"
            >
              <MessageSquareText className="w-4 h-4 text-[#1769AA] dark:text-[#38BDF8]" />
              <span>Open AI Health Assistant</span>
            </button>
          </div>
        </div>

        {/* Concise Patient Trust Strip */}
        <div className="mt-12 pt-8 border-t border-[#DCE6EF]/80 dark:border-[#1E2E47] grid grid-cols-2 md:grid-cols-4 gap-4 text-left max-w-4xl mx-auto">
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#16865C] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-[#102A43] dark:text-white">Informational Only</p>
              <p className="text-[11px] text-[#64748B] dark:text-slate-400">Not a diagnosis or prescription</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <QrCode className="w-4 h-4 text-[#1769AA] dark:text-[#38BDF8] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-[#102A43] dark:text-white">Consented QR Sharing</p>
              <p className="text-[11px] text-[#64748B] dark:text-slate-400">Time-limited doctor access</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <FileText className="w-4 h-4 text-[#16A6A1] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-[#102A43] dark:text-white">Lab Report Explainer</p>
              <p className="text-[11px] text-[#64748B] dark:text-slate-400">PDF &amp; image analysis</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Globe2 className="w-4 h-4 text-[#1769AA] dark:text-[#38BDF8] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-[#102A43] dark:text-white">Multilingual Access</p>
              <p className="text-[11px] text-[#64748B] dark:text-slate-400">English, Hindi &amp; Bengali</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
