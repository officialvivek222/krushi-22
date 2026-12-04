import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ChevronRight,
  HandCoins,
  MessageCircle,
  Phone,
  Search,
  Users,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';
import { formatINR } from '../utils/format';

export function UdhariPage() {
  const navigate = useNavigate();
  const { customers, payments } = useApp();
  const [query, setQuery] = useState('');
  const [onlyOverdue, setOnlyOverdue] = useState(false);

  const udhariCustomers = useMemo(() => {
    const q = query.trim().toLowerCase();
    return customers
      .filter((c) => c.udhariBalance > 0)
      .filter((c) => (!onlyOverdue ? true : c.overdueDays > 10))
      .filter((c) => {
        if (!q) return true;
        return (
          c.name.toLowerCase().includes(q) ||
          c.village.toLowerCase().includes(q) ||
          c.mobile.includes(q)
        );
      })
      .sort((a, b) => b.udhariBalance - a.udhariBalance);
  }, [customers, query, onlyOverdue]);

  const totalUdhari = customers.reduce((sum, c) => sum + c.udhariBalance, 0);
  const overdueCount = customers.filter(
    (c) => c.udhariBalance > 0 && c.overdueDays > 10
  ).length;
  const collectedToday = payments
    .filter((p) => p.daysOffset === 0)
    .reduce((sum, p) => sum + p.amount, 0);

  return (
    <AppShell variant="main">
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1 className="font-heading font-extrabold text-xl text-[#18201A]">
            Udhari (Credit)
          </h1>
          <p className="text-xs text-[#5A645B]">
            Customers with pending balance • Follow up on WhatsApp
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/payments/record')}
          className="min-h-[40px] px-3 rounded-xl bg-[#1B5E32] text-white text-xs font-bold flex items-center gap-1.5 shrink-0"
        >
          <HandCoins className="w-4 h-4" />
          Receive
        </button>
      </div>

      {/* Stat Cards */}
      <section className="grid grid-cols-2 gap-3">
        <div className="card-surface p-3.5 bg-gradient-to-br from-[#FFF8EB] to-white col-span-2 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E09A1A] text-white flex items-center justify-center shrink-0">
              <HandCoins className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-semibold text-[#5A645B] block">
                Total Udhari Receivable
              </span>
              <span className="font-heading font-extrabold text-2xl text-[#18201A] tabular-nums">
                {formatINR(totalUdhari)}
              </span>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-[#FFF1D6] text-[#B37400] text-xs font-bold">
            {customers.filter((c) => c.udhariBalance > 0).length} Parties
          </span>
        </div>

        <button
          type="button"
          onClick={() => setOnlyOverdue((v) => !v)}
          className={`card-surface p-3.5 text-left bg-gradient-to-br from-[#FDF1F1] to-white ${
            onlyOverdue ? 'ring-2 ring-[#C62828]' : ''
          }`}
        >
          <div className="flex items-center gap-2 mb-1">
            <AlertCircle className="w-4 h-4 text-[#C62828]" />
            <span className="text-xs font-semibold text-[#5A645B]">
              Overdue (&gt;10d)
            </span>
          </div>
          <div className="font-heading font-extrabold text-xl text-[#C62828] tabular-nums">
            {overdueCount} Accounts
          </div>
        </button>

        <div className="card-surface p-3.5 bg-gradient-to-br from-[#F2F9F3] to-white">
          <div className="flex items-center gap-2 mb-1">
            <Users className="w-4 h-4 text-[#1B5E32]" />
            <span className="text-xs font-semibold text-[#5A645B]">
              Collected Today
            </span>
          </div>
          <div className="font-heading font-extrabold text-xl text-[#1B5E32] tabular-nums">
            {formatINR(collectedToday)}
          </div>
        </div>
      </section>

      {/* Search */}
      <div className="relative">
        <Search className="w-4 h-4 text-[#5A645B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search farmer name, village, or mobile..."
          className="w-full min-h-[46px] pl-10 pr-4 rounded-xl bg-white border border-[#E6EAE5] text-sm text-[#18201A] placeholder:text-[#5A645B] focus:outline-none focus:border-[#1B5E32]"
        />
      </div>

      {/* Customer Cards */}
      <div className="space-y-2.5">
        {udhariCustomers.map((cust) => {
          const isOverdue = cust.overdueDays > 10;
          return (
            <div key={cust.id} className="card-surface p-4 space-y-3">
              <button
                type="button"
                onClick={() => navigate(`/udhari/${cust.id}`)}
                className="w-full flex items-center justify-between gap-3 text-left"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-[#EEF5EF] text-[#1B5E32] font-heading font-bold text-sm flex items-center justify-center shrink-0">
                    {cust.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="font-heading font-bold text-sm text-[#18201A] truncate">
                      {cust.name}
                    </div>
                    <div className="text-xs text-[#5A645B] truncate">
                      {cust.village} • {cust.mobile}
                    </div>
                    <div className="mt-1">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          isOverdue
                            ? 'bg-[#FDECEC] text-[#C62828]'
                            : 'bg-[#FFF1D6] text-[#B37400]'
                        }`}
                      >
                        {cust.overdueDays} days pending
                      </span>
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0 flex items-center gap-1.5">
                  <div>
                    <div className="font-heading font-extrabold text-base text-[#C62828] tabular-nums">
                      {formatINR(cust.udhariBalance)}
                    </div>
                    <div className="text-[11px] text-[#5A645B]">
                      {cust.totalBills} bills
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#5A645B]" />
                </div>
              </button>

              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#E6EAE5]">
                <a
                  href={`tel:${cust.mobile}`}
                  className="min-h-[40px] rounded-xl bg-[#F3F5F2] text-[#18201A] text-xs font-semibold flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-[#1B5E32]" />
                  Call
                </a>
                <button
                  type="button"
                  onClick={() => navigate(`/whatsapp?customerId=${cust.id}`)}
                  className="min-h-[40px] rounded-xl bg-[#25D366] text-white text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Remind
                </button>
                <button
                  type="button"
                  onClick={() =>
                    navigate(`/payments/record?customerId=${cust.id}`)
                  }
                  className="min-h-[40px] rounded-xl bg-[#EEF5EF] text-[#1B5E32] text-xs font-bold flex items-center justify-center gap-1"
                >
                  <HandCoins className="w-3.5 h-3.5" />
                  Pay
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </AppShell>
  );
}
