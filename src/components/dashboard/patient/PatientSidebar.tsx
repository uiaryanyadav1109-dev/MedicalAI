import React from 'react';
import { RoutePath } from '../../../types';
import { useAuth } from '../../../context/AuthContext';
import { useLanguage } from '../../../i18n';
import { ModernSidebar, SidebarNavGroup } from '../shared/ModernSidebar';
import {
  Activity,
  LayoutDashboard,
  Bot,
  FileText,
  HeartPulse,
  Pill,
  Clock,
  Compass,
  Stethoscope,
  Share2,
  User,
  ShieldCheck,
  CreditCard,
  Users,
  Radio,
  FileCheck2
} from 'lucide-react';

interface PatientSidebarProps {
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onOpenSosModal?: () => void;
}

export const PatientSidebar: React.FC<PatientSidebarProps> = ({
  currentRoute,
  onNavigate,
  mobileOpen,
  onCloseMobile,
  onOpenSosModal
}) => {
  const { user, logout } = useAuth();
  const { t } = useLanguage();

  const groups: SidebarNavGroup[] = [
    {
      id: 'overview',
      label: 'Overview',
      items: [
        {
          id: 'overview',
          label: t('dashboard.overview'),
          route: '/dashboard',
          icon: LayoutDashboard
        },
        {
          id: 'ai-assistant',
          label: t('dashboard.aiAssistant'),
          route: '/dashboard/chat',
          icon: Bot
        },
        {
          id: 'assessment',
          label: t('dashboard.startAssessment'),
          route: '/dashboard/consultation',
          icon: Activity
        },
        {
          id: 'triage',
          label: t('dashboard.triageAssessment'),
          route: '/dashboard/triage',
          icon: Compass
        }
      ]
    },
    {
      id: 'health-reports',
      label: 'Health & Reports',
      items: [
        {
          id: 'records',
          label: t('dashboard.healthRecords'),
          route: '/dashboard/health-records',
          matchRoutes: ['/dashboard/reports'],
          icon: FileText
        },
        {
          id: 'vitals',
          label: t('dashboard.vitalsIntelligence'),
          route: '/dashboard/vitals',
          icon: HeartPulse
        },
        {
          id: 'medications',
          label: t('dashboard.medications'),
          route: '/dashboard/medications',
          icon: Pill
        },
        {
          id: 'timeline',
          label: t('dashboard.healthTimeline'),
          route: '/dashboard/timeline',
          icon: Clock
        }
      ]
    },
    {
      id: 'sharing',
      label: 'Records & Sharing',
      items: [
        {
          id: 'patient-card',
          label: t('dashboard.digitalCard'),
          route: '/dashboard/patient-card',
          icon: CreditCard
        },
        {
          id: 'qr-sharing',
          label: t('dashboard.shareQr'),
          route: '/dashboard/qr-sharing',
          icon: Share2
        },
        {
          id: 'data-requests',
          label: t('dashboard.dataAccessRequests'),
          route: '/dashboard/data-access-requests',
          icon: FileCheck2
        },
        {
          id: 'doctor-handoff',
          label: t('dashboard.doctorHandoff'),
          route: '/dashboard/doctor-handoff',
          icon: Stethoscope
        }
      ]
    },
    {
      id: 'safety-account',
      label: 'Safety & Profile',
      items: [
        {
          id: 'emergency-contacts',
          label: t('dashboard.emergencyContacts'),
          route: '/dashboard/emergency-contacts',
          icon: Users
        },
        {
          id: 'sos',
          label: t('dashboard.emergencySos'),
          route: '/dashboard/sos',
          icon: Radio
        },
        {
          id: 'identity',
          label: t('settings.privacy'),
          route: '/dashboard/identity-verification',
          icon: ShieldCheck
        },
        {
          id: 'profile',
          label: t('settings.profile'),
          route: '/dashboard/profile',
          icon: User
        }
      ]
    }
  ];

  const handleSignOut = () => {
    logout();
    onNavigate('/signin');
  };

  const quickAction = onOpenSosModal ? (
    <button
      type="button"
      onClick={onOpenSosModal}
      className="w-full px-3 py-2 bg-rose-600 hover:bg-rose-700 active:bg-rose-800 text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
    >
      <Radio className="w-3.5 h-3.5 text-rose-100" />
      <span>{t('emergency.sosButton')}</span>
    </button>
  ) : undefined;

  const collapsedQuickAction = onOpenSosModal ? (
    <button
      type="button"
      onClick={onOpenSosModal}
      title={t('emergency.sosButton')}
      aria-label={t('emergency.sosButton')}
      className="w-full p-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl shadow-xs transition-colors flex items-center justify-center cursor-pointer"
    >
      <Radio className="w-4 h-4" />
    </button>
  ) : undefined;

  return (
    <ModernSidebar
      variant="patient"
      workspaceLabel={t('dashboard.patientPortal')}
      groups={groups}
      currentRoute={currentRoute}
      onNavigate={onNavigate}
      mobileOpen={mobileOpen}
      onCloseMobile={onCloseMobile}
      userName={user?.name || 'Patient Account'}
      userSubtitle={`ID: ${user?.patientId || user?.mrn || 'MAI-80429'}`}
      userAvatarUrl={user?.profileImageUrl}
      userStatusLabel={t('dashboard.verifiedSession')}
      settingsRoute="/dashboard/settings"
      onSignOut={handleSignOut}
      quickAction={quickAction}
      collapsedQuickAction={collapsedQuickAction}
      navAriaLabel="Patient portal navigation"
    />
  );
};
