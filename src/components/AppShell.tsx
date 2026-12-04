import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  BarChart3,
  Bell,
  FileText,
  Home,
  Package,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LogoBadge } from './LogoBadge';
import { SHOP_INFO } from '../data/mock';

interface AppShellProps {
  children: React.ReactNode;
  variant?: 'main' | 'sub';
  title?: string;
  subtitle?: string;
  rightSlot?: React.ReactNode;
  backTo?: string;
}

const NAV_TABS = [
  { to: '/home', label: 'Home', icon: Home },
  { to: '/bills', label: 'Bills', icon: FileText },
  { to: '/stock', label: 'Stock', icon: Package },
  { to: '/udhari', label: 'Udhari', icon: Users },
  { to: '/reports', label: 'Reports', icon: BarChart3 },
];

export function AppShell({
  children,
  variant = 'main',
  title,
  subtitle,
  rightSlot,
  backTo,
}: AppShellProps) {
  const navigate = useNavigate();
  const { alerts, toastMessage } = useApp();

  return (
    <div className="min-h-screen w-full bg-[#DCE3DB] flex justify-center">
      <div className="w-full max-w-[430px] min-h-screen bg-[#F3F5F2] flex flex-col relative shadow-xl border-x border-[#E6EAE5]">
        {variant === 'main' ? (
          <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#E6EAE5] px-4 h-16 flex items-center justify-between">
            <button
              type="button"
              onClick={() => navigate('/home')}
              className="flex items-center gap-2.5 text-left min-h-[44px]"
            >
              <LogoBadge size="sm" />
              <div className="leading-tight">
                <div className="font-heading font-bold text-base text-[#18201A]">
                  {SHOP_INFO.name}
                </div>
                <div className="text-[11px] text-[#5A645B] font-medium">
                  {SHOP_INFO.subtitle}
                </div>
              </div>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => navigate('/alerts')}
                aria-label="Notifications and Alerts"
                className="relative w-11 h-11 rounded-xl bg-[#F3F5F2] hover:bg-[#EEF5EF] flex items-center justify-center text-[#18201A] transition-colors"
              >
                <Bell className="w-5 h-5" />
                {alerts.length > 0 && (
                  <span className="absolute top-1.5 right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#C62828] text-white text-[10px] font-bold flex items-center justify-center">
                    {alerts.length}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => navigate('/settings')}
                aria-label="Owner Profile and Settings"
                className="w-11 h-11 rounded-full bg-[#1B5E32] text-white font-heading font-bold text-sm flex items-center justify-center shadow-sm hover:bg-[#144726] transition-colors"
              >
                {SHOP_INFO.ownerInitials}
              </button>
            </div>
          </header>
        ) : (
          <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#E6EAE5] px-3 h-16 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={() => (backTo ? navigate(backTo) : navigate(-1))}
                aria-label="Go back"
                className="w-11 h-11 rounded-xl hover:bg-[#F3F5F2] flex items-center justify-center text-[#18201A] shrink-0"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="min-w-0">
                <h1 className="font-heading font-bold text-lg text-[#18201A] truncate">
                  {title}
                </h1>
                {subtitle && (
                  <p className="text-xs text-[#5A645B] truncate">{subtitle}</p>
                )}
              </div>
            </div>
            {rightSlot && <div className="shrink-0">{rightSlot}</div>}
          </header>
        )}

        <main
          className={`flex-1 px-4 pt-4 ${
            variant === 'main' ? 'pb-24' : 'pb-8'
          } space-y-4`}
        >
          {children}
        </main>

        {variant === 'main' && (
          <nav
            aria-label="Bottom navigation"
            className="fixed bottom-0 z-30 w-full max-w-[430px] bg-white border-t border-[#E6EAE5] px-1.5 py-1.5 flex items-center justify-around shadow-[0_-4px_16px_rgba(24,32,26,0.05)]"
          >
            {NAV_TABS.map((tab) => {
              const Icon = tab.icon;
              return (
                <NavLink
                  key={tab.to}
                  to={tab.to}
                  className={({ isActive }) =>
                    `flex flex-col items-center justify-center min-w-[60px] min-h-[48px] px-2 py-1 rounded-xl text-[11px] font-semibold transition-colors ${
                      isActive
                        ? 'text-[#1B5E32] bg-[#EEF5EF]'
                        : 'text-[#5A645B] hover:text-[#18201A]'
                    }`
                  }
                >
                  <Icon className="w-5 h-5 mb-0.5" />
                  <span>{tab.label}</span>
                </NavLink>
              );
            })}
          </nav>
        )}

        {toastMessage && (
          <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 bg-[#18201A] text-white text-xs font-semibold px-4 py-2.5 rounded-full shadow-lg whitespace-nowrap">
            {toastMessage}
          </div>
        )}
      </div>
    </div>
  );
}
