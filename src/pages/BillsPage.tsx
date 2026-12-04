import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, FileText, Search } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { PaymentModePill } from '../components/StatusPill';
import { useApp } from '../context/AppContext';
import { PaymentMode } from '../types';
import { formatDateShort, formatINR } from '../utils/format';

type ModeFilter = 'All' | PaymentMode;

export function BillsPage() {
  const navigate = useNavigate();
  const { bills } = useApp();
  const [query, setQuery] = useState('');
  const [modeFilter, setModeFilter] = useState<ModeFilter>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return bills.filter((b) => {
      if (modeFilter !== 'All' && b.paymentMode !== modeFilter) return false;
      if (!q) return true;
      return (
        b.billNo.toLowerCase().includes(q) ||
        b.customerName.toLowerCase().includes(q) ||
        b.items.some((i) => i.name.toLowerCase().includes(q))
      );
    });
  }, [bills, query, modeFilter]);

  const totalSum = filtered.reduce((acc, b) => acc + b.totalAmount, 0);

  return (
    <AppShell variant="main">
      {/* Page Title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading font-extrabold text-xl text-[#18201A]">
            Recent Bills
          </h1>
          <p className="text-xs text-[#5A645B]">
            Synced from shop PC • Tap a bill to view or share
          </p>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-[#EEF5EF] text-[#1B5E32] text-xs font-bold">
          {filtered.length} Bills
        </span>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="w-4 h-4 text-[#5A645B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search bill no., customer, or item..."
          className="w-full min-h-[46px] pl-10 pr-4 rounded-xl bg-white border border-[#E6EAE5] text-sm text-[#18201A] placeholder:text-[#5A645B] focus:outline-none focus:border-[#1B5E32]"
        />
      </div>

      {/* Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
        {(['All', 'Cash', 'UPI', 'Udhari'] as ModeFilter[]).map((mode) => {
          const active = modeFilter === mode;
          return (
            <button
              key={mode}
              type="button"
              onClick={() => setModeFilter(mode)}
              className={`min-h-[40px] px-4 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                active
                  ? 'bg-[#1B5E32] text-white'
                  : 'bg-white text-[#5A645B] border border-[#E6EAE5]'
              }`}
            >
              {mode}
            </button>
          );
        })}
      </div>

      {/* Summary Bar */}
      <div className="card-surface px-4 py-3 flex items-center justify-between bg-[#EEF5EF]/60">
        <span className="text-xs font-semibold text-[#5A645B]">
          Filtered Total ({filtered.length} bills)
        </span>
        <span className="font-heading font-extrabold text-base text-[#1B5E32] tabular-nums">
          {formatINR(totalSum)}
        </span>
      </div>

      {/* Bill Cards */}
      <div className="space-y-2.5">
        {filtered.length === 0 ? (
          <div className="card-surface p-8 text-center space-y-2">
            <FileText className="w-8 h-8 text-[#5A645B] mx-auto" />
            <p className="text-sm font-semibold text-[#18201A]">No bills found</p>
            <p className="text-xs text-[#5A645B]">
              Try changing your search or payment mode filter.
            </p>
          </div>
        ) : (
          filtered.map((bill) => (
            <button
              key={bill.id}
              type="button"
              onClick={() => navigate(`/bills/${bill.id}`)}
              className="w-full card-surface p-4 text-left hover:border-[#1B5E32]/40 transition-colors flex items-center justify-between gap-3"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-heading font-bold text-sm text-[#18201A]">
                    {bill.billNo}
                  </span>
                  <PaymentModePill mode={bill.paymentMode} />
                </div>
                <div className="text-sm font-medium text-[#18201A] truncate">
                  {bill.customerName}
                </div>
                <div className="text-xs text-[#5A645B] truncate">
                  {formatDateShort(bill.daysOffset)} • {bill.time} •{' '}
                  {bill.items.length} item{bill.items.length > 1 ? 's' : ''}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <div className="text-right">
                  <div className="font-heading font-extrabold text-base text-[#18201A] tabular-nums">
                    {formatINR(bill.totalAmount)}
                  </div>
                  {bill.udhariBalance > 0 && (
                    <div className="text-[11px] font-semibold text-[#C62828] tabular-nums">
                      Due {formatINR(bill.udhariBalance)}
                    </div>
                  )}
                </div>
                <ChevronRight className="w-4 h-4 text-[#5A645B]" />
              </div>
            </button>
          ))
        )}
      </div>
    </AppShell>
  );
}
