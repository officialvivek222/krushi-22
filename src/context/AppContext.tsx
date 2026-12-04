import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  INITIAL_ALERTS,
  INITIAL_BILLS,
  INITIAL_CUSTOMERS,
  INITIAL_PAYMENTS,
  INITIAL_STOCK,
} from '../data/mock';
import {
  AlertItem,
  AppLanguage,
  Bill,
  Customer,
  PaymentReceiveMode,
  PurchaseListItem,
  RecordedPayment,
  StockItem,
  WhatsAppPrefs,
} from '../types';

const STORAGE_KEY = 'nisarg_agro_mobile_demo_v1';

interface PersistedState {
  isLoggedIn: boolean;
  customers: Customer[];
  payments: RecordedPayment[];
  purchaseList: PurchaseListItem[];
  lastSyncIso: string;
  language: AppLanguage;
  whatsappPrefs: WhatsAppPrefs;
}

function getDefaultSyncIso(): string {
  const d = new Date();
  d.setHours(9, 2, 0, 0);
  if (d.getTime() > Date.now()) {
    return new Date().toISOString();
  }
  return d.toISOString();
}

const DEFAULT_STATE: PersistedState = {
  isLoggedIn: false,
  customers: INITIAL_CUSTOMERS,
  payments: INITIAL_PAYMENTS,
  purchaseList: [
    {
      itemId: 'stk-8',
      name: 'Antracol',
      marathiName: 'अँट्राकॉल',
      company: 'Bayer',
      currentStock: 0,
      minStock: 5,
      unit: 'Packets',
      suggestedQty: 10,
      addedAt: new Date().toISOString(),
      ordered: false,
    },
  ],
  lastSyncIso: getDefaultSyncIso(),
  language: 'en',
  whatsappPrefs: {
    sendPdf: true,
    sendImage: false,
  },
};

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      isLoggedIn: parsed.isLoggedIn ?? DEFAULT_STATE.isLoggedIn,
      customers: parsed.customers?.length ? parsed.customers : DEFAULT_STATE.customers,
      payments: parsed.payments ?? DEFAULT_STATE.payments,
      purchaseList: parsed.purchaseList ?? DEFAULT_STATE.purchaseList,
      lastSyncIso: parsed.lastSyncIso ?? DEFAULT_STATE.lastSyncIso,
      language: parsed.language ?? DEFAULT_STATE.language,
      whatsappPrefs: parsed.whatsappPrefs ?? DEFAULT_STATE.whatsappPrefs,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

interface AppContextValue extends PersistedState {
  bills: Bill[];
  stock: StockItem[];
  alerts: AlertItem[];
  toastMessage: string | null;
  showToast: (msg: string) => void;
  login: () => void;
  logout: () => void;
  recordPayment: (params: {
    customerId: string;
    amount: number;
    mode: PaymentReceiveMode;
    remarks: string;
  }) => RecordedPayment | null;
  addToPurchaseList: (item: StockItem, suggestedQty?: number) => void;
  togglePurchaseOrdered: (itemId: string) => void;
  removeFromPurchaseList: (itemId: string) => void;
  syncNow: () => void;
  setLanguage: (lang: AppLanguage) => void;
  setWhatsappPrefs: (prefs: WhatsAppPrefs) => void;
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(() => loadState());
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const login = () => {
    setState((prev) => ({ ...prev, isLoggedIn: true }));
  };

  const logout = () => {
    setState((prev) => ({ ...prev, isLoggedIn: false }));
  };

  const recordPayment = ({
    customerId,
    amount,
    mode,
    remarks,
  }: {
    customerId: string;
    amount: number;
    mode: PaymentReceiveMode;
    remarks: string;
  }): RecordedPayment | null => {
    const target = state.customers.find((c) => c.id === customerId);
    if (!target || amount <= 0) return null;

    const refNum = 232 + state.payments.length;
    const refNo = `PAY-00${refNum}`;
    const newPayment: RecordedPayment = {
      id: `pay-${Date.now()}`,
      customerId,
      customerName: target.name,
      dateIso: new Date().toISOString(),
      daysOffset: 0,
      mode,
      amount,
      remarks: remarks.trim() || `${mode} payment received.`,
      refNo,
    };

    setState((prev) => {
      const updatedCustomers = prev.customers.map((c) => {
        if (c.id !== customerId) return c;
        const nextPaid = c.totalPaid + amount;
        const nextUdhari = Math.max(0, c.udhariBalance - amount);
        return {
          ...c,
          totalPaid: nextPaid,
          udhariBalance: nextUdhari,
          overdueDays: nextUdhari === 0 ? 0 : c.overdueDays,
          ledger: [
            {
              id: `led-${Date.now()}`,
              daysOffset: 0,
              type: 'Payment' as const,
              refNo,
              particulars: `${mode} Received${remarks.trim() ? ` — ${remarks.trim()}` : ''}`,
              debit: 0,
              credit: amount,
              mode,
            },
            ...c.ledger,
          ],
        };
      });

      return {
        ...prev,
        customers: updatedCustomers,
        payments: [newPayment, ...prev.payments],
      };
    });

    showToast(`Payment ${refNo} saved`);
    return newPayment;
  };

  const addToPurchaseList = (item: StockItem, suggestedQty?: number) => {
    const qty = suggestedQty ?? Math.max(item.minStock * 2 - item.currentStock, 5);
    setState((prev) => {
      const exists = prev.purchaseList.some((p) => p.itemId === item.id);
      if (exists) {
        return prev;
      }
      const entry: PurchaseListItem = {
        itemId: item.id,
        name: item.name,
        marathiName: item.marathiName,
        company: item.company,
        currentStock: item.currentStock,
        minStock: item.minStock,
        unit: item.unit,
        suggestedQty: qty,
        addedAt: new Date().toISOString(),
        ordered: false,
      };
      return {
        ...prev,
        purchaseList: [entry, ...prev.purchaseList],
      };
    });
    showToast(`${item.name} added to Purchase List`);
  };

  const togglePurchaseOrdered = (itemId: string) => {
    setState((prev) => ({
      ...prev,
      purchaseList: prev.purchaseList.map((p) =>
        p.itemId === itemId ? { ...p, ordered: !p.ordered } : p
      ),
    }));
  };

  const removeFromPurchaseList = (itemId: string) => {
    setState((prev) => ({
      ...prev,
      purchaseList: prev.purchaseList.filter((p) => p.itemId !== itemId),
    }));
    showToast('Removed from Purchase List');
  };

  const syncNow = () => {
    setState((prev) => ({ ...prev, lastSyncIso: new Date().toISOString() }));
    showToast('Synced with Shop PC');
  };

  const setLanguage = (language: AppLanguage) => {
    setState((prev) => ({ ...prev, language }));
  };

  const setWhatsappPrefs = (whatsappPrefs: WhatsAppPrefs) => {
    setState((prev) => ({ ...prev, whatsappPrefs }));
  };

  const resetDemoData = () => {
    const fresh: PersistedState = {
      ...DEFAULT_STATE,
      isLoggedIn: true,
      lastSyncIso: new Date().toISOString(),
    };
    setState(fresh);
    showToast('Demo data reset');
  };

  const alerts = useMemo(() => {
    const overdueCount = state.customers.filter((c) => c.udhariBalance > 0 && c.overdueDays > 10).length;
    return INITIAL_ALERTS.filter((a) => {
      if (a.category === 'udhari_overdue' && overdueCount === 0) return false;
      return true;
    });
  }, [state.customers]);

  const value: AppContextValue = {
    ...state,
    bills: INITIAL_BILLS,
    stock: INITIAL_STOCK,
    alerts,
    toastMessage,
    showToast,
    login,
    logout,
    recordPayment,
    addToPurchaseList,
    togglePurchaseOrdered,
    removeFromPurchaseList,
    syncNow,
    setLanguage,
    setWhatsappPrefs,
    resetDemoData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
