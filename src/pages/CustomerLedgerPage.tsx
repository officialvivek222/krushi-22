import { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  FileText,
  HandCoins,
  MapPin,
  MessageCircle,
  Phone,
  Scale,
  ShoppingCart,
  Wallet,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';
import { formatDateShort, formatINR } from '../utils/format';

export function CustomerLedgerPage() {
  const { customerId } = useParams<{ customerId: string }>();
  const navigate = useNavigate();
  const { customers } = useApp();

  const customer = customers.find((c) => c.id === customerId) ?? customers[0];

  // Compute running balance from latest down
  const ledgerWithBalance = useMemo(() => {
    let running = customer.udhariBalance;
    return customer.ledger.map((entry) => {
      const currentBal = running;
      // Moving backwards in time: undo this entry
      running = running - entry.debit + entry.credit;
      return { ...entry, balanceAfter: currentBal };
    });
  }, [customer]);

  return (
    <AppShell
      variant="sub"
      title="Customer Ledger"
      subtitle={customer.name}
      backTo="/udhari"
    >
      {/* Profile Header Card */}
      <section className="card-surface p-4 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-12 h-12 rounded-2xl bg-[#EEF5EF] text-[#1B5E32] font-heading font-extrabold text-base flex items-center justify-center shrink-0">
              {customer.initials}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="font-heading font-bold text-lg text-[#18201A] truncate">
                  {customer.name}
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-[#EEF5EF] text-[#1B5E32] text-[10px] font-bold">
                  {customer.customerType}
                </span>
              </div>
              <a
                href={`tel:${customer.mobile}`}
                className="text-xs text-[#1B5E32] font-semibold flex items-center gap-1 mt-0.5"
              >
                <Phone className="w-3 h-3" /> {customer.mobile}
              </a>
              <p className="text-xs text-[#5A645B] flex items-center gap-1 mt-0.5">
                <MapPin className="w-3 h-3 shrink-0" /> {customer.village}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#E6EAE5] text-xs">
          <div>
            <span className="text-[#5A645B] block">Customer Since</span>
            <span className="font-semibold text-[#18201A]">
              {formatDateShort(customer.customerSinceOffset)}
            </span>
          </div>
          <div className="text-right">
            <span className="text-[#5A645B] block">Credit Limit</span>
            <span className="font-heading font-bold text-[#18201A] tabular-nums">
              {formatINR(customer.creditLimit)}
            </span>
          </div>
        </div>
      </section>

      {/* 2x2 Stat Cards */}
      <section className="grid grid-cols-2 gap-3">
        <div className="card-surface p-3 bg-[#F2F9F3]">
          <div className="flex items-center gap-1.5 text-xs text-[#5A645B] font-semibold">
            <ShoppingCart className="w-3.5 h-3.5 text-[#1B5E32]" />
            Total Purchase
          </div>
          <div className="font-heading font-extrabold text-lg text-[#18201A] tabular-nums mt-1">
            {formatINR(customer.totalPurchase)}
          </div>
        </div>

        <div className="card-surface p-3 bg-[#F1F6FC]">
          <div className="flex items-center gap-1.5 text-xs text-[#5A645B] font-semibold">
            <Wallet className="w-3.5 h-3.5 text-[#1E4E8C]" />
            Total Paid
          </div>
          <div className="font-heading font-extrabold text-lg text-[#18201A] tabular-nums mt-1">
            {formatINR(customer.totalPaid)}
          </div>
        </div>

        <div className="card-surface p-3 bg-[#FFF8EB]">
          <div className="flex items-center gap-1.5 text-xs text-[#5A645B] font-semibold">
            <Scale className="w-3.5 h-3.5 text-[#E09A1A]" />
            Udhari Balance
          </div>
          <div className="font-heading font-extrabold text-lg text-[#C62828] tabular-nums mt-1">
            {formatINR(customer.udhariBalance)}
          </div>
        </div>

        <div className="card-surface p-3 bg-[#F9FAF8]">
          <div className="flex items-center gap-1.5 text-xs text-[#5A645B] font-semibold">
            <FileText className="w-3.5 h-3.5 text-[#1E4E8C]" />
            Total Bills
          </div>
          <div className="font-heading font-extrabold text-lg text-[#18201A] tabular-nums mt-1">
            {customer.totalBills}
          </div>
        </div>
      </section>

      {/* Primary Action Buttons */}
      <div className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => navigate(`/payments/record?customerId=${customer.id}`)}
          className="min-h-[48px] rounded-xl bg-[#1B5E32] hover:bg-[#144726] text-white font-heading font-bold text-xs flex items-center justify-center gap-2 shadow-sm"
        >
          <HandCoins className="w-4 h-4" />
          Record Payment
        </button>
        <button
          type="button"
          onClick={() => navigate(`/whatsapp?customerId=${customer.id}`)}
          className="min-h-[48px] rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-white font-heading font-bold text-xs flex items-center justify-center gap-2 shadow-sm"
        >
          <MessageCircle className="w-4 h-4" />
          Share on WhatsApp
        </button>
      </div>

      {/* Ledger Summary Card (from image 13) */}
      <section className="card-surface p-4 space-y-2.5">
        <h3 className="font-heading font-bold text-sm text-[#18201A]">
          Ledger Summary
        </h3>
        <div className="space-y-1.5 text-xs">
          <div className="flex justify-between text-[#5A645B]">
            <span>Opening Balance</span>
            <span className="font-semibold text-[#18201A] tabular-nums">₹0</span>
          </div>
          <div className="flex justify-between text-[#5A645B]">
            <span>Total Purchase</span>
            <span className="font-semibold text-[#18201A] tabular-nums">
              {formatINR(customer.totalPurchase)}
            </span>
          </div>
          <div className="flex justify-between text-[#5A645B]">
            <span>Total Payment</span>
            <span className="font-semibold text-[#1B5E32] tabular-nums">
              {formatINR(customer.totalPaid)}
            </span>
          </div>
        </div>
        <div className="bg-[#EEF5EF] rounded-xl px-3.5 py-2.5 flex items-center justify-between">
          <span className="font-heading font-bold text-xs text-[#1B5E32]">
            Closing Balance
          </span>
          <span className="font-heading font-extrabold text-base text-[#C62828] tabular-nums">
            {formatINR(customer.udhariBalance)}
          </span>
        </div>
      </section>

      {/* Ledger Transactions as Cards */}
      <section className="space-y-2.5">
        <h3 className="font-heading font-bold text-sm text-[#18201A]">
          Ledger Transactions ({ledgerWithBalance.length})
        </h3>

        {ledgerWithBalance.map((entry) => {
          const isPayment = entry.type === 'Payment';
          return (
            <div key={entry.id} className="card-surface p-3.5 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      isPayment
                        ? 'bg-[#E8EEF8] text-[#1E4E8C]'
                        : 'bg-[#EEF5EF] text-[#1B5E32]'
                    }`}
                  >
                    {entry.type}
                  </span>
                  <span className="font-heading font-bold text-xs text-[#18201A]">
                    {entry.refNo}
                  </span>
                </div>
                <span className="text-[11px] text-[#5A645B]">
                  {formatDateShort(entry.daysOffset)}
                </span>
              </div>

              <div className="text-xs text-[#18201A] font-medium">
                {entry.particulars}
              </div>

              <div className="flex items-center justify-between pt-1 border-t border-[#E6EAE5] text-xs">
                <div>
                  {isPayment ? (
                    <span className="font-heading font-bold text-[#1B5E32] tabular-nums">
                      Credit: +{formatINR(entry.credit)}
                    </span>
                  ) : (
                    <span className="font-heading font-bold text-[#18201A] tabular-nums">
                      Debit: {formatINR(entry.debit)}
                    </span>
                  )}
                </div>
                <span
                  className={`font-heading font-bold tabular-nums ${
                    entry.balanceAfter > 0 ? 'text-[#C62828]' : 'text-[#1B5E32]'
                  }`}
                >
                  Bal: {formatINR(entry.balanceAfter)}
                </span>
              </div>
            </div>
          );
        })}
      </section>
    </AppShell>
  );
}
