import { Link, NavLink } from "react-router-dom";
import {
  X,
  Search,
  Cpu,
  Laptop,
  Smartphone,
  Headphones,
  Monitor,
  Gamepad2,
  Mouse,
  Scale,
  Sparkles,
  MessageSquare,
  Globe,
} from "lucide-react";
import { useShop } from "../../context/ShopContext";
import { useLanguage } from "../../context/LanguageContext";

export default function MobileMenuDrawer() {
  const {
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    setIsSearchOpen,
    user,
    isAuthenticated,
    isAdmin,
    logout,
    sendDirectWhatsApp,
  } = useShop();

  const { language, toggleLanguage, isRTL, t } = useLanguage();

  if (!isMobileMenuOpen) return null;

  const closeMenu = () => setIsMobileMenuOpen(false);

  const categories = [
    { to: "/products?categoryId=1", label: t("drawer.laptopsComputers"), icon: Laptop },
    { to: "/products?categoryId=2", label: t("drawer.smartphonesTablets"), icon: Smartphone },
    { to: "/products?categoryId=3", label: t("drawer.audioHeadphones"), icon: Headphones },
    { to: "/products?categoryId=4", label: t("drawer.monitorsDisplays"), icon: Monitor },
    { to: "/products?categoryId=5", label: t("drawer.gamingConsoles"), icon: Gamepad2 },
    { to: "/products?categoryId=6", label: t("drawer.accessoriesPeripherals"), icon: Mouse },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-zinc-900/45 backdrop-blur-sm transition-opacity animate-in fade-in duration-200"
        onClick={closeMenu}
      />

      {/* Drawer Panel */}
      <aside
        className={`fixed inset-y-0 ${
          isRTL ? "right-0 border-l animate-in slide-in-from-right" : "left-0 border-r animate-in slide-in-from-left"
        } z-50 w-full max-w-xs sm:max-w-sm bg-white text-zinc-900 shadow-2xl flex flex-col duration-300 border-stone-200`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-stone-200 bg-[#EFECE6]/90">
          <Link to="/" onClick={closeMenu} className="flex items-center gap-2">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-zinc-900 text-white shadow-xs">
              <Cpu className="w-4 h-4" />
            </span>
            <span className="font-extrabold text-lg tracking-tight text-zinc-900" dir="ltr">
              TECH<span className="text-orange-700">XPRESS</span>
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLanguage}
              className="flex items-center gap-1 px-2.5 h-9 rounded-full bg-white border border-stone-200 hover:bg-stone-100 text-zinc-700 text-xs font-bold transition-colors cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-teal-700" />
              <span>{language === "en" ? "العربية" : "EN"}</span>
            </button>
            <button
              className="flex items-center justify-center w-9 h-9 rounded-full bg-white hover:bg-stone-200/80 text-zinc-700 border border-stone-200 transition-colors text-sm font-bold cursor-pointer"
              type="button"
              onClick={closeMenu}
              aria-label={t("common.close")}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-5 bg-[#F7F6F2]/50">
          {/* Search Trigger */}
          <button
            type="button"
            className="w-full flex items-center gap-3 px-3.5 py-3 rounded-xl bg-white hover:bg-[#EFECE6] border border-stone-200 text-zinc-500 text-xs transition-colors cursor-pointer text-start shadow-2xs"
            onClick={() => {
              closeMenu();
              setIsSearchOpen(true);
            }}
          >
            <Search className="w-4 h-4 text-orange-700 shrink-0" />
            <span>{t("drawer.searchPlaceholder")}</span>
          </button>

          {/* User Account / Admin Status */}
          <div className="p-3.5 rounded-2xl bg-white border border-stone-200/90 shadow-2xs">
            {isAuthenticated ? (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-full bg-orange-700 text-white flex items-center justify-center text-xs font-bold shrink-0">
                      {user?.fullName?.charAt(0) || "U"}
                    </div>
                    <div className="truncate">
                      <div className="font-bold text-zinc-900 truncate">{user?.fullName}</div>
                      <div className="text-[11px] text-zinc-500 truncate">{user?.email}</div>
                    </div>
                  </div>
                  {isAdmin && (
                    <span className="px-2 py-0.5 rounded-full bg-orange-50 text-orange-800 text-[10px] font-bold border border-orange-200 shrink-0">
                      {t("common.admin")}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 pt-2.5 border-t border-stone-200 text-xs font-semibold flex-wrap">
                  <Link to="/profile" onClick={closeMenu} className="text-orange-700 hover:underline">
                    {t("drawer.profileOrders")}
                  </Link>
                  {isAdmin && (
                    <>
                      <span className="text-stone-300">·</span>
                      <Link to="/admin" onClick={closeMenu} className="text-teal-700 hover:underline">
                        {t("drawer.adminDashboard")}
                      </Link>
                    </>
                  )}
                  <span className="text-stone-300">·</span>
                  <button
                    onClick={() => {
                      logout();
                      closeMenu();
                    }}
                    className="text-rose-600 hover:underline ms-auto cursor-pointer"
                  >
                    {t("common.signOut")}
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-zinc-500">{t("drawer.accountAccess")}</span>
                <div className="flex items-center gap-2">
                  <Link to="/login" onClick={closeMenu} className="text-orange-700 hover:underline font-bold">
                    {t("common.login")}
                  </Link>
                  <span className="text-stone-300">/</span>
                  <Link to="/register" onClick={closeMenu} className="text-zinc-800 hover:underline font-bold">
                    {t("common.register")}
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Quick Features */}
          <div className="grid grid-cols-2 gap-2 text-xs font-bold">
            <Link
              to="/recommendations"
              onClick={closeMenu}
              className="flex items-center gap-2 p-3 rounded-xl bg-teal-50 border border-teal-200/80 text-teal-800 hover:bg-teal-100/70 transition-colors"
            >
              <Sparkles className="w-4 h-4 text-teal-700 shrink-0" />
              <span>{t("nav.findMyDevice")}</span>
            </Link>
            <Link
              to="/compare"
              onClick={closeMenu}
              className="flex items-center gap-2 p-3 rounded-xl bg-white border border-stone-200 text-zinc-800 hover:bg-[#EFECE6] transition-colors"
            >
              <Scale className="w-4 h-4 text-teal-700 shrink-0" />
              <span>{t("drawer.compareSpecs")}</span>
            </Link>
          </div>

          {/* Categories */}
          <div>
            <div className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider mb-2">
              {t("drawer.electronicsCategories")}
            </div>
            <ul className="space-y-1">
              {categories.map((cat) => {
                const Icon = cat.icon;
                return (
                  <li key={cat.to}>
                    <NavLink
                      to={cat.to}
                      onClick={closeMenu}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                          isActive
                            ? "btn-gradient-primary text-white"
                            : "text-zinc-700 hover:bg-white hover:text-zinc-900"
                        }`
                      }
                    >
                      <Icon className="w-4 h-4 text-orange-700" />
                      <span>{cat.label}</span>
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* WhatsApp Specialist Link */}
          <div className="pt-3 border-t border-stone-200">
            <button
              type="button"
              onClick={() => {
                closeMenu();
                sendDirectWhatsApp(null);
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors shadow-xs cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>{t("drawer.whatsappAdvice")}</span>
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
