import React from 'react';

export type LogoSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type LogoVariant = 'default' | 'doctor' | 'patient';
export type LogoLayout = 'full' | 'compact' | 'stacked' | 'icon-only';
export type LogoSurface = 'auto' | 'light' | 'dark';

export interface MedicalLogoProps {
  size?: LogoSize;
  variant?: LogoVariant;
  layout?: LogoLayout;
  surface?: LogoSurface;
  subtitle?: string;
  showSubtitle?: boolean;
  className?: string;
  animate?: boolean;
}

const sizeConfig = {
  xs: {
    iconSize: 'w-6 h-6',
    titleText: 'text-sm',
    badgeText: 'text-[9px]',
    subText: 'text-[8px]',
    gap: 'gap-1.5'
  },
  sm: {
    iconSize: 'w-8 h-8',
    titleText: 'text-base',
    badgeText: 'text-[10px]',
    subText: 'text-[9px]',
    gap: 'gap-2'
  },
  md: {
    iconSize: 'w-10 h-10',
    titleText: 'text-lg',
    badgeText: 'text-[11px]',
    subText: 'text-[10px]',
    gap: 'gap-2.5'
  },
  lg: {
    iconSize: 'w-12 h-12',
    titleText: 'text-xl',
    badgeText: 'text-xs',
    subText: 'text-[11px]',
    gap: 'gap-3'
  },
  xl: {
    iconSize: 'w-16 h-16',
    titleText: 'text-2xl',
    badgeText: 'text-xs',
    subText: 'text-xs',
    gap: 'gap-3.5'
  }
};

export const MedicalAILogo: React.FC<MedicalLogoProps> = ({
  size = 'md',
  variant = 'default',
  layout = 'full',
  surface = 'auto',
  subtitle,
  showSubtitle = true,
  className = '',
  animate = true
}) => {
  const cfg = sizeConfig[size];

  const defaultSubtitle =
    variant === 'doctor'
      ? 'Clinician Workspace'
      : variant === 'patient'
      ? 'Patient Health Portal'
      : 'Smarter Care. Clearer Health.';

  const displaySubtitle = subtitle !== undefined ? subtitle : defaultSubtitle;

  const titleColor =
    surface === 'dark'
      ? 'text-[#F7F6F2]'
      : surface === 'light'
      ? 'text-[#172033]'
      : 'text-[#172033] dark:text-[#F7F6F2]';

  const subtitleColor =
    surface === 'dark'
      ? 'text-slate-400'
      : surface === 'light'
      ? 'text-[#697386]'
      : 'text-[#697386] dark:text-slate-400';

  const isStacked = layout === 'stacked';

  return (
    <div
      className={`inline-flex ${
        isStacked ? 'flex-col items-center text-center' : 'items-center text-left'
      } ${cfg.gap} select-none group ${className}`}
    >
      {/* MedicalAI Icon Mark: Medical Cross + Subtle Heartbeat + Connected Intelligence */}
      <div
        className={`relative ${cfg.iconSize} rounded-xl bg-[#101827] border border-[#19C7A0]/35 shadow-sm transition-transform duration-200 ${
          animate ? 'group-hover:scale-105' : ''
        } shrink-0 flex items-center justify-center overflow-hidden`}
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          aria-hidden="true"
        >
          <rect x="13" y="5" width="6" height="22" rx="2.5" fill="#F7F6F2" fillOpacity="0.16" />
          <rect x="5" y="13" width="22" height="6" rx="2.5" fill="#F7F6F2" fillOpacity="0.16" />
          <path
            d="M4.5 16H10L12.8 10.5L16.2 21.5L19.5 8.5L22.5 19.5L24.5 16H27.5"
            stroke="#19C7A0"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="19.5" cy="8.5" r="2.1" fill="#A78BFA" />
          <circle cx="19.5" cy="8.5" r="0.9" fill="#F7F6F2" />
          <circle cx="27.5" cy="16" r="1.6" fill="#19C7A0" />
        </svg>
      </div>

      {/* Typography Wordmark */}
      {layout !== 'icon-only' && (
        <div className={`flex flex-col leading-none ${isStacked ? 'items-center' : 'text-left'}`}>
          <div className="flex items-center gap-1.5">
            <span className={`${cfg.titleText} font-extrabold tracking-tight font-heading ${titleColor}`}>
              Medical<span className="text-[#0F9F80] dark:text-[#19C7A0]">AI</span>
            </span>

            {variant === 'doctor' && (
              <span
                className={`px-1.5 py-0.5 rounded-md bg-[#19C7A0]/15 text-[#0F9F80] dark:text-[#19C7A0] font-mono font-semibold ${cfg.badgeText} border border-[#19C7A0]/30 uppercase tracking-wider`}
              >
                MD
              </span>
            )}
            {variant === 'patient' && (
              <span
                className={`px-1.5 py-0.5 rounded-md bg-[#A78BFA]/15 text-[#7C5CFA] dark:text-[#A78BFA] font-mono font-semibold ${cfg.badgeText} border border-[#A78BFA]/30 uppercase tracking-wider`}
              >
                PORTAL
              </span>
            )}
          </div>

          {showSubtitle && displaySubtitle && (layout === 'full' || layout === 'stacked') && (
            <span className={`mt-1 ${cfg.subText} font-semibold uppercase tracking-wider ${subtitleColor}`}>
              {displaySubtitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export const MedicalLogo = MedicalAILogo;
