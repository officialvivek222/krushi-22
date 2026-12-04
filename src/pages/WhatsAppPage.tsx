import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ChevronDown,
  FileText,
  Image as ImageIcon,
  MessageCircle,
  User,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';
import { SHOP_INFO } from '../data/mock';
import { formatDateShort, formatINR } from '../utils/format';

type TemplateKey = 'mr_udhari' | 'en_udhari' | 'mr_bill';

export function WhatsAppPage() {
  const [searchParams] = useSearchParams();
  const { customers, bills, whatsappPrefs, setWhatsappPrefs, showToast } = useApp();

  const billParam = searchParams.get('billId');
  const custParam = searchParams.get('customerId');

  const linkedBill = useMemo(
    () => (billParam ? bills.find((b) => b.id === billParam) : undefined),
    [bills, billParam]
  );

  const initialCustId =
    custParam ||
    linkedBill?.customerId ||
    customers.find((c) => c.udhariBalance > 0)?.id ||
    customers[0].id;

  const [customerId, setCustomerId] = useState(initialCustId);
  const [template, setTemplate] = useState<TemplateKey>(
    linkedBill ? 'mr_bill' : 'mr_udhari'
  );
  const [message, setMessage] = useState('');

  const customer = useMemo(
    () => customers.find((c) => c.id === customerId) ?? customers[0],
    [customers, customerId]
  );

  useEffect(() => {
    if (template === 'mr_udhari') {
      setMessage(
        `नमस्कार श्री. ${customer.name},\n\n` +
          `आपली निसर्ग अ‍ॅग्रो (भडगाव) कडील उधारी शिल्लक ${formatINR(customer.udhariBalance)} आहे.\n` +
          `कृपया सोयीनुसार जमा करावी ही विनंती.\n\n` +
          `धन्यवाद,\n${SHOP_INFO.name}\n${SHOP_INFO.subtitle}`
      );
    } else if (template === 'en_udhari') {
      setMessage(
        `Namaskar ${customer.name},\n\n` +
          `Friendly reminder from ${SHOP_INFO.name} (${SHOP_INFO.location}). ` +
          `Your pending Udhari balance is ${formatINR(customer.udhariBalance)}.\n` +
          `Kindly clear at your convenience.\n\n` +
          `Thank you,\n${SHOP_INFO.name}`
      );
    } else {
      const billNo = linkedBill?.billNo ?? 'BILL-04691';
      const billAmt = linkedBill?.totalAmount ?? 11515;
      setMessage(
        `नमस्कार श्री. ${customer.name},\n\n` +
          `आपल्या खरेदीचे बिल (Bill No: ${billNo}) सोबत पाठवत आहोत.\n` +
          `एकूण रक्कम: ${formatINR(billAmt)}\n` +
          `उधारी शिल्लक: ${formatINR(customer.udhariBalance)}\n\n` +
          `धन्यवाद,\n${SHOP_INFO.name}\n${SHOP_INFO.subtitle}`
      );
    }
  }, [customer, template, linkedBill]);

  const handleSend = () => {
    const cleanPhone = customer.mobile.replace(/\D/g, '');
    const waPhone = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
    const url = `https://wa.me/${waPhone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast(`Opening WhatsApp for ${customer.name}`);
  };

  return (
    <AppShell
      variant="sub"
      title="Share on WhatsApp"
      subtitle="Send bill or Udhari reminder"
    >
      {/* Select Customer */}
      <section className="card-surface p-4 space-y-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#25D366]/15 text-[#1B5E32] flex items-center justify-center">
            <MessageCircle className="w-4 h-4" />
          </div>
          <h2 className="font-heading font-bold text-sm text-[#18201A]">
            Send via WhatsApp
          </h2>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-[#5A645B] block">
            Select Customer *
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-[#5A645B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              value={customerId}
              onChange={(e) => setCustomerId(e.target.value)}
              className="w-full min-h-[46px] pl-10 pr-10 rounded-xl border border-[#E6EAE5] bg-[#F9FAF8] text-sm font-semibold text-[#18201A] appearance-none focus:outline-none focus:border-[#1B5E32]"
            >
              {customers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.mobile})
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-[#5A645B] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Template Selector */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-[#5A645B] block">
            Message Template
          </label>
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-0.5">
            {(
              [
                { key: 'mr_udhari', label: 'Marathi Udhari' },
                { key: 'en_udhari', label: 'English Udhari' },
                { key: 'mr_bill', label: 'Marathi Bill' },
              ] as { key: TemplateKey; label: string }[]
            ).map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setTemplate(t.key)}
                className={`min-h-[38px] px-3.5 rounded-full text-xs font-semibold whitespace-nowrap ${
                  template === t.key
                    ? 'bg-[#1B5E32] text-white'
                    : 'bg-[#F3F5F2] text-[#5A645B]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Editable Message */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <label className="font-semibold text-[#5A645B]">
              Message (Editable)
            </label>
            <span className="text-[#5A645B] tabular-nums">
              {message.length} / 500
            </span>
          </div>
          <textarea
            rows={6}
            maxLength={500}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full p-3 rounded-xl border border-[#1B5E32]/40 bg-[#F4FAF5] text-xs text-[#18201A] leading-relaxed focus:outline-none focus:border-[#1B5E32]"
          />
        </div>
      </section>

      {/* Share Options (saved to localStorage) */}
      <section className="card-surface p-4 space-y-2.5">
        <h3 className="font-heading font-bold text-sm text-[#18201A]">
          Share Options
        </h3>

        <label className="flex items-center justify-between p-3 rounded-xl border border-[#E6EAE5] bg-[#F9FAF8] cursor-pointer min-h-[52px]">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={whatsappPrefs.sendPdf}
              onChange={(e) =>
                setWhatsappPrefs({
                  ...whatsappPrefs,
                  sendPdf: e.target.checked,
                })
              }
              className="w-4 h-4 accent-[#1B5E32]"
            />
            <FileText className="w-5 h-5 text-[#C62828]" />
            <div>
              <div className="text-xs font-bold text-[#18201A]">
                Send Bill PDF
              </div>
              <div className="text-[11px] text-[#5A645B]">
                Sales Bill ({linkedBill?.billNo ?? 'BILL-04691'}.pdf)
              </div>
            </div>
          </div>
          <span className="text-[11px] font-medium text-[#5A645B]">132 KB</span>
        </label>

        <label className="flex items-center justify-between p-3 rounded-xl border border-[#E6EAE5] bg-[#F9FAF8] cursor-pointer min-h-[52px]">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={whatsappPrefs.sendImage}
              onChange={(e) =>
                setWhatsappPrefs({
                  ...whatsappPrefs,
                  sendImage: e.target.checked,
                })
              }
              className="w-4 h-4 accent-[#1B5E32]"
            />
            <ImageIcon className="w-5 h-5 text-[#1B5E32]" />
            <div>
              <div className="text-xs font-bold text-[#18201A]">
                Send Bill Image
              </div>
              <div className="text-[11px] text-[#5A645B]">(JPG/PNG)</div>
            </div>
          </div>
        </label>
      </section>

      {/* Compact Non-GST Sales Bill Summary Preview */}
      <section className="card-surface p-3.5 space-y-2 bg-white">
        <div className="flex items-center justify-between text-xs">
          <span className="font-heading font-bold text-[#1B5E32]">
            SALES BILL PREVIEW
          </span>
          <span className="text-[#5A645B]">{formatDateShort(0)}</span>
        </div>
        <div className="flex items-center justify-between text-xs pt-1 border-t border-[#E6EAE5]">
          <span className="text-[#5A645B]">Customer</span>
          <span className="font-semibold text-[#18201A]">{customer.name}</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-[#5A645B]">Pending Udhari</span>
          <span className="font-heading font-bold text-[#C62828] tabular-nums">
            {formatINR(customer.udhariBalance)}
          </span>
        </div>
      </section>

      <button
        type="button"
        onClick={handleSend}
        className="w-full min-h-[50px] rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-white font-heading font-bold text-sm flex items-center justify-center gap-2 shadow-sm"
      >
        <MessageCircle className="w-5 h-5" />
        Send on WhatsApp
      </button>
    </AppShell>
  );
}
