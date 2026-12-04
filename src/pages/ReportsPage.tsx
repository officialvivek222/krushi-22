import { useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  Coins,
  FileText,
  ShoppingCart,
  TrendingUp,
  Trophy,
  Wallet,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AppShell } from '../components/AppShell';
import { StockStatusPill } from '../components/StatusPill';
import { useApp } from '../context/AppContext';
import {
  CATEGORY_SALES_DATA,
  TOP_SELLING_ITEMS,
  WEEKLY_SALES_DATA,
} from '../data/mock';
import { formatDateDayMonth, formatINR } from '../utils/format';

type ReportTab = 'Sales' | 'Stock' | 'Udhari';

export function ReportsPage() {
  const { stock, customers } = useApp();
  const [tab, setTab] = useState<ReportTab>('Sales');

  const stockAlerts = stock.filter((s) => s.status !== 'In Stock');
  const totalUdhari = customers.reduce((sum, c) => sum + c.udhariBalance, 0);

  return (
    <AppShell variant="main">
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1 className="font-heading font-extrabold text-xl text-[#18201A]">
            Reports
          </h1>
          <p className="text-xs text-[#5A645B]">
            {formatDateDayMonth(-6)} – {formatDateDayMonth(0)} • Shop Summary
          </p>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-[#EEF5EF] text-[#1B5E32] text-xs font-bold flex items-center gap-1">
          <BarChart3 className="w-3.5 h-3.5" />7 Days
        </span>
      </div>

      {/* Report Tabs (No GST Report!) */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
        {(
          [
            { key: 'Sales', label: 'Sales Summary' },
            { key: 'Stock', label: 'Stock Report' },
            { key: 'Udhari', label: 'Udhari Report' },
          ] as { key: ReportTab; label: string }[]
        ).map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`min-h-[40px] px-4 rounded-full text-xs font-semibold whitespace-nowrap ${
              tab === t.key
                ? 'bg-[#1B5E32] text-white'
                : 'bg-white text-[#5A645B] border border-[#E6EAE5]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'Sales' && (
        <>
          {/* 2x2 KPI Cards */}
          <section className="grid grid-cols-2 gap-3">
            <div className="card-surface p-3.5 bg-[#F2F9F3]">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#5A645B]">
                <ShoppingCart className="w-3.5 h-3.5 text-[#1B5E32]" />
                Total Sales
              </div>
              <div className="font-heading font-extrabold text-xl text-[#18201A] tabular-nums mt-1">
                {formatINR(286500)}
              </div>
              <div className="text-[11px] font-semibold text-[#1B5E32] flex items-center gap-1 mt-0.5">
                <TrendingUp className="w-3 h-3" /> +12.5%
              </div>
            </div>

            <div className="card-surface p-3.5 bg-[#F1F6FC]">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#5A645B]">
                <Wallet className="w-3.5 h-3.5 text-[#1E4E8C]" />
                Total Purchase
              </div>
              <div className="font-heading font-extrabold text-xl text-[#18201A] tabular-nums mt-1">
                {formatINR(192000)}
              </div>
              <div className="text-[11px] font-medium text-[#1E4E8C] mt-0.5">
                +8.2% vs last wk
              </div>
            </div>

            <div className="card-surface p-3.5 bg-[#FFF8EB]">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#5A645B]">
                <Coins className="w-3.5 h-3.5 text-[#E09A1A]" />
                Gross Profit
              </div>
              <div className="font-heading font-extrabold text-xl text-[#18201A] tabular-nums mt-1">
                {formatINR(94500)}
              </div>
              <div className="text-[11px] font-medium text-[#B37400] mt-0.5">
                32.9% margin
              </div>
            </div>

            <div className="card-surface p-3.5 bg-[#FDF1F1]">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#5A645B]">
                <FileText className="w-3.5 h-3.5 text-[#C62828]" />
                Total Bills
              </div>
              <div className="font-heading font-extrabold text-xl text-[#18201A] tabular-nums mt-1">
                184
              </div>
              <div className="text-[11px] font-medium text-[#5A645B] mt-0.5">
                26 new farmers
              </div>
            </div>
          </section>

          {/* Sales Trend Chart */}
          <section className="card-surface p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-heading font-bold text-sm text-[#18201A]">
                Sales Trend (Last 7 Days)
              </h2>
              <span className="px-2 py-0.5 rounded-full bg-[#EEF5EF] text-[#1B5E32] text-[11px] font-bold">
                Peak {formatINR(56400)}
              </span>
            </div>
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={WEEKLY_SALES_DATA}
                  margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1B5E32" stopOpacity={0.28} />
                      <stop offset="95%" stopColor="#1B5E32" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E6EAE5" />
                  <XAxis
                    dataKey="short"
                    tick={{ fontSize: 11, fill: '#5A645B' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tickFormatter={(v) => `₹${Math.round(v / 1000)}k`}
                    tick={{ fontSize: 11, fill: '#5A645B' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    formatter={(value: number) => [formatINR(value), 'Sales']}
                    contentStyle={{
                      borderRadius: '12px',
                      borderColor: '#E6EAE5',
                      fontSize: '12px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="sales"
                    stroke="#1B5E32"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#salesGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* Sales by Category Donut */}
          <section className="card-surface p-4 space-y-3">
            <h2 className="font-heading font-bold text-sm text-[#18201A]">
              Sales by Category
            </h2>
            <div className="flex items-center gap-4">
              <div className="w-32 h-32 relative shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={CATEGORY_SALES_DATA}
                      dataKey="value"
                      innerRadius={36}
                      outerRadius={55}
                      paddingAngle={2}
                      stroke="none"
                    >
                      {CATEGORY_SALES_DATA.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="font-heading font-extrabold text-xs text-[#18201A] tabular-nums">
                    {formatINR(286500)}
                  </span>
                  <span className="text-[10px] text-[#5A645B]">Total</span>
                </div>
              </div>

              <div className="flex-1 space-y-1.5 min-w-0">
                {CATEGORY_SALES_DATA.map((cat) => (
                  <div
                    key={cat.name}
                    className="flex items-center justify-between text-xs"
                  >
                    <span className="flex items-center gap-1.5 text-[#18201A] truncate">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: cat.color }}
                      />
                      <span className="truncate">{cat.name}</span>
                    </span>
                    <span className="font-heading font-bold text-[#18201A] tabular-nums">
                      {cat.pct}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Top Selling Items */}
          <section className="card-surface p-4 space-y-2.5">
            <div className="flex items-center gap-2">
              <Trophy className="w-4 h-4 text-[#E09A1A]" />
              <h2 className="font-heading font-bold text-sm text-[#18201A]">
                Top Selling Items
              </h2>
            </div>
            <div className="divide-y divide-[#E6EAE5]">
              {TOP_SELLING_ITEMS.map((item, idx) => (
                <div
                  key={item.id}
                  className="py-2.5 flex items-center justify-between gap-2 text-xs"
                >
                  <div className="min-w-0">
                    <div className="font-semibold text-[#18201A] truncate">
                      {idx + 1}. {item.name}
                    </div>
                    <div className="text-[#5A645B]">
                      {item.category} • {item.qtySold}
                    </div>
                  </div>
                  <span className="font-heading font-bold text-sm text-[#1B5E32] tabular-nums shrink-0">
                    {formatINR(item.sales)}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {tab === 'Stock' && (
        <section className="card-surface p-4 space-y-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-[#C62828]" />
            <h2 className="font-heading font-bold text-sm text-[#18201A]">
              Stock Alerts ({stockAlerts.length})
            </h2>
          </div>
          <div className="divide-y divide-[#E6EAE5]">
            {stockAlerts.map((item) => (
              <div
                key={item.id}
                className="py-3 flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="font-semibold text-sm text-[#18201A] truncate">
                    {item.name}
                  </div>
                  <div className="text-xs text-[#5A645B]">
                    Current: {item.currentStock} {item.unit} (Min:{' '}
                    {item.minStock})
                  </div>
                </div>
                <StockStatusPill status={item.status} />
              </div>
            ))}
          </div>
        </section>
      )}

      {tab === 'Udhari' && (
        <section className="space-y-3">
          <div className="card-surface p-4 bg-[#FFF8EB] flex items-center justify-between">
            <span className="text-xs font-semibold text-[#8A5A00]">
              Total Outstanding Udhari
            </span>
            <span className="font-heading font-extrabold text-xl text-[#C62828] tabular-nums">
              {formatINR(totalUdhari)}
            </span>
          </div>

          <div className="card-surface p-4 divide-y divide-[#E6EAE5]">
            {customers
              .filter((c) => c.udhariBalance > 0)
              .sort((a, b) => b.udhariBalance - a.udhariBalance)
              .map((c) => (
                <div
                  key={c.id}
                  className="py-3 flex items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <div className="font-bold text-[#18201A]">{c.name}</div>
                    <div className="text-[#5A645B]">
                      {c.village} • {c.overdueDays}d pending
                    </div>
                  </div>
                  <span className="font-heading font-extrabold text-sm text-[#C62828] tabular-nums">
                    {formatINR(c.udhariBalance)}
                  </span>
                </div>
              ))}
          </div>
        </section>
      )}
    </AppShell>
  );
}
