import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Calendar,
  CheckCircle2,
  ClipboardList,
  HandCoins,
  MessageCircle,
  Package,
  RefreshCw,
  ShoppingCart,
  Smartphone,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts';
import { AppShell } from '../components/AppShell';
import { PaymentModePill } from '../components/StatusPill';
import { useApp } from '../context/AppContext';
import { SHOP_INFO } from '../data/mock';
import { formatDateFull, formatDateShort, formatINR, formatSyncTime } from '../utils/format';

const PAYMENT_MIX_DATA = [
  { name: 'Cash', value: 32100, pct: 67, color: '#1B5E32' },
  { name: 'UPI', value: 16150, pct: 33, color: '#1E4E8C' },
  { name: 'Udhari', value: 0, pct: 0, color: '#E09A1A' },
];

export function HomePage() {
  const navigate = useNavigate();
  const { bills, customers, alerts, stock, lastSyncIso, syncNow, addToPurchaseList } = useApp();

  const topUdhari = [...customers]
    .filter((c) => c.udhariBalance > 0)
    .sort((a, b) => b.udhariBalance - a.udhariBalance)
    .slice(0, 3);

  const recentBills = bills.slice(0, 3);
  const ureaItem = stock.find((s) => s.id === 'stk-2');

  return (
    <AppShell variant="main">
      {/* Greeting & Date + Sync */}
      <section className="space-y-2.5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h1 className="font-heading font-extrabold text-xl text-[#18201A] leading-snug">
              Welcome, {SHOP_INFO.ownerName}!
            </h1>
            <p className="text-xs text-[#5A645B]">
              Here&apos;s today&apos;s shop overview
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white border border-[#E6EAE5] text-xs font-semibold text-[#18201A] shrink-0">
            <Calendar className="w-3.5 h-3.5 text-[#1B5E32]" />
            <span>{formatDateFull(0)}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={syncNow}
          className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-[#EEF5EF] border border-[#D4E6D7] text-xs text-[#1B5E32] font-medium"
        >
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            Synced from Shop PC • {formatSyncTime(lastSyncIso)}
          </span>
          <span className="inline-flex items-center gap-1 font-bold">
            <RefreshCw className="w-3.5 h-3.5" />
            Sync
          </span>
        </button>
      </section>

      {/* 2x2 Stat Cards */}
      <section className="grid grid-cols-2 gap-3">
        <div className="card-surface p-3.5 bg-gradient-to-br from-[#F2F9F3] to-white">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-9 h-9 rounded-xl bg-[#1B5E32] text-white flex items-center justify-center shrink-0">
              <ShoppingCart className="w-4 h-4" />
            </div>
            <span className="text-xs font-semibold text-[#5A645B] leading-tight">
              Today&apos;s Sales
            </span>
          </div>
          <div className="font-heading font-extrabold text-xl text-[#18201A] tabular-nums">
            {formatINR(48250)}
          </div>
          <div className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-[#1B5E32]">
            <TrendingUp className="w-3.5 h-3.5" />
            +12% vs yesterday
          </div>
        </div>

        <div className="card-surface p-3.5 bg-gradient-to-br from-[#F1F6FC] to-white">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-9 h-9 rounded-xl bg-[#1E4E8C] text-white flex items-center justify-center shrink-0">
              <Wallet className="w-4 h-4" />
            </div>
            <span className="text-xs font-semibold text-[#5A645B] leading-tight">
              Cash Received
            </span>
          </div>
          <div className="font-heading font-extrabold text-xl text-[#18201A] tabular-nums">
            {formatINR(32100)}
          </div>
          <div className="mt-1 text-[11px] font-medium text-[#5A645B]">
            67% of total
          </div>
        </div>

        <div className="card-surface p-3.5 bg-gradient-to-br from-[#F1F6FC] to-white">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-9 h-9 rounded-xl bg-[#1E4E8C] text-white flex items-center justify-center shrink-0">
              <Smartphone className="w-4 h-4" />
            </div>
            <span className="text-xs font-semibold text-[#5A645B] leading-tight">
              UPI Received
            </span>
          </div>
          <div className="font-heading font-extrabold text-xl text-[#18201A] tabular-nums">
            {formatINR(16150)}
          </div>
          <div className="mt-1 text-[11px] font-medium text-[#5A645B]">
            33% of total
          </div>
        </div>

        <div
          onClick={() => navigate('/udhari')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && navigate('/udhari')}
          className="card-surface p-3.5 bg-gradient-to-br from-[#FFF8EB] to-white cursor-pointer active:scale-[0.99] transition-transform"
        >
          <div className="flex items-center gap-2 mb-2">
            <div className="w-9 h-9 rounded-xl bg-[#E09A1A] text-white flex items-center justify-center shrink-0">
              <HandCoins className="w-4 h-4" />
            </div>
            <span className="text-xs font-semibold text-[#5A645B] leading-tight">
              Udhari Given
            </span>
          </div>
          <div className="font-heading font-extrabold text-xl text-[#18201A] tabular-nums">
            {formatINR(7500)}
          </div>
          <div className="mt-1 text-[11px] font-medium text-[#B37400]">
            3 accounts
          </div>
        </div>
      </section>

      {/* Alerts Box */}
      <section className="card-surface p-4 bg-[#FFFDF8] border-[#F5DAA0]">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#FFF1D6] text-[#E09A1A] flex items-center justify-center">
              <AlertTriangle className="w-4 h-4" />
            </div>
            <h2 className="font-heading font-bold text-base text-[#18201A]">
              Alerts ({alerts.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('/alerts')}
            className="text-xs font-bold text-[#1B5E32] flex items-center gap-1 min-h-[36px] px-2"
          >
            View All <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-2">
          {alerts.slice(0, 3).map((alert) => (
            <div key={alert.id} className="flex items-start gap-2 text-xs">
              <span
                className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                  alert.severity === 'red' ? 'bg-[#C62828]' : 'bg-[#E09A1A]'
                }`}
              />
              <span className="text-[#18201A] font-medium leading-snug">
                {alert.title}
              </span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2 mt-3.5">
          <button
            type="button"
            onClick={() => {
              if (ureaItem) addToPurchaseList(ureaItem);
              navigate('/purchase-list');
            }}
            className="min-h-[44px] px-3 rounded-xl bg-[#FFF1D6] border border-[#F5DAA0] text-[#8A5A00] font-semibold text-xs flex items-center justify-center gap-1.5"
          >
            <ClipboardList className="w-4 h-4 shrink-0" />
            Add to Purchase List
          </button>
          <button
            type="button"
            onClick={() => navigate('/purchase-list')}
            className="min-h-[44px] px-3 rounded-xl bg-white border border-[#E6EAE5] text-[#18201A] font-semibold text-xs flex items-center justify-center gap-1.5"
          >
            View Purchase List
          </button>
        </div>
      </section>

      {/* Payment Mix Donut */}
      <section className="card-surface overflow-hidden">
        <div className="bg-[#1B5E32] px-4 py-2.5 flex items-center justify-between text-white">
          <h2 className="font-heading font-bold text-sm">Payment Mix (Today)</h2>
          <span className="text-[11px] font-medium text-white/80">Today</span>
        </div>
        <div className="p-4 flex items-center gap-4">
          <div className="w-32 h-32 relative shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={PAYMENT_MIX_DATA.filter((d) => d.value > 0)}
                  dataKey="value"
                  innerRadius={38}
                  outerRadius={56}
                  paddingAngle={3}
                  stroke="none"
                >
                  {PAYMENT_MIX_DATA.filter((d) => d.value > 0).map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="font-heading font-extrabold text-sm text-[#18201A] tabular-nums">
                {formatINR(48250)}
              </span>
              <span className="text-[10px] text-[#5A645B] font-medium">Total</span>
            </div>
          </div>

          <div className="flex-1 space-y-2.5 min-w-0">
            {PAYMENT_MIX_DATA.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between text-xs gap-2"
              >
                <span className="flex items-center gap-2 font-medium text-[#18201A]">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  {item.name}
                </span>
                <span className="font-heading font-bold text-[#18201A] tabular-nums whitespace-nowrap">
                  {formatINR(item.value)}{' '}
                  <span className="text-[#5A645B] font-normal">({item.pct}%)</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Bills */}
      <section className="card-surface overflow-hidden">
        <div className="bg-[#1B5E32] px-4 py-2.5 flex items-center justify-between text-white">
          <h2 className="font-heading font-bold text-sm">Recent Bills</h2>
          <button
            type="button"
            onClick={() => navigate('/bills')}
            className="text-xs font-semibold text-white/95 flex items-center gap-1"
          >
            View All <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="divide-y divide-[#E6EAE5]">
          {recentBills.map((bill) => (
            <button
              key={bill.id}
              type="button"
              onClick={() => navigate(`/bills/${bill.id}`)}
              className="w-full px-4 py-3 flex items-center justify-between gap-2 text-left hover:bg-[#F9FAF8] min-h-[54px]"
            >
              <div className="min-w-0">
                <div className="font-heading font-bold text-sm text-[#18201A]">
                  {bill.billNo}
                </div>
                <div className="text-xs text-[#5A645B] truncate">
                  {formatDateShort(bill.daysOffset)} • {bill.customerName}
                </div>
              </div>
              <div className="flex items-center gap-2.5 shrink-0">
                <span className="font-heading font-bold text-sm text-[#18201A] tabular-nums">
                  {formatINR(bill.totalAmount)}
                </span>
                <PaymentModePill mode={bill.paymentMode} />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Top Udhari List */}
      <section className="card-surface overflow-hidden">
        <div className="bg-[#1B5E32] px-4 py-2.5 flex items-center justify-between text-white">
          <h2 className="font-heading font-bold text-sm">Top Udhari List</h2>
          <button
            type="button"
            onClick={() => navigate('/udhari')}
            className="text-xs font-semibold text-white/95 flex items-center gap-1"
          >
            View All <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="divide-y divide-[#E6EAE5]">
          {topUdhari.map((cust) => (
            <button
              key={cust.id}
              type="button"
              onClick={() => navigate(`/udhari/${cust.id}`)}
              className="w-full px-4 py-3 flex items-center justify-between gap-2 text-left hover:bg-[#F9FAF8] min-h-[54px]"
            >
              <div className="min-w-0">
                <div className="font-semibold text-sm text-[#18201A] truncate">
                  {cust.name}
                </div>
                <div className="text-xs text-[#5A645B] truncate">
                  {cust.village} • {cust.overdueDays}d pending
                </div>
              </div>
              <span className="font-heading font-extrabold text-sm text-[#C62828] tabular-nums shrink-0">
                {formatINR(cust.udhariBalance)}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Quick Actions */}
      <section className="card-surface overflow-hidden">
        <div className="bg-[#1B5E32] px-4 py-2.5 text-white">
          <h2 className="font-heading font-bold text-sm">Quick Actions</h2>
        </div>
        <div className="p-3 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => navigate('/stock')}
            className="min-h-[48px] px-3 rounded-xl border border-[#E6EAE5] bg-[#F9FAF8] hover:bg-[#EEF5EF] text-[#18201A] font-semibold text-xs flex items-center justify-center gap-2"
          >
            <Package className="w-4 h-4 text-[#1B5E32]" />
            Check Stock
          </button>
          <button
            type="button"
            onClick={() => navigate('/reports')}
            className="min-h-[48px] px-3 rounded-xl border border-[#E6EAE5] bg-[#F9FAF8] hover:bg-[#EEF5EF] text-[#18201A] font-semibold text-xs flex items-center justify-center gap-2"
          >
            <BarChart3 className="w-4 h-4 text-[#1B5E32]" />
            View Reports
          </button>
          <button
            type="button"
            onClick={() => navigate('/whatsapp')}
            className="min-h-[48px] px-3 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
            Send on WhatsApp
          </button>
          <button
            type="button"
            onClick={() => navigate('/payments/record')}
            className="min-h-[48px] px-3 rounded-xl bg-[#1B5E32] hover:bg-[#144726] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm"
          >
            <HandCoins className="w-4 h-4" />
            Record Payment
          </button>
        </div>
      </section>
    </AppShell>
  );
}
