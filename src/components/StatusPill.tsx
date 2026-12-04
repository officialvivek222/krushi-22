import { PaymentMode, StockStatus } from '../types';

export function PaymentModePill({ mode }: { mode: PaymentMode }) {
  const styles: Record<PaymentMode, string> = {
    Cash: 'bg-[#EEF5EF] text-[#1B5E32] border-[#CFE3D3]',
    UPI: 'bg-[#E8EEF8] text-[#1E4E8C] border-[#C9D8F0]',
    Udhari: 'bg-[#FFF1D6] text-[#B37400] border-[#F5DAA0]',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${styles[mode]}`}
    >
      {mode}
    </span>
  );
}

export function StockStatusPill({ status }: { status: StockStatus }) {
  const styles: Record<StockStatus, { wrap: string; dot: string }> = {
    'In Stock': {
      wrap: 'bg-[#EEF5EF] text-[#1B5E32]',
      dot: 'bg-[#1B5E32]',
    },
    'Low Stock': {
      wrap: 'bg-[#FFF1D6] text-[#B37400]',
      dot: 'bg-[#E09A1A]',
    },
    'Out of Stock': {
      wrap: 'bg-[#FDECEC] text-[#C62828]',
      dot: 'bg-[#C62828]',
    },
  };

  const s = styles[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${s.wrap}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
      {status}
    </span>
  );
}
