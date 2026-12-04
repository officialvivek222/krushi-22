import { useNavigate } from 'react-router-dom';
import { AlertTriangle, ClipboardList, MessageCircle, Package } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';

export function AlertsPage() {
  const navigate = useNavigate();
  const { alerts, stock, addToPurchaseList } = useApp();

  const handleAction = (alertId: string) => {
    const alert = alerts.find((a) => a.id === alertId);
    if (!alert) return;

    if (alert.category === 'udhari_overdue' && alert.customerId) {
      navigate(`/whatsapp?customerId=${alert.customerId}`);
      return;
    }

    if (alert.category === 'expiry') {
      navigate('/stock');
      return;
    }

    if (alert.stockItemId) {
      const item = stock.find((s) => s.id === alert.stockItemId);
      if (item) {
        addToPurchaseList(item);
        navigate('/purchase-list');
      }
    }
  };

  return (
    <AppShell
      variant="sub"
      title="Shop Alerts"
      subtitle={`${alerts.length} active notifications`}
      backTo="/home"
    >
      <div className="space-y-3">
        {alerts.map((alert) => {
          const isRed = alert.severity === 'red';
          return (
            <div
              key={alert.id}
              className={`card-surface p-4 space-y-3 border-l-4 ${
                isRed ? 'border-l-[#C62828]' : 'border-l-[#E09A1A]'
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    isRed
                      ? 'bg-[#FDECEC] text-[#C62828]'
                      : 'bg-[#FFF1D6] text-[#E09A1A]'
                  }`}
                >
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-heading font-bold text-sm text-[#18201A]">
                    {alert.title}
                  </h3>
                  <p className="text-xs text-[#5A645B] mt-0.5">
                    {alert.subtitle}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleAction(alert.id)}
                className={`w-full min-h-[42px] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 ${
                  alert.category === 'udhari_overdue'
                    ? 'bg-[#25D366] text-white'
                    : alert.category === 'expiry'
                      ? 'bg-[#EEF5EF] text-[#1B5E32]'
                      : 'bg-[#1B5E32] text-white'
                }`}
              >
                {alert.category === 'udhari_overdue' ? (
                  <MessageCircle className="w-4 h-4" />
                ) : alert.category === 'expiry' ? (
                  <Package className="w-4 h-4" />
                ) : (
                  <ClipboardList className="w-4 h-4" />
                )}
                {alert.actionLabel}
              </button>
            </div>
          );
        })}
      </div>
    </AppShell>
  );
}
