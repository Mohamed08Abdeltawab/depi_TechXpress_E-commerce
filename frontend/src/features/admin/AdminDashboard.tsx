import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import {
  TrendingUp,
  ShoppingCart,
  Users,
  Package,
  AlertTriangle,
  Wallet,
  RotateCcw,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import {
  adminService,
  type DashboardStatsDto,
  type SalesPointDto,
  type BestSellerDto,
  type LowStockProductDto,
} from "../../services/adminService";
import { toast } from "sonner";
import { useLanguage } from "../../context/LanguageContext";

export default function AdminDashboard() {
  const { t } = useLanguage();
  const [rangeDays, setRangeDays] = useState<7 | 30 | 90>(30);
  const [stats, setStats] = useState<DashboardStatsDto | null>(null);
  const [sales, setSales] = useState<SalesPointDto[]>([]);
  const [bestSellers, setBestSellers] = useState<BestSellerDto[]>([]);
  const [lowStock, setLowStock] = useState<LowStockProductDto[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const end = new Date();
      const start = new Date();
      start.setDate(end.getDate() - rangeDays + 1);
      const fromStr = start.toISOString().slice(0, 10);
      const toStr = end.toISOString().slice(0, 10);

      const [st, sl, bs, ls] = await Promise.all([
        adminService.getStats(fromStr, toStr),
        adminService.getSales(fromStr, toStr, "day"),
        adminService.getBestSellers(6, fromStr, toStr),
        adminService.getLowStock(8),
      ]);
      setStats(st);
      setSales(sl);
      setBestSellers(bs);
      setLowStock(ls);
    } catch (err: any) {
      toast.error(err?.response?.data?.message || t("adminDash.failedMetrics"));
    } finally {
      setLoading(false);
    }
  }, [rangeDays, t]);

  useEffect(() => {
    void load();
  }, [load]);

  const pt = stats?.pendingTasks;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-zinc-900 tracking-tight">{t("adminDash.overviewTitle")}</h1>
          <p className="text-xs text-zinc-500 mt-0.5">{t("adminDash.overviewSubtitle")}</p>
        </div>

        <div className="flex gap-1.5 bg-white p-1 rounded-xl border border-stone-200 text-xs font-bold shadow-2xs">
          {([7, 30, 90] as const).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setRangeDays(d)}
              className={`px-3 h-8 rounded-lg cursor-pointer transition-colors ${
                rangeDays === d ? "bg-orange-700 text-white" : "text-zinc-600 hover:text-zinc-900 hover:bg-stone-50"
              }`}
            >
              {t("adminDash.lastDays", { days: d })}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-stone-200/90 shadow-2xs hover:shadow-md hover:-translate-y-0.5 transition-all space-y-2">
          <div className="flex justify-between items-center text-xs text-zinc-500 font-bold">
            <span>{t("adminDash.netRevenue")}</span>
            <span className="w-8 h-8 rounded-xl bg-emerald-50 border border-emerald-200/70 flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-emerald-700" />
            </span>
          </div>
          <div className="text-2xl font-black text-zinc-900 tabular-nums">
            {loading ? "—" : `${(stats?.totalRevenue ?? 0).toLocaleString()} EGP`}
          </div>
          <div className="text-[11px] text-zinc-500">
            {t("adminDash.paidOrdersAov", {
              count: stats?.paidOrders ?? 0,
              aov: (stats?.averageOrderValue ?? 0).toLocaleString(),
            })}
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-stone-200/90 shadow-2xs hover:shadow-md hover:-translate-y-0.5 transition-all space-y-2">
          <div className="flex justify-between items-center text-xs text-zinc-500 font-bold">
            <span>{t("adminDash.totalOrders")}</span>
            <span className="w-8 h-8 rounded-xl bg-orange-50 border border-orange-200/70 flex items-center justify-center">
              <ShoppingCart className="w-4 h-4 text-orange-700" />
            </span>
          </div>
          <div className="text-2xl font-black text-zinc-900 tabular-nums">
            {loading ? "—" : stats?.totalOrders ?? 0}
          </div>
          <div className="text-[11px] text-zinc-500">
            {t("adminDash.cancelledRefunded", {
              cancelled: stats?.cancelledOrders ?? 0,
              refunded: (stats?.totalRefunded ?? 0).toLocaleString(),
            })}
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-stone-200/90 shadow-2xs hover:shadow-md hover:-translate-y-0.5 transition-all space-y-2">
          <div className="flex justify-between items-center text-xs text-zinc-500 font-bold">
            <span>{t("adminDash.registeredCustomers")}</span>
            <span className="w-8 h-8 rounded-xl bg-teal-50 border border-teal-200/70 flex items-center justify-center">
              <Users className="w-4 h-4 text-teal-700" />
            </span>
          </div>
          <div className="text-2xl font-black text-zinc-900 tabular-nums">
            {loading ? "—" : stats?.totalCustomers ?? 0}
          </div>
          <div className="text-[11px] text-zinc-500">
            {t("adminDash.activeCatalog", { count: stats?.totalProducts ?? 0 })}
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-stone-200/90 shadow-2xs hover:shadow-md hover:-translate-y-0.5 transition-all space-y-2">
          <div className="flex justify-between items-center text-xs text-zinc-500 font-bold">
            <span>{t("adminDash.stockHealth")}</span>
            <span className="w-8 h-8 rounded-xl bg-amber-50 border border-amber-200/70 flex items-center justify-center">
              <Package className="w-4 h-4 text-amber-600" />
            </span>
          </div>
          <div className="text-2xl font-black text-zinc-900 tabular-nums">
            {loading ? "—" : t("adminDash.lowSuffix", { count: stats?.lowStockCount ?? 0 })}
          </div>
          <div className="text-[11px] text-rose-600 font-semibold">
            {t("adminDash.outOfStockSuffix", { count: stats?.outOfStockCount ?? 0 })}
          </div>
        </div>
      </div>

      {/* Pending Action Queues */}
      {pt && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <Link
            to="/admin/orders"
            className="p-4 rounded-2xl bg-orange-50/80 border border-orange-200 hover:border-orange-400 transition-colors"
          >
            <span className="text-zinc-600 block font-semibold">{t("adminDash.ordersToProcess")}</span>
            <strong className="text-lg font-black text-orange-800 tabular-nums">{pt.pendingOrdersCount}</strong>
          </Link>
          <Link
            to="/admin/orders"
            className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 hover:border-amber-400 transition-colors"
          >
            <span className="text-zinc-600 block font-semibold">{t("adminDash.cancellationRequests")}</span>
            <strong className="text-lg font-black text-amber-800 tabular-nums">{pt.cancellationRequestsCount}</strong>
          </Link>
          <Link
            to="/admin/finance"
            className="p-4 rounded-2xl bg-teal-50/80 border border-teal-200 hover:border-teal-400 transition-colors"
          >
            <span className="text-zinc-600 font-semibold flex items-center gap-1">
              <Wallet className="w-3.5 h-3.5" /> {t("adminDash.paymentProofs")}
            </span>
            <strong className="text-lg font-black text-teal-800 tabular-nums">{pt.pendingPaymentProofsCount}</strong>
          </Link>
          <Link
            to="/admin/returns"
            className="p-4 rounded-2xl bg-rose-50/80 border border-rose-200 hover:border-rose-400 transition-colors"
          >
            <span className="text-zinc-600 font-semibold flex items-center gap-1">
              <RotateCcw className="w-3.5 h-3.5" /> {t("adminDash.openRmas")}
            </span>
            <strong className="text-lg font-black text-rose-800 tabular-nums">{pt.openReturnsCount}</strong>
          </Link>
        </div>
      )}

      {/* Revenue Chart */}
      <div className="p-6 rounded-2xl bg-white border border-stone-200/90 shadow-2xs space-y-4">
        <h2 className="text-sm font-black text-zinc-900">{t("adminDash.revenueTrend", { days: rangeDays })}</h2>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={sales}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#c2410c" stopOpacity={0.28} />
                  <stop offset="95%" stopColor="#c2410c" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
              <XAxis dataKey="period" tick={{ fontSize: 10, fill: "#71717a" }} tickFormatter={(v) => String(v).slice(5)} />
              <YAxis tick={{ fontSize: 10, fill: "#71717a" }} />
              <Tooltip />
              <Area type="monotone" dataKey="revenue" stroke="#c2410c" fillOpacity={1} fill="url(#revGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Best Sellers & Low Stock */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-xs">
        <div className="p-5 rounded-2xl bg-white border border-stone-200/90 shadow-2xs space-y-3">
          <h3 className="text-sm font-black text-zinc-900">{t("adminDash.topSellingProducts")}</h3>
          {bestSellers.length === 0 ? (
            <p className="text-zinc-500">{t("adminDash.noSalesRange")}</p>
          ) : (
            <div className="divide-y divide-stone-100">
              {bestSellers.map((b) => (
                <div key={b.productId} className="py-2.5 flex justify-between items-center">
                  <span className="font-bold text-zinc-800 truncate pr-3">{b.name}</span>
                  <div className="text-end shrink-0">
                    <div className="font-black text-orange-700 tabular-nums">{b.revenue.toLocaleString()} EGP</div>
                    <div className="text-[10px] text-zinc-500">{t("adminDash.unitsSoldCount", { count: b.unitsSold })}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="p-5 rounded-2xl bg-white border border-stone-200/90 shadow-2xs space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-black text-zinc-900 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-600" /> {t("adminDash.lowStockAlerts")}
            </h3>
            <Link to="/admin/inventory" className="text-orange-700 font-bold hover:underline">
              {t("adminDash.manageInventory")}
            </Link>
          </div>
          {lowStock.length === 0 ? (
            <p className="text-emerald-700 font-semibold">{t("adminDash.allHealthy")}</p>
          ) : (
            <div className="divide-y divide-stone-100">
              {lowStock.map((l) => (
                <div key={l.productId} className="py-2.5 flex justify-between items-center">
                  <div>
                    <div className="font-bold text-zinc-800">{l.name}</div>
                    <div className="text-[10px] text-zinc-500 font-mono">{l.sku}</div>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-md font-bold tabular-nums ${
                      (l.availableQuantity ?? l.stockQuantity) === 0
                        ? "bg-rose-50 text-rose-700 border border-rose-200"
                        : "bg-amber-50 text-amber-800 border border-amber-200"
                    }`}
                  >
                    {t("adminDash.leftCount", { count: l.availableQuantity ?? l.stockQuantity })}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
