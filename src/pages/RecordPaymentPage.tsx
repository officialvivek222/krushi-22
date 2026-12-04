import React, { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  ChevronDown,
  MapPin,
  Phone,
  Save,
  Scale,
  Wallet,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';
import { PaymentReceiveMode } from '../types';
import { formatDateShort, formatINR } from '../utils/format';

export function RecordPaymentPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { customers, payments, recordPayment, showToast } = useApp();

  const initialCustId =
    searchParams.get('customerId') ||
    customers.find((c) => c.udhariBalance > 0)?.id ||
    customers[0].id;

  const [customerId, setCustomerId] = useState(initialCustId);
  const [mode, setMode] = useState<PaymentReceiveMode>('Cash');
  const [amountStr, setAmountStr] = useState('5000');
  const [remarks, setRemarks] = useState('Part payment received.');

  const selectedCustomer = useMemo(
    () => customers.find((c) => c.id === customerId) ?? customers[0],
    [customers, customerId]
  );

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(amountStr);
    if (!Number.isFinite(amt) || amt <= 0) {
      showToast('Enter a valid amount');
      return;
    }
    const saved = recordPayment({
      customerId: selectedCustomer.id,
      amount: amt,
      mode,
      remarks,
    });
    if (saved) {
      navigate(`/udhari/${selectedCustomer.id}`);
    }
  };

  return (
    <AppShell
      variant="sub"
      title="Record Payment"
      subtitle="Receive Udhari payment from customer"
      backTo="/udhari"
    >
      {/* Customer Udhari Summary Card (from image 12) */}
      <section className="card-surface p-4 space-y-3">
        <div className="flex items-center gap-2">
          <Scale className="w-4 h-4 text-[#1B5E32]" />
          <h2 className="font-heading font-bold text-sm text-[#18201A]">
            Customer Udhari Summary
          </h2>
        </div>

        <div className="space-y-1.5 text-xs">
          <div className="flex justify-between text-[#5A645B]">
            <span>Total Purchase</span>
            <span className="font-semibold text-[#18201A] tabular-nums">
              {formatINR(selectedCustomer.totalPurchase)}
            </span>
          </div>
          <div className="flex justify-between text-[#5A645B]">
            <span>Total Received</span>
            <span className="font-semibold text-[#1B5E32] tabular-nums">
              {formatINR(selectedCustomer.totalPaid)}
            </span>
          </div>
        </div>

        <div className="bg-[#EEF5EF] rounded-xl px-3.5 py-2.5 flex items-center justify-between">
          <span className="font-heading font-bold text-xs text-[#1B5E32]">
            Pending Udhari
          </span>
          <span className="font-heading font-extrabold text-lg text-[#1B5E32] tabular-nums">
            {formatINR(selectedCustomer.udhariBalance)}
          </span>
        </div>

        <div className="pt-1 border-t border-[#E6EAE5] flex items-center justify-between text-xs">
          <div>
            <div className="font-bold text-[#18201A]">{selectedCustomer.name}</div>
            <div className="text-[#5A645B] flex items-center gap-1">
              <Phone className="w-3 h-3" /> {selectedCustomer.mobile}
            </div>
            <div className="text-[#5A645B] flex items-center gap-1">
              <MapPin className="w-3 h-3" /> {selectedCustomer.village}
            </div>
          </div>
          <button
            type="button"
            onClick={() => navigate(`/udhari/${selectedCustomer.id}`)}
            className="px-3 py-2 rounded-xl border border-[#E6EAE5] bg-[#F9FAF8] font-semibold text-[#18201A]"
          >
            View Ledger
          </button>
        </div>
      </section>

      {/* Record Payment Form (from image 12) */}
      <form onSubmit={handleSave} className="card-surface p-4 space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-[#E6EAE5]">
          <Wallet className="w-4 h-4 text-[#1B5E32]" />
          <h2 className="font-heading font-bold text-sm text-[#18201A]">
            Record Payment from Customer
          </h2>
        </div>

        {/* Select Customer */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-[#5A645B] block">
            Select Customer *
          </label>
          <div className="relative">
            <select
              value={customerId}
              onChange={(e) => setCustomerId(e.target.value)}
              className="w-full min-h-[46px] pl-3.5 pr-10 rounded-xl border border-[#E6EAE5] bg-[#F9FAF8] text-sm font-semibold text-[#18201A] appearance-none focus:outline-none focus:border-[#1B5E32]"
            >
              {customers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({formatINR(c.udhariBalance)} due)
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-[#5A645B] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Payment Date */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-[#5A645B] block">
            Payment Date *
          </label>
          <div className="min-h-[46px] px-3.5 rounded-xl border border-[#E6EAE5] bg-[#F9FAF8] flex items-center gap-2 text-sm font-semibold text-[#18201A]">
            <Calendar className="w-4 h-4 text-[#1B5E32]" />
            <span>{formatDateShort(0)}</span>
          </div>
        </div>

        {/* Payment Mode */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-[#5A645B] block">
            Payment Mode *
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(['Cash', 'UPI', 'Bank'] as PaymentReceiveMode[]).map((m) => {
              const active = mode === m;
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={`min-h-[44px] rounded-xl text-xs font-bold border flex items-center justify-center gap-1.5 ${
                    active
                      ? 'bg-[#EEF5EF] border-[#1B5E32] text-[#1B5E32]'
                      : 'bg-white border-[#E6EAE5] text-[#5A645B]'
                  }`}
                >
                  {active && <CheckCircle2 className="w-3.5 h-3.5" />}
                  {m}
                </button>
              );
            })}
          </div>
        </div>

        {/* Amount */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-[#5A645B] block">
            Amount (₹) *
          </label>
          <input
            type="number"
            inputMode="numeric"
            min={1}
            value={amountStr}
            onChange={(e) => setAmountStr(e.target.value)}
            className="w-full min-h-[48px] px-3.5 rounded-xl border border-[#E6EAE5] bg-[#F9FAF8] font-heading font-extrabold text-lg text-[#18201A] focus:outline-none focus:border-[#1B5E32]"
          />
          {selectedCustomer.udhariBalance > 0 && (
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() =>
                  setAmountStr(String(selectedCustomer.udhariBalance))
                }
                className="px-2.5 py-1 rounded-lg bg-[#EEF5EF] text-[#1B5E32] text-[11px] font-bold"
              >
                Full: {formatINR(selectedCustomer.udhariBalance)}
              </button>
              <button
                type="button"
                onClick={() =>
                  setAmountStr(
                    String(Math.round(selectedCustomer.udhariBalance / 2))
                  )
                }
                className="px-2.5 py-1 rounded-lg bg-[#F3F5F2] text-[#18201A] text-[11px] font-semibold"
              >
                Half: {formatINR(Math.round(selectedCustomer.udhariBalance / 2))}
              </button>
            </div>
          )}
        </div>

        {/* Remarks */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-[#5A645B] block">
            Remarks (Optional)
          </label>
          <textarea
            rows={2}
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
            className="w-full p-3 rounded-xl border border-[#E6EAE5] bg-[#F9FAF8] text-xs text-[#18201A] focus:outline-none focus:border-[#1B5E32]"
          />
        </div>

        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => {
              setAmountStr('');
              setRemarks('');
            }}
            className="min-h-[48px] rounded-xl bg-white border border-[#E6EAE5] text-[#18201A] font-semibold text-sm"
          >
            Clear
          </button>
          <button
            type="submit"
            className="min-h-[48px] rounded-xl bg-[#1B5E32] hover:bg-[#144726] text-white font-heading font-bold text-sm flex items-center justify-center gap-2 shadow-sm"
          >
            <Save className="w-4 h-4" />
            Save Payment
          </button>
        </div>
      </form>

      {/* Recent Payments */}
      <section className="card-surface p-4 space-y-2.5">
        <h3 className="font-heading font-bold text-sm text-[#18201A]">
          Recent Payments
        </h3>
        <div className="divide-y divide-[#E6EAE5]">
          {payments.slice(0, 5).map((p) => (
            <div
              key={p.id}
              className="py-2.5 flex items-center justify-between gap-2 text-xs"
            >
              <div className="min-w-0">
                <div className="font-bold text-[#18201A] truncate">
                  {p.customerName}
                </div>
                <div className="text-[#5A645B]">
                  {formatDateShort(p.daysOffset)} • {p.mode} • {p.refNo}
                </div>
              </div>
              <span className="font-heading font-extrabold text-sm text-[#1B5E32] tabular-nums shrink-0">
                +{formatINR(p.amount)}
              </span>
            </div>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
