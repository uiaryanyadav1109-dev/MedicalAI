import React, { useEffect, useState } from 'react';
import { RoutePath } from '../../../types';
import { CareNovaLogo } from '../../common/MedicalLogo';
import { ProfileAvatar } from '../../common/ProfileAvatar';
import {
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  LogOut,
  X
} from 'lucide-react';

export interface SidebarNavItem {
  id: string;
  label: string;
  route: RoutePath;
  icon: React.ComponentType<{ className?: string }>;
  badge?: {
    count: number;
    tone?: 'danger' | 'warning' | 'accent' | 'neutral';
  };
  matchRoutes?: RoutePath[];
}

export interface SidebarNavGroup {
  id: string;
  label: string;
  items: SidebarNavItem[];
}

export interface ModernSidebarProps {
  variant: 'patient' | 'doctor';
  workspaceLabel: string;
  groups: SidebarNavGroup[];
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  userName: string;
  userSubtitle: string;
  userAvatarUrl?: string;
  userStatusLabel?: string;
  settingsRoute: RoutePath;
  onSignOut: () => void;
  quickAction?: React.ReactNode;
  collapsedQuickAction?: React.ReactNode;
  navAriaLabel: string;
}

const badgeToneClasses: Record<NonNullable<NonNullable<SidebarNavItem['badge']>['tone']>, string> = {
  danger: 'bg-rose-500/15 text-rose-600 dark:text-rose-300 border border-rose-500/30',
  warning: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30',
  accent: 'bg-[#8065F5]/15 text-[#6D4AFF] dark:text-[#A794FF] border border-[#8065F5]/30',
  neutral: 'bg-slate-200/80 dark:bg-[#132647] text-slate-700 dark:text-slate-300'
};

export const ModernSidebar: React.FC<ModernSidebarProps> = ({
  variant,
  workspaceLabel,
  groups,
  currentRoute,
  onNavigate,
  mobileOpen,
  onCloseMobile,
  userName,
  userSubtitle,
  userAvatarUrl,
  userStatusLabel,
  settingsRoute,
  onSignOut,
  quickAction,
  collapsedQuickAction,
  navAriaLabel
}) => {
  const storageKey = `carenova_sidebar_collapsed_${variant}`;
  const [collapsed, setCollapsed] = useState<boolean>(() => {
    try {
      return localStorage.getItem(storageKey) === 'true';
    } catch {
      return false;
    }
  });

  const toggleCollapsed = () => {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(storageKey, String(next));
      } catch {
        // storage safety
      }
      return next;
    });
  };

  // Close mobile drawer on Escape key
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseMobile();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen, onCloseMobile]);

  const handleNav = (route: RoutePath) => {
    onNavigate(route);
    onCloseMobile();
  };

  const renderContent = (isMobileDrawer: boolean) => {
    const isCompact = !isMobileDrawer && collapsed;

    return (
      <div className="flex flex-col h-full bg-[#F4F7FC] dark:bg-[#071326] text-[#071326] dark:text-[#F4F7FC] border-r border-[#DCE6EF] dark:border-[#1B2E4F] transition-colors">
        {/* Top Section: Brand + Workspace Label + Collapse/Close Control */}
        <div
          className={`h-16 px-3.5 border-b border-[#DCE6EF] dark:border-[#1B2E4F] flex items-center ${
            isCompact ? 'justify-center' : 'justify-between'
          } shrink-0`}
        >
          {!isCompact && (
            <button
              type="button"
              onClick={() => handleNav('/')}
              className="group text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#24D6B0] rounded-lg cursor-pointer min-w-0"
              aria-label="CareNova Home"
            >
              <CareNovaLogo
                size="sm"
                variant={variant}
                layout="full"
                subtitle={workspaceLabel}
              />
            </button>
          )}

          {isMobileDrawer ? (
            <button
              type="button"
              onClick={onCloseMobile}
              className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:text-[#071326] dark:hover:text-white hover:bg-white dark:hover:bg-[#0E1F3D] transition-colors cursor-pointer"
              aria-label="Close navigation drawer"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={toggleCollapsed}
              className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:text-[#071326] dark:hover:text-white hover:bg-white dark:hover:bg-[#0E1F3D] border border-transparent hover:border-[#DCE6EF] dark:hover:border-[#1B2E4F] transition-all cursor-pointer shrink-0"
              aria-label={isCompact ? 'Expand sidebar' : 'Collapse sidebar'}
              aria-expanded={!isCompact}
              title={isCompact ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {isCompact ? (
                <PanelLeftOpen className="w-4 h-4 text-[#0EA58A] dark:text-[#24D6B0]" />
              ) : (
                <PanelLeftClose className="w-4 h-4" />
              )}
            </button>
          )}
        </div>

        {/* Optional Quick Action (e.g. Patient Emergency SOS) */}
        {(quickAction || collapsedQuickAction) && (
          <div className="px-3 pt-3 pb-1 shrink-0">
            {isCompact ? collapsedQuickAction : quickAction}
          </div>
        )}

        {/* Grouped Navigation Sections */}
        <nav
          className="flex-1 px-2.5 py-3 space-y-4 overflow-y-auto overflow-x-hidden"
          aria-label={navAriaLabel}
        >
          {groups.map((group, groupIdx) => (
            <div key={group.id} className="space-y-1">
              {!isCompact ? (
                <div className="px-2.5 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400/90 select-none">
                  {group.label}
                </div>
              ) : (
                groupIdx > 0 && (
                  <div className="mx-2 my-2 border-t border-[#DCE6EF] dark:border-[#1B2E4F]" />
                )
              )}

              <ul className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive =
                    currentRoute === item.route ||
                    Boolean(item.matchRoutes?.includes(currentRoute));
                  const badgeCount = item.badge?.count || 0;
                  const badgeClass =
                    badgeToneClasses[item.badge?.tone || 'neutral'];

                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => handleNav(item.route)}
                        title={isCompact ? item.label : undefined}
                        aria-current={isActive ? 'page' : undefined}
                        className={`group relative w-full flex items-center ${
                          isCompact ? 'justify-center px-2 py-2.5' : 'justify-between px-3 py-2'
                        } rounded-xl text-xs font-medium transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#24D6B0] ${
                          isActive
                            ? 'bg-white dark:bg-[#0E1F3D] text-[#071326] dark:text-[#F4F7FC] font-semibold shadow-2xs ring-1 ring-[#DCE6EF] dark:ring-[#24D6B0]/30'
                            : 'text-slate-600 dark:text-slate-300 hover:bg-white/70 dark:hover:bg-[#0D1B35] hover:text-[#071326] dark:hover:text-white'
                        }`}
                      >
                        {/* Active Indicator Pill */}
                        {isActive && (
                          <span
                            className={`absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r-full ${
                              variant === 'doctor' ? 'bg-[#24D6B0]' : 'bg-[#8065F5]'
                            }`}
                            aria-hidden="true"
                          />
                        )}

                        <div className={`flex items-center ${isCompact ? '' : 'gap-2.5 min-w-0'}`}>
                          <Icon
                            className={`w-4 h-4 shrink-0 transition-transform duration-150 group-hover:scale-105 ${
                              isActive
                                ? variant === 'doctor'
                                  ? 'text-[#0EA58A] dark:text-[#24D6B0]'
                                  : 'text-[#6D4AFF] dark:text-[#24D6B0]'
                                : 'text-slate-500 dark:text-slate-400 group-hover:text-[#071326] dark:group-hover:text-white'
                            }`}
                          />
                          {!isCompact && <span className="truncate">{item.label}</span>}
                        </div>

                        {!isCompact && badgeCount > 0 && (
                          <span
                            className={`ml-2 px-1.5 py-0.5 text-[10px] font-semibold rounded-md shrink-0 ${badgeClass}`}
                          >
                            {badgeCount}
                          </span>
                        )}

                        {isCompact && badgeCount > 0 && (
                          <span
                            className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#24D6B0]"
                            aria-label={`${badgeCount} items`}
                          />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* Bottom Section: User Profile + Account Settings + Sign Out */}
        <div className="p-2.5 border-t border-[#DCE6EF] dark:border-[#1B2E4F] space-y-1.5 shrink-0 bg-white/50 dark:bg-[#061020]/60">
          {/* User Profile Card */}
          <div
            className={`flex items-center ${
              isCompact ? 'justify-center p-1.5' : 'gap-2.5 px-2.5 py-2'
            } rounded-xl bg-white dark:bg-[#0D1B35] border border-[#DCE6EF] dark:border-[#1B2E4F]`}
            title={isCompact ? `${userName} (${userSubtitle})` : undefined}
          >
            <ProfileAvatar
              name={userName}
              imageUrl={userAvatarUrl}
              size="xs"
              className="shrink-0"
            />
            {!isCompact && (
              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold text-[#071326] dark:text-[#F4F7FC] truncate">
                  {userName}
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate flex items-center gap-1.5">
                  <span className="truncate">{userSubtitle}</span>
                  {userStatusLabel && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 text-[#0EA58A] dark:text-[#24D6B0] font-semibold shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#24D6B0]" />
                        {userStatusLabel}
                      </span>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Account Settings & Sign Out Row */}
          <div className={`flex ${isCompact ? 'flex-col gap-1' : 'items-center gap-1.5'}`}>
            <button
              type="button"
              onClick={() => handleNav(settingsRoute)}
              title={isCompact ? 'Account Settings' : undefined}
              className={`flex items-center ${
                isCompact ? 'justify-center p-2' : 'flex-1 gap-2 px-2.5 py-2'
              } rounded-xl text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-[#0D1B35] hover:text-[#071326] dark:hover:text-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#24D6B0]`}
            >
              <Settings className="w-4 h-4 shrink-0" />
              {!isCompact && <span className="truncate">Settings</span>}
            </button>

            <button
              type="button"
              onClick={onSignOut}
              title={isCompact ? 'Sign Out' : undefined}
              className={`flex items-center ${
                isCompact ? 'justify-center p-2' : 'gap-1.5 px-2.5 py-2'
              } rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500`}
            >
              <LogOut className="w-4 h-4 shrink-0" />
              {!isCompact && <span>Sign Out</span>}
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop Persistent Collapsible Sidebar */}
      <aside
        className={`hidden lg:block shrink-0 h-screen sticky top-0 z-30 transition-all duration-200 ease-out ${
          collapsed ? 'w-[72px]' : 'w-64'
        }`}
      >
        {renderContent(false)}
      </aside>

      {/* Mobile Slide-Out Drawer with Backdrop */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-[#071326]/60 backdrop-blur-xs transition-opacity"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative w-72 max-w-[85vw] h-full z-10 shadow-2xl">
            {renderContent(true)}
          </div>
        </div>
      )}
    </>
  );
};
