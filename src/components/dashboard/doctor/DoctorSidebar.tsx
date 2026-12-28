import React, { useEffect, useState } from 'react';
import { RoutePath } from '../../../types';
import { useAuth } from '../../../context/AuthContext';
import { clinicalStore } from '../../../services/clinicalStore';
import { ModernSidebar, SidebarNavGroup } from '../shared/ModernSidebar';
import {
  Users,
  Stethoscope,
  FileText,
  Compass,
  BarChart3,
  UserCheck,
  Sparkles,
  Pill,
  ClipboardList
} from 'lucide-react';

interface DoctorSidebarProps {
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const DoctorSidebar: React.FC<DoctorSidebarProps> = ({
  currentRoute,
  onNavigate,
  mobileOpen,
  onCloseMobile
}) => {
  const { user, logout } = useAuth();
  const [counts, setCounts] = useState<{
    emergency: number;
    abnormalLabs: number;
    escalations: number;
    tasks: number;
    totalPatients: number;
    draftOrders: number;
  }>({
    emergency: 0,
    abnormalLabs: 0,
    escalations: 0,
    tasks: 0,
    totalPatients: 0,
    draftOrders: 0
  });

  useEffect(() => {
    let isMounted = true;
    const fetchCounts = async () => {
      try {
        const data = await clinicalStore.fetchDoctorDashboard();
        const orders = clinicalStore.getMedicationOrders();
        const drafts = orders.filter((o) => o.status === 'draft').length;
        if (isMounted && data) {
          setCounts({
            emergency: data.urgentEmergencyCount || 0,
            abnormalLabs: data.abnormalLabsCount || 0,
            escalations: data.emergencyAlertsCount || 0,
            tasks: data.pendingHandoffsCount || 0,
            totalPatients: data.totalActivePatients || 0,
            draftOrders: drafts
          });
        }
      } catch (err) {
        console.error('Failed to load navigation badge counts', err);
      }
    };
    fetchCounts();
    const interval = setInterval(fetchCounts, 15000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  const groups: SidebarNavGroup[] = [
    {
      id: 'overview',
      label: 'Overview',
      items: [
        {
          id: 'queue',
          label: 'Clinical Queue & Triage',
          route: '/doctor',
          icon: Users,
          badge: counts.emergency > 0 ? { count: counts.emergency, tone: 'danger' } : undefined
        },
        {
          id: 'escalations',
          label: 'Triage Escalations',
          route: '/doctor/triage',
          icon: Compass,
          badge: counts.escalations > 0 ? { count: counts.escalations, tone: 'danger' } : undefined
        },
        {
          id: 'copilot',
          label: 'AI Clinical Copilot',
          route: '/doctor/copilot',
          icon: Sparkles
        }
      ]
    },
    {
      id: 'patient-care',
      label: 'Patient Care',
      items: [
        {
          id: 'patients',
          label: 'Patient Clinical Review',
          route: '/doctor/patients',
          matchRoutes: ['/doctor/consultations'],
          icon: Stethoscope,
          badge: counts.totalPatients > 0 ? { count: counts.totalPatients, tone: 'neutral' } : undefined
        },
        {
          id: 'reports',
          label: 'Diagnostic Lab Review',
          route: '/doctor/reports',
          icon: FileText,
          badge: counts.abnormalLabs > 0 ? { count: counts.abnormalLabs, tone: 'warning' } : undefined
        },
        {
          id: 'medications',
          label: 'Medication Management',
          route: '/doctor/medications',
          icon: Pill,
          badge: counts.draftOrders > 0 ? { count: counts.draftOrders, tone: 'accent' } : undefined
        },
        {
          id: 'handoffs',
          label: 'Patient Handoff Briefs',
          route: '/doctor/handoffs',
          icon: ClipboardList,
          badge: counts.tasks > 0 ? { count: counts.tasks, tone: 'accent' } : undefined
        }
      ]
    },
    {
      id: 'practice',
      label: 'Practice & Profile',
      items: [
        {
          id: 'analytics',
          label: 'Clinical Metrics & Safety',
          route: '/doctor/analytics',
          icon: BarChart3
        },
        {
          id: 'credentials',
          label: 'Physician Credentials',
          route: '/doctor/settings',
          icon: UserCheck
        }
      ]
    }
  ];

  const handleSignOut = () => {
    logout();
    onNavigate('/signin');
  };

  const statusLabel =
    user?.workingStatus === 'on_duty'
      ? 'On Duty'
      : user?.workingStatus === 'in_surgery'
      ? 'In Surgery'
      : user?.workingStatus === 'off_duty'
      ? 'Off Duty'
      : 'Active';

  return (
    <ModernSidebar
      variant="doctor"
      workspaceLabel="Clinician Workspace"
      groups={groups}
      currentRoute={currentRoute}
      onNavigate={onNavigate}
      mobileOpen={mobileOpen}
      onCloseMobile={onCloseMobile}
      userName={user?.name || 'Attending Physician'}
      userSubtitle={user?.specialty || `NPI: ${user?.npi || '1942850192'}`}
      userAvatarUrl={user?.profileImageUrl}
      userStatusLabel={statusLabel}
      settingsRoute="/doctor/settings"
      onSignOut={handleSignOut}
      navAriaLabel="Doctor portal navigation"
    />
  );
};
