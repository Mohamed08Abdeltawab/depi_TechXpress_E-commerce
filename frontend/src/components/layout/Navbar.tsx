import { useState, type FormEvent } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import {
  Cpu,
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  Scale,
  Sparkles,
  LayoutDashboard,
  MessageSquare,
  Globe,
} from "lucide-react";
import { useShop } from "../../context/ShopContext";
import { useLanguage } from "../../context/LanguageContext";
import { cn } from "../../lib/utils";
import NotificationsBell from "./NotificationsBell";

export default function Navbar() {
  const {
    totalCartCount,
    wishlist,
    compareList,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsSearchOpen,
    setIsMobileMenuOpen,
    isAuthenticated,
    isAdmin,
    user,
    sendDirectWhatsApp,
  } = useShop();

  const { language, toggleLanguage, t } = useLanguage();
  const [headerSearch, setHeaderSearch] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (headerSearch.trim()) {
      navigate(`/products?search=${encodeURIComponent(headerSearch.trim())}`);
      setHeaderSearch("");
    }
  };

  const navClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      "px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all shrink-0",
      isActive
        ? "bg-orange-50 text-orange-800 font-bold ring-1 ring-orange-200/80"
        : "text-zinc-600 hover:text-zinc-900 hover:bg-stone-100"
    );

  return (
    <header
      className="sticky top-0 z-40 w-full border-b border-stone-200/90 bg-white/88 backdrop-blur-xl text-zinc-900 shadow-[0_4px_24px_-8px_rgba(24,24,27,0.06)] transition-colors"
      id="siteHeader"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        {/* Main Top Header Bar */}
        <div className="flex items-center justify-between gap-2 sm:gap-3 lg:gap-4 h-16 sm:h-[72px]">
          {/* Left Brand & Mobile Menu */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0 min-w-0">
            <button
              type="button"
              className="lg:hidden flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-stone-100 hover:bg-stone-200/80 active:scale-95 text-zinc-800 border border-stone-200/80 transition-all shrink-0 cursor-pointer"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label={t("nav.openMenu")}
              title={t("nav.categoriesAndMenu")}
            >
              <Menu className="w-5 h-5" />
            </button>

            <Link to="/" className="flex items-center gap-2 sm:gap-2.5 group shrink-0">
              <span className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-zinc-900 group-hover:bg-orange-700 text-white shadow-sm transition-colors duration-300 shrink-0">
                <Cpu className="w-4 h-4 sm:w-5 sm:h-5" />
              </span>
              <span className="flex flex-col">
                <span className="font-extrabold text-sm sm:text-xl tracking-tight text-zinc-900 leading-none" dir="ltr">
                  TECH<span className="text-orange-700">XPRESS</span>
                </span>
                <span className="hidden sm:inline text-[9px] font-bold text-zinc-500 tracking-wider uppercase mt-0.5">
                  {t("brand.tagline")}
                </span>
              </span>
            </Link>
          </div>

          {/* Center Search Input Trigger */}
          <div className="flex-1 min-w-0 max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg hidden sm:block mx-1 md:mx-4">
            <form onSubmit={handleSearchSubmit} className="relative">
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                className="w-full flex items-center justify-between gap-2.5 px-3.5 md:px-4 h-10 rounded-full bg-[#F7F6F2] hover:bg-white border border-stone-200 hover:border-orange-300 hover:shadow-xs text-zinc-500 text-xs sm:text-sm transition-all text-start truncate cursor-pointer"
                title={t("nav.searchElectronics")}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Search className="w-4 h-4 text-orange-700 shrink-0" />
                  <span className="truncate">{t("nav.searchPlaceholder")}</span>
                </span>
              </button>
            </form>
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              className="sm:hidden flex items-center justify-center w-9 h-9 rounded-xl bg-stone-100 hover:bg-stone-200/80 active:scale-95 text-orange-700 border border-stone-200/80 transition-colors shrink-0 cursor-pointer"
              onClick={() => setIsSearchOpen(true)}
              aria-label={t("common.search")}
              title={t("nav.searchElectronics")}
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex items-center justify-center gap-1 h-9 px-2 sm:px-3 rounded-full bg-stone-100 hover:bg-stone-200/80 border border-stone-200/80 text-zinc-700 text-xs font-bold transition-colors shrink-0 cursor-pointer"
              title={language === "en" ? "التبديل إلى العربية" : "Switch to English"}
              aria-label={t("common.language")}
            >
              <Globe className="w-3.5 h-3.5 text-teal-700 shrink-0" />
              <span>{language === "en" ? "العربية" : "EN"}</span>
            </button>

            <button
              type="button"
              onClick={() => sendDirectWhatsApp(null)}
              className="hidden xl:inline-flex items-center justify-center gap-1.5 px-3.5 h-9 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow-xs transition-all active:scale-[0.985] shrink-0 cursor-pointer"
              title={t("nav.whatsappTitle")}
            >
              <MessageSquare className="w-3.5 h-3.5 fill-current" />
              <span>{t("nav.whatsappVip")}</span>
            </button>

            <Link
              to="/compare"
              className="hidden md:inline-flex items-center justify-center rounded-full bg-stone-100 hover:bg-stone-200/80 border border-stone-200/80 text-zinc-700 gap-1.5 h-9 px-3 shrink-0 transition-colors"
              title={t("nav.compareSpecs")}
              aria-label={`${t("common.compare")} (${compareList.length})`}
            >
              <Scale className="w-4 h-4 text-teal-700" />
              <span className="hidden lg:inline text-xs font-semibold">{t("common.compare")}</span>
              {compareList.length > 0 && (
                <span className="text-[11px] min-w-[18px] h-[18px] px-1 rounded-full bg-teal-700 text-white font-bold flex items-center justify-center leading-none tabular-nums">
                  {compareList.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setIsWishlistOpen(true)}
              className="hidden md:inline-flex items-center justify-center rounded-full bg-stone-100 hover:bg-stone-200/80 border border-stone-200/80 text-zinc-700 gap-1.5 h-9 px-3 shrink-0 transition-colors cursor-pointer"
              title={t("nav.savedWishlist")}
              aria-label={`${t("common.wishlist")} (${wishlist.length})`}
            >
              <Heart className={`w-4 h-4 ${wishlist.length > 0 ? "text-rose-600 fill-rose-600" : "text-zinc-500"}`} />
              <span className="hidden lg:inline text-xs font-semibold">{t("common.wishlist")}</span>
              {wishlist.length > 0 && (
                <span className="text-[11px] min-w-[18px] h-[18px] px-1 rounded-full bg-rose-600 text-white font-bold flex items-center justify-center leading-none tabular-nums">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="inline-flex items-center justify-center rounded-full btn-gradient-primary text-white font-bold gap-1.5 h-9 px-2.5 sm:px-3.5 shrink-0 cursor-pointer"
              title={t("nav.shoppingCart")}
              aria-label={`${t("nav.shoppingCart")} (${totalCartCount})`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline text-xs font-bold leading-none">{t("common.cart")}</span>
              <span className="text-[11px] min-w-[18px] h-[18px] px-1 rounded-full bg-white text-orange-800 font-black flex items-center justify-center leading-none tabular-nums">
                {totalCartCount}
              </span>
            </button>

            <NotificationsBell />

            {isAuthenticated ? (
              <div className="flex items-center gap-1.5">
                {isAdmin && (
                  <Link
                    to="/admin"
                    className="hidden sm:inline-flex items-center gap-1.5 px-3 h-9 rounded-full bg-orange-50 border border-orange-200 text-orange-800 text-xs font-bold hover:bg-orange-100 transition-colors shrink-0"
                    title={t("nav.adminPanel")}
                  >
                    <LayoutDashboard className="w-3.5 h-3.5" />
                    <span>{t("common.admin")}</span>
                  </Link>
                )}
                <Link
                  to="/profile"
                  className="flex items-center justify-center w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200/80 border border-stone-200/80 text-zinc-700 transition-colors shrink-0"
                  title={user?.fullName || t("nav.myAccount")}
                  aria-label={t("nav.myAccount")}
                >
                  <User className="w-4 h-4 text-orange-700" />
                </Link>
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 h-9 rounded-full bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs transition-colors shrink-0 shadow-xs"
                title={t("nav.accountLogin")}
              >
                <User className="w-3.5 h-3.5" />
                <span>{t("common.signIn")}</span>
              </Link>
            )}
          </div>
        </div>

        {/* Secondary Category Navigation Bar */}
        <nav
          className="hidden md:flex items-center gap-1 py-2 text-xs font-semibold text-zinc-600 border-t border-stone-100 overflow-x-auto no-scrollbar scrollbar-none whitespace-nowrap scroll-smooth"
          aria-label={t("nav.categoriesAndMenu")}
        >
          <div className="flex items-center gap-1 shrink-0">
            <NavLink to="/" end className={navClass}>
              {t("common.home")}
            </NavLink>
            <NavLink to="/products" end className={navClass}>
              {t("common.allCatalog")}
            </NavLink>
            <NavLink
              to="/products?sortBy=popularity"
              className={({ isActive }) =>
                cn(
                  "px-2.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors shrink-0 flex items-center gap-1",
                  isActive || location.search.includes("popularity")
                    ? "bg-amber-100/80 text-amber-900 border border-amber-300"
                    : "text-amber-800 hover:bg-amber-50"
                )
              }
            >
              {t("nav.bestSellers")}
            </NavLink>
            <NavLink to="/products?categoryId=1" className={navClass}>
              {t("nav.laptopsPcs")}
            </NavLink>
            <NavLink to="/products?categoryId=2" className={navClass}>
              {t("nav.smartphones")}
            </NavLink>
            <NavLink to="/products?categoryId=3" className={navClass}>
              {t("nav.audioAnc")}
            </NavLink>
            <NavLink to="/products?categoryId=4" className={navClass}>
              {t("nav.monitorsOled")}
            </NavLink>
            <NavLink to="/products?categoryId=5" className={navClass}>
              {t("nav.gamingGear")}
            </NavLink>
            <NavLink to="/products?categoryId=6" className={navClass}>
              {t("nav.accessories")}
            </NavLink>
          </div>

          <div className="h-4 w-px bg-stone-200 mx-1.5 shrink-0" aria-hidden="true" />

          <div className="flex items-center gap-1 shrink-0 ms-auto">
            <NavLink
              to="/recommendations"
              className={({ isActive }) =>
                cn(
                  "px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors shrink-0 flex items-center gap-1.5",
                  isActive
                    ? "bg-teal-700 text-white"
                    : "bg-teal-50 text-teal-800 hover:bg-teal-100 ring-1 ring-teal-200/80"
                )
              }
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t("nav.findMyDevice")}</span>
            </NavLink>
            <NavLink to="/compare" className={navClass}>
              {t("common.compare")}
            </NavLink>
            <NavLink to="/orders/track" className={navClass}>
              {t("nav.trackOrder")}
            </NavLink>
          </div>
        </nav>
      </div>
    </header>
  );
}
