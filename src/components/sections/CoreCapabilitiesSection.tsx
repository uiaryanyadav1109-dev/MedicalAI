import React from 'react';
import {
  MessageSquareText,
  FileText,
  FolderHeart,
  Stethoscope,
  ArrowRight
} from 'lucide-react';
import { RoutePath } from '../../types';

interface CoreCapabilitiesSectionProps {
  onNavigate: (route: RoutePath) => void;
  onOpenAssessment?: () => void;
}

interface CapabilityCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  icon: React.ComponentType<{ className?: string }>;
  accentClass: string;
  iconBgClass: string;
  route: RoutePath;
  buttonLabel: string;
}

export const CoreCapabilitiesSection: React.FC<CoreCapabilitiesSectionProps> = ({
  onNavigate
}) => {
  const capabilities: CapabilityCard[] = [
    {
      id: 'ai-assistant',
      title: 'AI Health Assistant',
      subtitle: 'Context-Aware Guidance',
      description:
        'Ask health questions in plain language or voice and get structured, non-diagnostic guidance grounded in your allergies, medications, and history.',
      highlights: ['English, Hindi & Bengali', 'Profile-aware context', 'Clear safety boundaries'],
      icon: MessageSquareText,
      accentClass: 'text-[#7C5CFA] dark:text-[#A78BFA]',
      iconBgClass: 'bg-[#A78BFA]/15 dark:bg-[#A78BFA]/15',
      route: '/chat',
      buttonLabel: 'Open Assistant'
    },
    {
      id: 'report-explainer',
      title: 'Medical Report Explainer',
      subtitle: 'PDF & Image Insights',
      description:
        'Upload blood tests, prescriptions, or imaging summaries (PDF, PNG, JPG) to extract key biomarkers and review plain-language explanations.',
      highlights: ['Reference range comparison', 'Abnormal marker highlights', 'Doctor discussion prompts'],
      icon: FileText,
      accentClass: 'text-[#0F9F80] dark:text-[#19C7A0]',
      iconBgClass: 'bg-[#19C7A0]/15 dark:bg-[#19C7A0]/15',
      route: '/dashboard/reports',
      buttonLabel: 'Analyze Reports'
    },
    {
      id: 'health-records',
      title: 'Health Records',
      subtitle: 'Vitals, Meds & History',
      description:
        'Keep your conditions, allergies, medication schedules, and vitals trends in one longitudinal record that you control and can export anytime.',
      highlights: ['Medication reminders', 'Vitals trend charts', 'JSON data export'],
      icon: FolderHeart,
      accentClass: 'text-[#EA761C] dark:text-[#FB923C]',
      iconBgClass: 'bg-[#FB923C]/15 dark:bg-[#FB923C]/15',
      route: '/dashboard/health-records',
      buttonLabel: 'View Records'
    },
    {
      id: 'doctor-collaboration',
      title: 'Doctor Collaboration',
      subtitle: 'Consented QR & Handoffs',
      description:
        'Share a time-limited QR pass or 1-page clinical handoff summary with your physician, with explicit patient consent and full access audit logs.',
      highlights: ['Time-bound QR tokens', 'Instant access revocation', 'Verified clinician portal'],
      icon: Stethoscope,
      accentClass: 'text-[#E14D67] dark:text-[#FB7185]',
      iconBgClass: 'bg-[#FB7185]/15 dark:bg-[#FB7185]/15',
      route: '/for-doctors',
      buttonLabel: 'Explore Collaboration'
    }
  ];

  return (
    <section
      className="py-16 lg:py-22 bg-white dark:bg-[#171F30] aurora-surface border-b border-[#E5E4DE] dark:border-[#283548] transition-colors"
      id="features"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#A78BFA]/12 dark:bg-[#A78BFA]/15 border border-[#A78BFA]/30 text-[#7C5CFA] dark:text-[#A78BFA] text-xs font-bold uppercase tracking-wider">
            <span>Core Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#172033] dark:text-[#F7F6F2] tracking-tight font-heading">
            Four focused tools for everyday care
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-300">
            Built to help patients understand their health data and collaborate clearly with clinicians.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {capabilities.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.id}
                className="p-6 sm:p-7 rounded-2xl gradient-border-card hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${cap.iconBgClass} ${cap.accentClass}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-semibold text-[#64748B] dark:text-slate-400 bg-white dark:bg-slate-800/80 border border-[#E5E4DE] dark:border-slate-700 px-2.5 py-1 rounded-lg">
                      {cap.subtitle}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#172033] dark:text-white mb-2">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-[#475569] dark:text-slate-300 leading-relaxed mb-4">
                    {cap.description}
                  </p>

                  <ul className="flex flex-wrap gap-2 mb-6">
                    {cap.highlights.map((h) => (
                      <li
                        key={h}
                        className="text-[11px] font-medium text-[#334155] dark:text-slate-300 bg-white dark:bg-slate-900/80 border border-[#E5E4DE] dark:border-slate-700/80 px-2.5 py-1 rounded-md"
                      >
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <button
                    onClick={() => {
                      onNavigate(cap.route);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`inline-flex items-center gap-1.5 text-xs font-bold ${cap.accentClass} hover:underline cursor-pointer`}
                  >
                    <span>{cap.buttonLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CoreCapabilitiesSection;
