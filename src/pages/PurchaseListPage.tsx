import { CheckCircle2, Circle, ClipboardList, MessageCircle, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';

export function PurchaseListPage() {
  const navigate = useNavigate();
  const { purchaseList, togglePurchaseOrdered, removeFromPurchaseList, showToast } =
    useApp();

  const sharePurchaseList = () => {
    if (purchaseList.length === 0) return;
    const lines = purchaseList.map(
      (p, i) =>
        `${i + 1}. ${p.name} (${p.company}) - Qty: ${p.suggestedQty} ${p.unit}`
    );
    const text = `Nisarg Agro - Purchase Order List\n\n${lines.join('\n')}`;
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast('Opening WhatsApp with Purchase List');
  };

  return (
    <AppShell
      variant="sub"
      title="Purchase List"
      subtitle={`${purchaseList.length} item${purchaseList.length === 1 ? '' : 's'} to reorder`}
      backTo="/stock"
    >
      <div className="card-surface p-3.5 bg-[#EEF5EF]/70 border-[#CFE3D3] text-xs text-[#1B5E32] font-medium">
        Note: Actual purchase entry happens on the Shop PC. Use this mobile list to
        note low-stock items and share orders with suppliers.
      </div>

      {purchaseList.length === 0 ? (
        <div className="card-surface p-8 text-center space-y-2">
          <ClipboardList className="w-9 h-9 text-[#5A645B] mx-auto" />
          <p className="font-heading font-bold text-base text-[#18201A]">
            Purchase List is Empty
          </p>
          <p className="text-xs text-[#5A645B]">
            Tap &ldquo;Add to Purchase List&rdquo; on any low-stock item in Stock or
            Alerts.
          </p>
          <button
            type="button"
            onClick={() => navigate('/stock')}
            className="mt-2 min-h-[44px] px-5 rounded-xl bg-[#1B5E32] text-white text-xs font-bold"
          >
            Browse Stock
          </button>
        </div>
      ) : (
        <div className="space-y-2.5">
          {purchaseList.map((item) => (
            <div
              key={item.itemId}
              className="card-surface p-4 flex items-center justify-between gap-3"
            >
              <button
                type="button"
                onClick={() => togglePurchaseOrdered(item.itemId)}
                className="flex items-start gap-3 text-left min-w-0 flex-1"
              >
                {item.ordered ? (
                  <CheckCircle2 className="w-5 h-5 text-[#1B5E32] shrink-0 mt-0.5" />
                ) : (
                  <Circle className="w-5 h-5 text-[#5A645B] shrink-0 mt-0.5" />
                )}
                <div className="min-w-0">
                  <div
                    className={`font-heading font-bold text-sm ${
                      item.ordered
                        ? 'line-through text-[#5A645B]'
                        : 'text-[#18201A]'
                    }`}
                  >
                    {item.name}
                  </div>
                  <div className="text-xs text-[#5A645B]">
                    {item.company} • In Stock: {item.currentStock} {item.unit}
                  </div>
                  <div className="text-xs font-semibold text-[#1B5E32] mt-1">
                    Suggested Order: {item.suggestedQty} {item.unit}
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => removeFromPurchaseList(item.itemId)}
                aria-label="Remove item"
                className="w-10 h-10 rounded-xl hover:bg-[#FDECEC] text-[#C62828] flex items-center justify-center shrink-0"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      {purchaseList.length > 0 && (
        <button
          type="button"
          onClick={sharePurchaseList}
          className="w-full min-h-[48px] rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-white font-heading font-bold text-sm flex items-center justify-center gap-2 shadow-sm"
        >
          <MessageCircle className="w-5 h-5" />
          Share Order List on WhatsApp
        </button>
      )}
    </AppShell>
  );
}
