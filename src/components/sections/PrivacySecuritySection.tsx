import React from 'react';
import {
  Lock,
  Key,
  ShieldCheck,
  FileKey,
  History,
  UserCheck,
  EyeOff,
  ArrowRight,
  ShieldAlert,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import { RoutePath } from '../../types';

interface PrivacySecuritySectionProps {
  onNavigate?: (route: RoutePath) => void;
}

export const PrivacySecuritySection: React.FC<PrivacySecuritySectionProps> = ({ onNavigate }) => {
  const securityPillars = [
    {
      icon: Lock,
      title: 'Authentication & Account Protection',
      desc: 'Secured with enterprise Firebase Authentication and multi-factor session validation. Passwords and tokens are never stored in plaintext.',
      tag: 'Identity Guard'
    },
    {
      icon: Key,
      title: 'Role-Based Access Control',
      desc: 'Strict server-enforced boundaries separate Patient Portal views from Doctor Clinical Cockpits. Patients cannot access clinician tools and vice-versa.',
      tag: 'Role Enforcement'
    },
    {
      icon: UserCheck,
      title: 'Patient-Controlled Sharing',
      desc: 'Your medical narrative is private by default. You explicitly generate time-limited QR passes when consulting with attending physicians.',
      tag: 'Explicit Consent'
    },
    {
      icon: FileKey,
      title: 'Secure Medical Data Handling',
      desc: 'All records and document OCR extracts are transmitted over TLS with modern ciphers and stored within isolated Firestore databases.',
      tag: 'Data Segregation'
    },
    {
      icon: History,
      title: 'Audit Trails & Access Records',
      desc: 'Every QR token scan, document view, and data export request generates an indelible audit log with verified timestamps for patient review.',
      tag: 'Audit Logs'
    },
    {
      icon: EyeOff,
      title: 'Zero Behavioral Advertising',
      desc: 'Your health conditions and questions are never monetized, brokered to advertisers, or used to build commercial marketing profiles.',
      tag: 'No Data Brokerage'
    }
  ];

  return (
    <section
      className="py-20 lg:py-28 bg-[#F7F6F2] dark:bg-[#101827] border-b border-[#E5E4DE] dark:border-[#283548] transition-colors"
      id="security"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-900/60 text-[#0F9F80] dark:text-[#19C7A0] text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Honest Security & Governance</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#172033] dark:text-white tracking-tight">
            Trust, Privacy, and Data Governance
          </h2>
          <p className="text-base text-[#64748B] dark:text-slate-300 leading-relaxed font-normal">
            We treat your health data as confidential clinical context. Our protections stem from verified engineering practices, role segregation, and transparent consent.
          </p>
        </div>

        {/* 6-Grid Security Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {securityPillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                className="bg-white dark:bg-[#171F30] p-6 rounded-2xl border border-[#E5E4DE] dark:border-[#283548] shadow-xs hover:shadow-md transition-all flex flex-col justify-between text-left"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-[#0F9F80] dark:text-[#19C7A0] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[#64748B] dark:text-slate-400">
                      {p.tag}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-[#172033] dark:text-white mb-2">
                    {p.title}
                  </h3>
                  <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
                    {p.desc}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-[#E5E4DE]/60 dark:border-[#283548] flex items-center gap-1.5 text-[11px] text-[#16865C] font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Verified Architecture</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Medical Safety Boundary & Compliance Banner */}
        <div className="rounded-2xl bg-white dark:bg-[#171F30] border border-[#E5E4DE] dark:border-[#283548] p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6 text-left">
          <div className="space-y-1.5 max-w-2xl">
            <h4 className="text-sm font-bold text-[#172033] dark:text-white flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-[#D97706]" />
              <span>Medical Safety Boundary &amp; Transparent Governance</span>
            </h4>
            <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
              AI-generated outputs in MedicalAI are strictly informational—they are not a medical diagnosis, treatment prescription, or emergency dispatch service. For urgent symptoms, contact local emergency services or a licensed clinician immediately.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {onNavigate && (
              <>
                <button
                  onClick={() => {
                    onNavigate('/medical-disclaimer');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-4 py-2 text-xs font-semibold text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 hover:bg-amber-100 rounded-xl transition-colors cursor-pointer"
                >
                  Medical Disclaimer
                </button>
                <button
                  onClick={() => {
                    onNavigate('/privacy');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-4 py-2 text-xs font-semibold text-[#0F9F80] dark:text-[#19C7A0] bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 rounded-xl transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
                <button
                  onClick={() => {
                    onNavigate('/terms');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-4 py-2 text-xs font-semibold text-[#64748B] dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
                >
                  Terms of Service
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrivacySecuritySection;
