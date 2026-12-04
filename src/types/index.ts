export type PaymentMode = 'Cash' | 'UPI' | 'Udhari';

export type PaymentReceiveMode = 'Cash' | 'UPI' | 'Bank';

export type StockStatus = 'In Stock' | 'Low Stock' | 'Out of Stock';

export type StockCategory = 'Seeds' | 'Fertilizers' | 'Pesticides' | 'Micronutrients';

export type AppLanguage = 'en' | 'mr';

export interface BillItem {
  id: string;
  name: string;
  marathiName: string;
  batchNo: string;
  qty: number;
  unit: string;
  rate: number;
  amount: number;
}

export interface Bill {
  id: string;
  billNo: string;
  daysOffset: number;
  time: string;
  customerId: string | null;
  customerName: string;
  customerMobile: string;
  paymentMode: PaymentMode;
  items: BillItem[];
  subTotal: number;
  discount: number;
  concession: number;
  roundOff: number;
  totalAmount: number;
  paidAmount: number;
  udhariBalance: number;
  remarks?: string;
}

export interface StockMovement {
  id: string;
  daysOffset: number;
  type: 'Sale' | 'Purchase' | 'Stock Adj.';
  qtyChange: number;
  balanceAfter: number;
}

export interface StockItem {
  id: string;
  name: string;
  marathiName: string;
  company: string;
  category: StockCategory;
  unit: string;
  batchNo: string;
  expiryLabel: string;
  expiringSoonDays?: number;
  currentStock: number;
  minStock: number;
  purchasePrice: number;
  sellingPrice: number;
  status: StockStatus;
  movements: StockMovement[];
}

export interface LedgerEntry {
  id: string;
  daysOffset: number;
  type: 'Purchase' | 'Payment';
  refNo: string;
  particulars: string;
  debit: number;
  credit: number;
  mode?: PaymentReceiveMode;
}

export interface Customer {
  id: string;
  name: string;
  initials: string;
  mobile: string;
  village: string;
  customerSinceOffset: number;
  customerType: 'Regular' | 'Seasonal' | 'Wholesale';
  creditLimit: number;
  totalPurchase: number;
  totalPaid: number;
  udhariBalance: number;
  totalBills: number;
  overdueDays: number;
  ledger: LedgerEntry[];
}

export interface RecordedPayment {
  id: string;
  customerId: string;
  customerName: string;
  dateIso: string;
  daysOffset: number;
  mode: PaymentReceiveMode;
  amount: number;
  remarks: string;
  refNo: string;
}

export interface PurchaseListItem {
  itemId: string;
  name: string;
  marathiName: string;
  company: string;
  currentStock: number;
  minStock: number;
  unit: string;
  suggestedQty: number;
  addedAt: string;
  ordered: boolean;
}

export interface AlertItem {
  id: string;
  severity: 'red' | 'amber';
  category: 'expiry' | 'low_stock' | 'out_of_stock' | 'udhari_overdue';
  title: string;
  subtitle: string;
  stockItemId?: string;
  customerId?: string;
  actionLabel: string;
}

export interface WhatsAppPrefs {
  sendPdf: boolean;
  sendImage: boolean;
}
