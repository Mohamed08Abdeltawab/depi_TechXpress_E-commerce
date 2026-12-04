import { NavLink, Outlet, Link } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  Tags,
  ClipboardList,
  Warehouse,
  Store,
  Globe,
  Wallet,
  RotateCcw,
  Users,
  ShieldCheck,
  FileSearch,
} from "lucide-react";
import { cn } from "../../lib/utils";
import { useLanguage } from "../../context/LanguageContext";
import { useShop } from "../../context/ShopContext";

export default function AdminLayout() {
  const { language, toggleLanguage, t } = useLanguage();
  const { hasPermission, user } = useShop();

  const items = [
    { to: "/admin", label: t("admin.dashboard"), icon: LayoutDashboard, end: true, perm: "dashboard.view" },
    { to: "/admin/products", label: t("admin.products"), icon: Package, perm: "products.view" },
    { to: "/admin/categories", label: t("admin.categoriesBrands"), icon: Tags, perm: "categories.manage" },
    { to: "/admin/orders", label: t("admin.orders"), icon: ClipboardList, perm: "orders.view" },
    { to: "/admin/inventory", label: t("admin.inventory"), icon: Warehouse, perm: "inventory.view" },
    { to: "/admin/finance", label: t("admin.finance"), icon: Wallet, perm: "finance.view" },
    { to: "/admin/returns", label: t("admin.returns"), icon: RotateCcw, perm: "returns.manage" },
    { to: "/admin/customers", label: t("admin.customers"), icon: Users, perm: "customers.view" },
    { to: "/admin/staff", label: t("admin.staff"), icon: ShieldCheck, perm: "staff.manage" },
    { to: "/admin/audit-logs", label: t("admin.auditLogs"), icon: FileSearch, perm: "audit.view" },
  ].filter((item) => !item.perm || hasPermission(item.perm));

  return (
    <div className="flex min-h-screen flex-col md:flex-row bg-[#F7F6F2] text-zinc-900">
      <aside className="border-b border-stone-200 bg-white text-zinc-700 md:min-h-screen md:w-64 md:border-b-0 md:border-e shrink-0">
        <div className="flex items-center justify-between px-4 py-4 md:block border-b border-stone-200">
          <div>
            <span className="text-lg font-black text-zinc-900 tracking-tight block">{t("admin.title")}</span>
            {user?.roles && user.roles.length > 0 && (
              <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-orange-50 border border-orange-200/80 text-[11px] text-orange-800 font-bold">
                {user.roles.join(", ")}
              </span>
            )}
          </div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 hover:text-orange-700 md:mt-3 transition-colors"
          >
            <Store className="h-3.5 w-3.5" /> {t("admin.backToStore")}
          </Link>
        </div>

        <nav className="flex gap-1 overflow-x-auto px-2 py-2.5 md:flex-col md:px-3">
          {items.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  "flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-gradient-to-r from-orange-50 to-amber-50/70 text-orange-800 font-semibold border border-orange-200/80 shadow-2xs"
                    : "text-zinc-600 hover:bg-stone-100 hover:text-zinc-900 border border-transparent"
                )
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="flex-1 min-w-0">
        <header className="flex items-center justify-between border-b border-stone-200 bg-white/90 backdrop-blur-md px-6 py-3.5 text-sm text-zinc-500">
          <span className="font-bold text-zinc-800">{t("admin.panel")}</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-[#F7F6F2] px-3.5 py-1.5 text-xs font-bold text-zinc-700 hover:bg-stone-200/70 transition-colors cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5 text-teal-700" />
              <span>{language === "en" ? "العربية" : "English"}</span>
            </button>
          </div>
        </header>
        <main className="p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
