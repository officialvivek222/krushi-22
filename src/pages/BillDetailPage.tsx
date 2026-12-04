import { useNavigate, useParams } from 'react-router-dom';
import { BookOpen, MapPin, MessageCircle } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { LogoBadge } from '../components/LogoBadge';
import { PaymentModePill } from '../components/StatusPill';
import { useApp } from '../context/AppContext';
import { SHOP_INFO } from '../data/mock';
import { formatDateShort, formatINR } from '../utils/format';

export function BillDetailPage() {
  const { billId } = useParams<{ billId: string }>();
  const navigate = useNavigate();
  const { bills } = useApp();

  const bill = bills.find((b) => b.id === billId) ?? bills[0];

  return (
    <AppShell
      variant="sub"
      title={`Bill ${bill.billNo}`}
      subtitle={`${formatDateShort(bill.daysOffset)} • ${bill.time}`}
      backTo="/bills"
    >
      {/* Simple Non-GST Sales Bill Card */}
      <div className="card-surface p-4 space-y-4">
        {/* Shop Header */}
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#E6EAE5]">
          <div className="flex items-center gap-2.5 min-w-0">
            <LogoBadge size="md" />
            <div className="min-w-0">
              <h2 className="font-heading font-extrabold text-lg text-[#1B5E32] leading-tight">
                {SHOP_INFO.name}
              </h2>
              <p className="text-xs font-bold text-[#18201A]">
                {SHOP_INFO.subtitle}
              </p>
              <p className="text-[11px] text-[#5A645B] flex items-center gap-1 mt-0.5">
                <MapPin className="w-3 h-3 text-[#1B5E32] shrink-0" />
                <span className="truncate">{SHOP_INFO.location}</span>
              </p>
            </div>
          </div>

          <div className="text-right text-[10px] text-[#5A645B] shrink-0 leading-relaxed">
            <div>Seeds Lic: {SHOP_INFO.seedLicence}</div>
            <div>Fert. Lic: {SHOP_INFO.fertilizerLicence}</div>
          </div>
        </div>

        {/* SALES BILL Banner */}
        <div className="flex flex-col items-center gap-1">
          <div className="text-[11px] font-medium text-[#5A645B]">
            Seeds | Fertilizers | Pesticides
          </div>
          <div className="px-6 py-1 rounded-full bg-[#1B5E32] text-white font-heading font-bold text-xs tracking-wider uppercase">
            SALES BILL
          </div>
        </div>

        {/* Bill & Customer Meta */}
        <div className="grid grid-cols-2 gap-2.5 bg-[#F9FAF8] rounded-xl p-3 border border-[#E6EAE5] text-xs">
          <div>
            <span className="text-[#5A645B] block">Bill No.</span>
            <span className="font-heading font-bold text-[#18201A]">
              {bill.billNo}
            </span>
          </div>
          <div className="text-right">
            <span className="text-[#5A645B] block">Payment Mode</span>
            <div className="mt-0.5">
              <PaymentModePill mode={bill.paymentMode} />
            </div>
          </div>
          <div>
            <span className="text-[#5A645B] block">Customer</span>
            <span className="font-semibold text-[#18201A]">
              {bill.customerName}
            </span>
          </div>
          <div className="text-right">
            <span className="text-[#5A645B] block">Mobile</span>
            <span className="font-semibold text-[#18201A]">
              {bill.customerMobile || '—'}
            </span>
          </div>
        </div>

        {/* Line Items */}
        <div className="space-y-2">
          <div className="bg-[#1B5E32] text-white text-xs font-semibold px-3 py-2 rounded-lg flex items-center justify-between">
            <span>Item</span>
            <span>Amount</span>
          </div>
          <div className="divide-y divide-[#E6EAE5] border border-[#E6EAE5] rounded-xl">
            {bill.items.map((item, idx) => (
              <div
                key={item.id}
                className="p-3 flex items-start justify-between gap-3 text-xs"
              >
                <div className="min-w-0">
                  <div className="font-semibold text-[#18201A]">
                    {idx + 1}. {item.name} ({item.marathiName})
                  </div>
                  <div className="text-[#5A645B] mt-0.5">
                    {item.qty} {item.unit} × {formatINR(item.rate)} • Batch{' '}
                    {item.batchNo}
                  </div>
                </div>
                <div className="font-heading font-bold text-sm text-[#18201A] tabular-nums shrink-0">
                  {formatINR(item.amount)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Totals */}
        <div className="space-y-2 pt-1">
          <div className="bg-[#EEF5EF]/70 rounded-xl p-3 space-y-1 text-xs">
            <div className="flex justify-between text-[#5A645B]">
              <span>Sub Total</span>
              <span className="font-semibold text-[#18201A] tabular-nums">
                {formatINR(bill.subTotal)}
              </span>
            </div>
            <div className="flex justify-between text-[#5A645B]">
              <span>Discount</span>
              <span className="font-semibold text-[#18201A] tabular-nums">
                -{formatINR(bill.discount)}
              </span>
            </div>
            <div className="flex justify-between text-[#5A645B]">
              <span>Concession / Round Off</span>
              <span className="font-semibold text-[#18201A] tabular-nums">
                {formatINR(bill.concession + bill.roundOff)}
              </span>
            </div>
          </div>

          <div className="bg-[#1B5E32] text-white rounded-xl px-4 py-3 flex items-center justify-between">
            <span className="font-heading font-bold text-sm">Total Amount</span>
            <span className="font-heading font-extrabold text-xl tabular-nums">
              {formatINR(bill.totalAmount)}
            </span>
          </div>

          {bill.udhariBalance > 0 && (
            <div className="bg-[#FDECEC] text-[#C62828] rounded-xl px-4 py-2.5 flex items-center justify-between text-xs font-bold">
              <span>Udhari Balance</span>
              <span className="font-heading text-sm tabular-nums">
                {formatINR(bill.udhariBalance)}
              </span>
            </div>
          )}
        </div>

        {/* Bill Footer */}
        <div className="pt-2 border-t border-[#E6EAE5] text-center space-y-1">
          <p className="text-xs italic font-semibold text-[#1B5E32]">
            Thank you for shopping with us!
          </p>
          <p className="text-[11px] text-[#5A645B]">
            {SHOP_INFO.name} | {SHOP_INFO.location} • Powered by{' '}
            {SHOP_INFO.poweredBy}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="space-y-2.5">
        <button
          type="button"
          onClick={() => navigate(`/whatsapp?billId=${bill.id}`)}
          className="w-full min-h-[48px] rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-white font-heading font-bold text-sm flex items-center justify-center gap-2 shadow-sm"
        >
          <MessageCircle className="w-5 h-5" />
          Share Bill on WhatsApp
        </button>

        {bill.customerId && (
          <button
            type="button"
            onClick={() => navigate(`/udhari/${bill.customerId}`)}
            className="w-full min-h-[48px] rounded-xl bg-white border border-[#E6EAE5] text-[#18201A] font-semibold text-sm flex items-center justify-center gap-2"
          >
            <BookOpen className="w-4 h-4 text-[#1B5E32]" />
            View Customer Ledger
          </button>
        )}
      </div>
    </AppShell>
  );
}
