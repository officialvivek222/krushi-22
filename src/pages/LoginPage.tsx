import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  Eye,
  EyeOff,
  HandCoins,
  Info,
  Lock,
  LogIn,
  MapPin,
  Package,
  ShieldCheck,
  Sprout,
  Tractor,
  User,
} from 'lucide-react';
import { LogoBadge } from '../components/LogoBadge';
import { SHOP_INFO } from '../data/mock';
import { useApp } from '../context/AppContext';

export function LoginPage() {
  const navigate = useNavigate();
  const { login, showToast } = useApp();
  const [selectedUser, setSelectedUser] = useState('Owner (Ritesh Rajput)');
  const [pin, setPin] = useState('1234');
  const [showPin, setShowPin] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.trim().length < 4) {
      showToast('Enter 4-digit PIN (demo: 1234)');
      return;
    }
    login();
    navigate('/home', { replace: true });
  };

  return (
    <div className="min-h-screen w-full bg-[#DCE3DB] flex justify-center">
      <div className="w-full max-w-[430px] min-h-screen bg-[#F3F5F2] flex flex-col justify-between px-4 py-6 border-x border-[#E6EAE5] shadow-xl">
        {/* Top Shop Identity */}
        <div className="space-y-4">
          <div className="bg-gradient-to-br from-[#EEF5EF] via-white to-[#EEF5EF] rounded-2xl border border-[#DCE8DD] p-4 shadow-sm">
            <div className="flex items-center gap-3.5">
              <LogoBadge size="lg" />
              <div className="min-w-0">
                <h1 className="font-heading font-extrabold text-2xl text-[#1B5E32] leading-tight">
                  {SHOP_INFO.name}
                </h1>
                <p className="font-heading font-bold text-sm text-[#18201A]">
                  {SHOP_INFO.subtitle}
                </p>
                <p className="text-xs text-[#5A645B] flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-[#1B5E32]" />
                  {SHOP_INFO.location}
                </p>
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-[#DCE8DD] text-center">
              <p className="text-xs font-semibold italic text-[#1B5E32]">
                {SHOP_INFO.tagline}
              </p>
            </div>

            <div className="grid grid-cols-4 gap-2 mt-3">
              {[
                { label: 'Seeds', icon: Sprout },
                { label: 'Fertilizers', icon: Package },
                { label: 'Pesticides', icon: ShieldCheck },
                { label: 'Agri Inputs', icon: HandCoins },
              ].map((cat) => {
                const Icon = cat.icon;
                return (
                  <div
                    key={cat.label}
                    className="flex flex-col items-center text-center gap-1"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#DCEEE0] text-[#1B5E32] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-semibold text-[#18201A] leading-tight">
                      {cat.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Login Card */}
          <form onSubmit={handleSubmit} className="card-surface p-5 space-y-4">
            <div className="flex flex-col items-center text-center pb-2 border-b border-[#E6EAE5]">
              <div className="w-12 h-12 rounded-2xl bg-[#EEF5EF] text-[#1B5E32] flex items-center justify-center mb-2">
                <Tractor className="w-6 h-6" />
              </div>
              <h2 className="font-heading font-bold text-xl text-[#18201A]">
                Owner Mobile View
              </h2>
              <p className="text-xs text-[#5A645B] mt-0.5">
                Sales, Stock &amp; Udhari Companion
              </p>
            </div>

            {/* User Select */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#5A645B] block">
                Select User
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#5A645B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={selectedUser}
                  onChange={(e) => setSelectedUser(e.target.value)}
                  className="w-full min-h-[48px] pl-10 pr-10 rounded-xl border border-[#E6EAE5] bg-[#F9FAF8] text-sm font-semibold text-[#18201A] appearance-none focus:outline-none focus:border-[#1B5E32]"
                >
                  <option value="Owner (Ritesh Rajput)">Owner (Ritesh Rajput)</option>
                  <option value="Manager (Ganesh Shinde)">Manager (Ganesh Shinde)</option>
                </select>
                <ChevronDown className="w-4 h-4 text-[#5A645B] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* PIN Input */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-[#5A645B]">
                  Enter 4-Digit PIN
                </label>
                <span className="text-[11px] font-medium text-[#1B5E32]">
                  Demo PIN: 1234
                </span>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#5A645B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type={showPin ? 'text' : 'password'}
                  inputMode="numeric"
                  maxLength={6}
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Enter PIN"
                  className="w-full min-h-[48px] pl-10 pr-12 rounded-xl border border-[#E6EAE5] bg-[#F9FAF8] text-base font-heading font-bold tracking-widest text-[#18201A] focus:outline-none focus:border-[#1B5E32]"
                />
                <button
                  type="button"
                  onClick={() => setShowPin((v) => !v)}
                  aria-label={showPin ? 'Hide PIN' : 'Show PIN'}
                  className="w-11 h-11 flex items-center justify-center absolute right-0.5 top-1/2 -translate-y-1/2 text-[#5A645B]"
                >
                  {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-0.5">
              <label className="flex items-center gap-2 text-xs font-medium text-[#18201A] min-h-[36px] cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 accent-[#1B5E32] rounded"
                />
                Remember Me
              </label>
              <button
                type="button"
                onClick={() => showToast('Default demo PIN is 1234')}
                className="text-xs font-semibold text-[#1B5E32] min-h-[36px] px-1"
              >
                Forgot PIN?
              </button>
            </div>

            <button
              type="submit"
              className="w-full min-h-[50px] rounded-xl bg-[#1B5E32] hover:bg-[#144726] active:scale-[0.99] text-white font-heading font-bold text-base flex items-center justify-center gap-2 shadow-sm transition-all"
            >
              <LogIn className="w-5 h-5" />
              Login
            </button>

            <div className="flex items-center justify-center gap-1.5 text-xs text-[#5A645B] pt-1">
              <Info className="w-3.5 h-3.5 text-[#1B5E32]" />
              <span>
                {SHOP_INFO.name} | {SHOP_INFO.location}
              </span>
            </div>
          </form>
        </div>

        {/* Footer */}
        <footer className="pt-5 text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EEF5EF] border border-[#CFE3D3] text-[11px] font-semibold text-[#1B5E32]">
            <ShieldCheck className="w-3.5 h-3.5" />
            PC Synced Owner View
          </div>
          <p className="text-xs text-[#5A645B]">
            Powered by{' '}
            <span className="font-heading font-bold text-[#18201A]">
              {SHOP_INFO.poweredBy}
            </span>
          </p>
        </footer>
      </div>
    </div>
  );
}
