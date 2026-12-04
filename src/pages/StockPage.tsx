import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  Ban,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Layers,
  Package,
  Plus,
  Search,
  Wallet,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { StockStatusPill } from '../components/StatusPill';
import { useApp } from '../context/AppContext';
import { StockCategory, StockStatus } from '../types';
import { formatDateShort, formatINR } from '../utils/format';

type CatFilter = 'All' | StockCategory;
type StatusFilter = 'All' | StockStatus;

export function StockPage() {
  const navigate = useNavigate();
  const { stock, purchaseList, addToPurchaseList } = useApp();
  const [query, setQuery] = useState('');
  const [catFilter, setCatFilter] = useState<CatFilter>('All');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const totalValue = useMemo(
    () => stock.reduce((sum, s) => sum + s.currentStock * s.purchasePrice, 0),
    [stock]
  );
  const lowCount = stock.filter((s) => s.status === 'Low Stock').length;
  const outCount = stock.filter((s) => s.status === 'Out of Stock').length;
  const alertItems = stock.filter((s) => s.status !== 'In Stock');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return stock.filter((item) => {
      if (catFilter !== 'All' && item.category !== catFilter) return false;
      if (statusFilter !== 'All' && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.marathiName.toLowerCase().includes(q) ||
        item.company.toLowerCase().includes(q) ||
        item.batchNo.toLowerCase().includes(q)
      );
    });
  }, [stock, query, catFilter, statusFilter]);

  return (
    <AppShell variant="main">
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1 className="font-heading font-extrabold text-xl text-[#18201A]">
            Stock Management
          </h1>
          <p className="text-xs text-[#5A645B]">
            Read-only PC inventory • Tap item for batch &amp; movement
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/purchase-list')}
          className="relative min-h-[40px] px-3 rounded-xl bg-[#EEF5EF] border border-[#CFE3D3] text-[#1B5E32] text-xs font-bold flex items-center gap-1.5 shrink-0"
        >
          <ClipboardList className="w-4 h-4" />
          Order List
          {purchaseList.length > 0 && (
            <span className="px-1.5 py-0.5 rounded-full bg-[#1B5E32] text-white text-[10px]">
              {purchaseList.length}
            </span>
          )}
        </button>
      </div>

      {/* 2x2 Stat Cards */}
      <section className="grid grid-cols-2 gap-3">
        <div className="card-surface p-3.5 bg-gradient-to-br from-[#F2F9F3] to-white">
          <div className="flex items-center gap-2 mb-1.5">
            <div className="w-8 h-8 rounded-lg bg-[#1B5E32] text-white flex items-center justify-center">
              <Package className="w-4 h-4" />
            </div>
            <span className="text-xs font-semibold text-[#5A645B]">Total Items</span>
          </div>
          <div className="font-heading font-extrabold text-xl text-[#18201A] tabular-nums">
            {stock.length}
          </div>
        </div>

        <div className="card-surface p-3.5 bg-gradient-to-br from-[#F1F6FC] to-white">
          <div className="flex items-center gap-2 mb-1.5">
            <div className="w-8 h-8 rounded-lg bg-[#1E4E8C] text-white flex items-center justify-center">
              <Wallet className="w-4 h-4" />
            </div>
            <span className="text-xs font-semibold text-[#5A645B]">Stock Value</span>
          </div>
          <div className="font-heading font-extrabold text-xl text-[#18201A] tabular-nums">
            {formatINR(totalValue)}
          </div>
        </div>

        <button
          type="button"
          onClick={() =>
            setStatusFilter((prev) => (prev === 'Low Stock' ? 'All' : 'Low Stock'))
          }
          className={`card-surface p-3.5 text-left bg-gradient-to-br from-[#FFF8EB] to-white ${
            statusFilter === 'Low Stock' ? 'ring-2 ring-[#E09A1A]' : ''
          }`}
        >
          <div className="flex items-center gap-2 mb-1.5">
            <div className="w-8 h-8 rounded-lg bg-[#E09A1A] text-white flex items-center justify-center">
              <AlertTriangle className="w-4 h-4" />
            </div>
            <span className="text-xs font-semibold text-[#5A645B]">Low Stock</span>
          </div>
          <div className="font-heading font-extrabold text-xl text-[#18201A] tabular-nums">
            {lowCount}
          </div>
        </button>

        <button
          type="button"
          onClick={() =>
            setStatusFilter((prev) =>
              prev === 'Out of Stock' ? 'All' : 'Out of Stock'
            )
          }
          className={`card-surface p-3.5 text-left bg-gradient-to-br from-[#FDF1F1] to-white ${
            statusFilter === 'Out of Stock' ? 'ring-2 ring-[#C62828]' : ''
          }`}
        >
          <div className="flex items-center gap-2 mb-1.5">
            <div className="w-8 h-8 rounded-lg bg-[#C62828] text-white flex items-center justify-center">
              <Ban className="w-4 h-4" />
            </div>
            <span className="text-xs font-semibold text-[#5A645B]">Out of Stock</span>
          </div>
          <div className="font-heading font-extrabold text-xl text-[#18201A] tabular-nums">
            {outCount}
          </div>
        </button>
      </section>

      {/* Stock Alerts Box (from image 9) */}
      {alertItems.length > 0 && (
        <section className="card-surface p-4 bg-[#FFFDF8] border-[#F5DAA0] space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-[#E09A1A]" />
              <h2 className="font-heading font-bold text-sm text-[#18201A]">
                Stock Alerts
              </h2>
            </div>
            <span className="text-[11px] font-semibold text-[#B37400]">
              {alertItems.length} items need attention
            </span>
          </div>
          <div className="space-y-2">
            {alertItems.slice(0, 4).map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-2 text-xs"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 ${
                      item.status === 'Out of Stock'
                        ? 'bg-[#C62828]'
                        : 'bg-[#E09A1A]'
                    }`}
                  />
                  <span className="font-medium text-[#18201A] truncate">
                    {item.name} —{' '}
                    {item.status === 'Out of Stock'
                      ? 'Out of stock'
                      : `${item.currentStock} ${item.unit} left`}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => addToPurchaseList(item)}
                  className="px-2.5 py-1 rounded-lg bg-[#EEF5EF] text-[#1B5E32] font-bold shrink-0 flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" /> Add
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Search + Category Filter */}
      <div className="space-y-2.5">
        <div className="relative">
          <Search className="w-4 h-4 text-[#5A645B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search item, Marathi name, or batch..."
            className="w-full min-h-[46px] pl-10 pr-4 rounded-xl bg-white border border-[#E6EAE5] text-sm text-[#18201A] placeholder:text-[#5A645B] focus:outline-none focus:border-[#1B5E32]"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
          {(
            ['All', 'Fertilizers', 'Seeds', 'Pesticides', 'Micronutrients'] as CatFilter[]
          ).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCatFilter(cat)}
              className={`min-h-[38px] px-3.5 rounded-full text-xs font-semibold whitespace-nowrap ${
                catFilter === cat
                  ? 'bg-[#1B5E32] text-white'
                  : 'bg-white text-[#5A645B] border border-[#E6EAE5]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Item Cards */}
      <div className="space-y-2.5">
        {filtered.map((item) => {
          const isOpen = expandedId === item.id;
          const inList = purchaseList.some((p) => p.itemId === item.id);

          return (
            <div key={item.id} className="card-surface overflow-hidden">
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? null : item.id)}
                className="w-full p-4 text-left flex items-start justify-between gap-3"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-heading font-bold text-sm text-[#18201A]">
                      {item.name}
                    </span>
                    <span className="text-xs text-[#5A645B]">
                      ({item.marathiName})
                    </span>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap text-xs text-[#5A645B]">
                    <span className="px-2 py-0.5 rounded-md bg-[#F3F5F2] font-medium text-[#18201A]">
                      {item.category}
                    </span>
                    <span>{item.company}</span>
                    <span>• Batch {item.batchNo}</span>
                  </div>
                  <div className="text-xs text-[#5A645B] flex items-center gap-2">
                    <span>Exp: {item.expiryLabel}</span>
                    {item.expiringSoonDays && (
                      <span className="px-1.5 py-0.5 rounded bg-[#FFF1D6] text-[#B37400] font-bold text-[10px]">
                        Expiring in {item.expiringSoonDays}d
                      </span>
                    )}
                  </div>
                </div>

                <div className="text-right shrink-0 space-y-1.5 flex flex-col items-end">
                  <StockStatusPill status={item.status} />
                  <div className="font-heading font-extrabold text-sm text-[#18201A] tabular-nums">
                    {item.currentStock} {item.unit}
                  </div>
                  <div className="text-[#5A645B]">
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </div>
                </div>
              </button>

              {isOpen && (
                <div className="px-4 pb-4 pt-2 border-t border-[#E6EAE5] bg-[#F9FAF8] space-y-3">
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div className="bg-white p-2.5 rounded-xl border border-[#E6EAE5]">
                      <span className="text-[#5A645B] block">Purchase</span>
                      <span className="font-heading font-bold text-[#18201A] tabular-nums">
                        {formatINR(item.purchasePrice)}
                      </span>
                    </div>
                    <div className="bg-white p-2.5 rounded-xl border border-[#E6EAE5]">
                      <span className="text-[#5A645B] block">Selling</span>
                      <span className="font-heading font-bold text-[#1B5E32] tabular-nums">
                        {formatINR(item.sellingPrice)}
                      </span>
                    </div>
                    <div className="bg-white p-2.5 rounded-xl border border-[#E6EAE5]">
                      <span className="text-[#5A645B] block">Min Stock</span>
                      <span className="font-heading font-bold text-[#18201A]">
                        {item.minStock} {item.unit}
                      </span>
                    </div>
                  </div>

                  {item.movements.length > 0 && (
                    <div className="space-y-1.5">
                      <div className="text-xs font-bold text-[#18201A] flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-[#1B5E32]" />
                        Recent Stock Movement
                      </div>
                      <div className="bg-white rounded-xl border border-[#E6EAE5] divide-y divide-[#E6EAE5]">
                        {item.movements.map((mv) => (
                          <div
                            key={mv.id}
                            className="px-3 py-2 flex items-center justify-between text-xs"
                          >
                            <div>
                              <span className="font-semibold text-[#18201A]">
                                {mv.type}
                              </span>{' '}
                              <span className="text-[#5A645B]">
                                • {formatDateShort(mv.daysOffset)}
                              </span>
                            </div>
                            <div className="flex items-center gap-3 tabular-nums">
                              <span
                                className={`font-bold ${
                                  mv.qtyChange > 0
                                    ? 'text-[#1B5E32]'
                                    : 'text-[#C62828]'
                                }`}
                              >
                                {mv.qtyChange > 0
                                  ? `+${mv.qtyChange}`
                                  : mv.qtyChange}
                              </span>
                              <span className="text-[#5A645B]">
                                Bal: {mv.balanceAfter}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => addToPurchaseList(item)}
                    disabled={inList}
                    className={`w-full min-h-[44px] rounded-xl font-semibold text-xs flex items-center justify-center gap-1.5 ${
                      inList
                        ? 'bg-[#EEF5EF] text-[#1B5E32] border border-[#CFE3D3]'
                        : 'bg-[#1B5E32] text-white'
                    }`}
                  >
                    <ClipboardList className="w-4 h-4" />
                    {inList ? 'Already in Purchase List' : 'Add to Purchase List'}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </AppShell>
  );
}
