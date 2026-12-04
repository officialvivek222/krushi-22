import { useNavigate } from 'react-router-dom';
import {
  Cloud,
  Globe,
  LogOut,
  MapPin,
  Phone,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { LogoBadge } from '../components/LogoBadge';
import { useApp } from '../context/AppContext';
import { SHOP_INFO } from '../data/mock';
import { formatSyncTime } from '../utils/format';

export function SettingsPage() {
  const navigate = useNavigate();
  const { language, setLanguage, lastSyncIso, syncNow, resetDemoData, logout } =
    useApp();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <AppShell
      variant="sub"
      title="Profile & Settings"
      subtitle="Nisarg Agro Mobile Companion"
      backTo="/home"
    >
      {/* Owner & Business Info */}
      <section className="card-surface p-4 space-y-3">
        <div className="flex items-center gap-3">
          <LogoBadge size="md" />
          <div className="min-w-0">
            <h2 className="font-heading font-extrabold text-base text-[#18201A]">
              {SHOP_INFO.name}
            </h2>
            <p className="text-xs font-semibold text-[#1B5E32]">
              {SHOP_INFO.subtitle}
            </p>
            <p className="text-xs text-[#5A645B] flex items-center gap-1 mt-0.5">
              <MapPin className="w-3 h-3 shrink-0" />
              {SHOP_INFO.fullAddress}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-[#E6EAE5] text-xs">
          <div>
            <span className="text-[#5A645B] block">Owner</span>
            <span className="font-bold text-[#18201A]">
              {SHOP_INFO.ownerName}
            </span>
          </div>
          <div>
            <span className="text-[#5A645B] block">Mobile</span>
            <span className="font-bold text-[#18201A] flex items-center gap-1">
              <Phone className="w-3 h-3 text-[#1B5E32]" />
              {SHOP_INFO.ownerMobile}
            </span>
          </div>
          <div>
            <span className="text-[#5A645B] block">Seeds Licence</span>
            <span className="font-semibold text-[#18201A]">
              {SHOP_INFO.seedLicence}
            </span>
          </div>
          <div>
            <span className="text-[#5A645B] block">Fertilizer Licence</span>
            <span className="font-semibold text-[#18201A]">
              {SHOP_INFO.fertilizerLicence}
            </span>
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#EEF5EF] text-[#1B5E32] text-xs font-semibold">
          <ShieldCheck className="w-4 h-4" />
          Standard Sales Bill Mode (Shop PC)
        </div>
      </section>

      {/* Language Preference */}
      <section className="card-surface p-4 space-y-2.5">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-[#1B5E32]" />
          <h3 className="font-heading font-bold text-sm text-[#18201A]">
            Preferred Language
          </h3>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setLanguage('en')}
            className={`min-h-[44px] rounded-xl text-xs font-bold border ${
              language === 'en'
                ? 'bg-[#EEF5EF] border-[#1B5E32] text-[#1B5E32]'
                : 'bg-white border-[#E6EAE5] text-[#5A645B]'
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => setLanguage('mr')}
            className={`min-h-[44px] rounded-xl text-xs font-bold border ${
              language === 'mr'
                ? 'bg-[#EEF5EF] border-[#1B5E32] text-[#1B5E32]'
                : 'bg-white border-[#E6EAE5] text-[#5A645B]'
            }`}
          >
            मराठी (Marathi)
          </button>
        </div>
      </section>

      {/* Data Sync */}
      <section className="card-surface p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Cloud className="w-4 h-4 text-[#1B5E32]" />
            <h3 className="font-heading font-bold text-sm text-[#18201A]">
              Shop PC Sync
            </h3>
          </div>
          <span className="text-xs text-[#5A645B]">
            {formatSyncTime(lastSyncIso)}
          </span>
        </div>
        <button
          type="button"
          onClick={syncNow}
          className="w-full min-h-[44px] rounded-xl bg-[#1B5E32] text-white font-bold text-xs flex items-center justify-center gap-2"
        >
          <RefreshCw className="w-4 h-4" />
          Sync Now with Shop PC
        </button>
      </section>

      {/* Demo Controls & Logout */}
      <div className="space-y-2.5">
        <button
          type="button"
          onClick={resetDemoData}
          className="w-full min-h-[46px] rounded-xl bg-white border border-[#E6EAE5] text-[#18201A] font-semibold text-xs flex items-center justify-center gap-2"
        >
          <RotateCcw className="w-4 h-4 text-[#5A645B]" />
          Reset Demo Data
        </button>

        <button
          type="button"
          onClick={handleLogout}
          className="w-full min-h-[46px] rounded-xl bg-[#FDECEC] text-[#C62828] font-bold text-xs flex items-center justify-center gap-2"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>

      <p className="text-center text-xs text-[#5A645B] pt-2">
        Powered by{' '}
        <span className="font-heading font-bold text-[#18201A]">
          {SHOP_INFO.poweredBy}
        </span>
      </p>
    </AppShell>
  );
}
