import { useState, useRef, useEffect, type FormEvent } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import {
  Search,
  Heart,
  ShoppingBag,
  ShoppingCart,
  User,
  Menu,
  Scale,
  Sparkles,
  LayoutDashboard,
  Globe,
  Home,
  ChevronDown,
  Flame,
  BadgeCheck,
  LogOut,
  Package,
  Truck,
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
    logout,
  } = useShop();

  const { language, toggleLanguage, t } = useLanguage();
  const isAr = language === "ar";
  const [headerSearch, setHeaderSearch] = useState("");
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const accountRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (accountRef.current && !accountRef.current.contains(e.target as Node)) {
        setAccountMenuOpen(false);
      }
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (headerSearch.trim()) {
      navigate(`/products?search=${encodeURIComponent(headerSearch.trim())}`);
      setHeaderSearch("");
    } else {
      setIsSearchOpen(true);
    }
  };

  const navLinkBase =
    "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-semibold whitespace-nowrap transition-all shrink-0 cursor-pointer";

  const dropdownItems = {
    laptops: [
      { label: isAr ? "جميع اللابتوبات" : "All Laptops", to: "/products?categoryId=1" },
      { label: isAr ? "لابتوبات المبدعين" : "Creator Workstations", to: "/products?categoryId=1&search=OLED" },
      { label: isAr ? "لابتوبات الألعاب" : "Gaming Laptops", to: "/products?categoryId=1&search=ROG" },
    ],
    mobiles: [
      { label: isAr ? "جميع الهواتف" : "All Smartphones", to: "/products?categoryId=2" },
      { label: isAr ? "هواتف Apple iPhone" : "Apple iPhone", to: "/products?categoryId=2&search=iPhone" },
      { label: isAr ? "هواتف Samsung Galaxy" : "Samsung Galaxy", to: "/products?categoryId=2&search=Samsung" },
    ],
    accessories: [
      { label: isAr ? "جميع الإكسسوارات" : "All Accessories", to: "/products?categoryId=6" },
      { label: isAr ? "سماعات الرأس ANC" : "Headphones & Audio", to: "/products?categoryId=3" },
      { label: isAr ? "ماوس ولوحات مفاتيح" : "Mice & Peripherals", to: "/products?categoryId=6" },
    ],
    electronics: [
      { label: isAr ? "كل المنتجات" : "All Electronics", to: "/products" },
      { label: isAr ? "الشاشات الاحترافية" : "Monitors & Displays", to: "/products?categoryId=4" },
      { label: isAr ? "الألعاب والمنصات" : "Gaming & Consoles", to: "/products?categoryId=5" },
      { label: isAr ? "مقارنة المواصفات" : "Compare Specs", to: "/compare" },
      { label: isAr ? "مساعد اختيار الجهاز" : "Find My Device (AI)", to: "/recommendations" },
    ],
  };

  return (
    <header
      className="sticky top-0 z-40 w-full bg-white text-slate-900 shadow-[0_2px_16px_-6px_rgba(15,23,42,0.08)]"
      id="siteHeader"
    >
      {/* Top Main Bar */}
      <div className="border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-3 sm:gap-5 h-16 sm:h-[72px]">
            {/* Left: Mobile Menu + Brand */}
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                className="md:hidden flex items-center justify-center w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 border border-slate-200/80 transition-colors cursor-pointer"
                onClick={() => setIsMobileMenuOpen(true)}
                aria-label={t("nav.openMenu")}
                title={t("nav.categoriesAndMenu")}
              >
                <Menu className="w-5 h-5" />
              </button>

              <Link to="/" className="flex items-center gap-2.5 group shrink-0">
                <span className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#172554] to-[#475569] text-white shadow-sm shadow-[#172554]/25 group-hover:scale-105 transition-transform">
                  <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
                </span>
                <span className="flex flex-col">
                  <span className="font-extrabold text-base sm:text-lg tracking-tight text-slate-900 leading-none" dir="ltr">
                    TechXpress
                  </span>
                  <span className="hidden sm:inline text-[10px] font-medium text-slate-500 mt-0.5">
                    {isAr ? "تكنولوجيا ذكية. حياة أفضل." : "Smart Tech. Better Life."}
                  </span>
                </span>
              </Link>
            </div>

            {/* Center: Search Pill */}
            <div className="flex-1 max-w-xl hidden sm:block mx-2 lg:mx-6">
              <form onSubmit={handleSearchSubmit} className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-4 pointer-events-none" />
                <input
                  type="text"
                  value={headerSearch}
                  onChange={(e) => setHeaderSearch(e.target.value)}
                  placeholder={isAr ? "ابحث عن المنتجات..." : "Search for products..."}
                  aria-label={t("nav.searchElectronics")}
                  className="w-full h-10 ps-10 pe-4 rounded-full bg-slate-100/85 hover:bg-slate-100 focus:bg-white border border-slate-200/90 focus:border-blue-500 focus:outline-none text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 transition-all"
                />
              </form>
            </div>

            {/* Right: Language, Notifications, My Account, Cart */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <button
                type="button"
                className="sm:hidden flex items-center justify-center w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
                onClick={() => setIsSearchOpen(true)}
                aria-label={t("common.search")}
              >
                <Search className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={toggleLanguage}
                className="hidden md:inline-flex items-center justify-center gap-1 h-8 px-2.5 rounded-full bg-slate-100 hover:bg-slate-200/80 border border-slate-200/80 text-slate-700 text-[11px] font-bold transition-colors cursor-pointer"
                title={language === "en" ? "التبديل إلى العربية" : "Switch to English"}
                aria-label={t("common.language")}
              >
                <Globe className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <span>{language === "en" ? "العربية" : "EN"}</span>
              </button>

              <div className="hidden md:block">
                <NotificationsBell />
              </div>

              {/* My Account Dropdown */}
              <div className="relative" ref={accountRef}>
                <button
                  type="button"
                  onClick={() => setAccountMenuOpen((o) => !o)}
                  className="inline-flex items-center gap-1.5 h-9 px-2.5 sm:px-3 rounded-full hover:bg-slate-100 text-slate-800 text-xs sm:text-[13px] font-semibold transition-colors cursor-pointer"
                >
                  <span className="flex items-center justify-center w-7 h-7 rounded-full bg-slate-900 text-white">
                    <User className="w-3.5 h-3.5" />
                  </span>
                  <span className="hidden sm:inline max-w-[110px] truncate">
                    {isAuthenticated && user?.fullName
                      ? user.fullName.split(" ")[0]
                      : isAr
                      ? "حسابي"
                      : "My Account"}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-500 hidden sm:inline" />
                </button>

                {accountMenuOpen && (
                  <div className="absolute end-0 mt-2 w-56 rounded-2xl bg-white border border-slate-200 shadow-xl py-2 z-50 text-xs">
                    <div className="md:hidden px-4 py-2 border-b border-slate-100">
                      <NotificationsBell />
                    </div>
                    {isAuthenticated ? (
                      <>
                        <div className="px-4 py-2 border-b border-slate-100">
                          <div className="font-bold text-slate-900 truncate">{user?.fullName}</div>
                          <div className="text-[11px] text-slate-500 truncate">{user?.email}</div>
                        </div>
                        <Link
                          to="/profile"
                          onClick={() => setAccountMenuOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-slate-700 hover:bg-blue-50 hover:text-blue-700 font-medium"
                        >
                          <User className="w-3.5 h-3.5" />
                          <span>{t("nav.myAccount")}</span>
                        </Link>
                        <Link
                          to="/orders"
                          onClick={() => setAccountMenuOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-slate-700 hover:bg-blue-50 hover:text-blue-700 font-medium"
                        >
                          <Package className="w-3.5 h-3.5" />
                          <span>{isAr ? "طلباتي" : "My Orders"}</span>
                        </Link>
                        {isAdmin && (
                          <Link
                            to="/admin"
                            onClick={() => setAccountMenuOpen(false)}
                            className="flex items-center gap-2.5 px-4 py-2 text-blue-700 hover:bg-blue-50 font-bold"
                          >
                            <LayoutDashboard className="w-3.5 h-3.5" />
                            <span>{t("nav.adminPanel")}</span>
                          </Link>
                        )}
                      </>
                    ) : (
                      <>
                        <Link
                          to="/login"
                          onClick={() => setAccountMenuOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-slate-800 hover:bg-blue-50 hover:text-blue-700 font-bold"
                        >
                          <User className="w-3.5 h-3.5 text-blue-600" />
                          <span>{t("common.signIn")}</span>
                        </Link>
                        <Link
                          to="/register"
                          onClick={() => setAccountMenuOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-slate-700 hover:bg-blue-50 hover:text-blue-700 font-medium"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                          <span>{t("common.register")}</span>
                        </Link>
                      </>
                    )}

                    <div className="my-1 border-t border-slate-100" />

                    <button
                      type="button"
                      onClick={() => {
                        setAccountMenuOpen(false);
                        setIsWishlistOpen(true);
                      }}
                      className="w-full flex items-center justify-between px-4 py-2 text-slate-700 hover:bg-blue-50 hover:text-blue-700 font-medium cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5">
                        <Heart className="w-3.5 h-3.5 text-rose-500" />
                        <span>{t("common.wishlist")}</span>
                      </span>
                      {wishlist.length > 0 && (
                        <span className="px-1.5 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[10px] font-bold">
                          {wishlist.length}
                        </span>
                      )}
                    </button>

                    <Link
                      to="/compare"
                      onClick={() => setAccountMenuOpen(false)}
                      className="flex items-center justify-between px-4 py-2 text-slate-700 hover:bg-blue-50 hover:text-blue-700 font-medium"
                    >
                      <span className="flex items-center gap-2.5">
                        <Scale className="w-3.5 h-3.5 text-blue-600" />
                        <span>{t("common.compare")}</span>
                      </span>
                      {compareList.length > 0 && (
                        <span className="px-1.5 py-0.5 rounded-full bg-blue-100 text-blue-700 text-[10px] font-bold">
                          {compareList.length}
                        </span>
                      )}
                    </Link>

                    <Link
                      to="/orders/track"
                      onClick={() => setAccountMenuOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-slate-700 hover:bg-blue-50 hover:text-blue-700 font-medium"
                    >
                      <Truck className="w-3.5 h-3.5 text-slate-500" />
                      <span>{t("nav.trackOrder")}</span>
                    </Link>

                    {isAuthenticated && (
                      <>
                        <div className="my-1 border-t border-slate-100" />
                        <button
                          type="button"
                          onClick={() => {
                            setAccountMenuOpen(false);
                            logout();
                            navigate("/");
                          }}
                          className="w-full flex items-center gap-2.5 px-4 py-2 text-rose-600 hover:bg-rose-50 font-semibold cursor-pointer"
                        >
                          <LogOut className="w-3.5 h-3.5" />
                          <span>{t("common.signOut")}</span>
                        </button>
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* Cart Button */}
              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="relative hidden md:inline-flex items-center gap-2 h-9 px-2.5 sm:px-3 rounded-full hover:bg-slate-100 text-slate-800 text-xs sm:text-[13px] font-semibold transition-colors cursor-pointer"
                title={t("nav.shoppingCart")}
                aria-label={`${t("nav.shoppingCart")} (${totalCartCount})`}
              >
                <span className="relative flex items-center justify-center">
                  <ShoppingCart className="w-5 h-5 text-slate-800" />
                  <span className="absolute -top-2 -end-2.5 min-w-[18px] h-[18px] px-1 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center leading-none tabular-nums shadow-xs">
                    {totalCartCount}
                  </span>
                </span>
                <span className="hidden sm:inline">{t("common.cart")}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Secondary Category Navigation Bar */}
      <nav
        ref={navRef}
        className="hidden md:block bg-white border-b border-slate-200/80"
        aria-label={t("nav.categoriesAndMenu")}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-2 lg:gap-5 py-2.5">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                cn(
                  navLinkBase,
                  isActive
                    ? "bg-gradient-to-r from-[#172554] to-[#475569] text-white shadow-sm shadow-[#172554]/25"
                    : "text-slate-700 hover:text-[#172554] hover:bg-slate-100"
                )
              }
            >
              <Home className="w-3.5 h-3.5" />
              <span>{t("common.home")}</span>
            </NavLink>

            {/* Laptops Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === "laptops" ? null : "laptops")}
                className={cn(
                  navLinkBase,
                  location.search.includes("categoryId=1")
                    ? "text-blue-600 bg-blue-50"
                    : "text-slate-700 hover:text-blue-600 hover:bg-slate-50"
                )}
              >
                <span>{isAr ? "لابتوبات" : "Laptops"}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>
              {openDropdown === "laptops" && (
                <div className="absolute start-0 mt-2 w-48 rounded-2xl bg-white border border-slate-200 shadow-lg py-1.5 z-50">
                  {dropdownItems.laptops.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setOpenDropdown(null)}
                      className="block px-4 py-2 text-xs font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Mobiles Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === "mobiles" ? null : "mobiles")}
                className={cn(
                  navLinkBase,
                  location.search.includes("categoryId=2")
                    ? "text-blue-600 bg-blue-50"
                    : "text-slate-700 hover:text-blue-600 hover:bg-slate-50"
                )}
              >
                <span>{isAr ? "موبايلات" : "Mobiles"}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>
              {openDropdown === "mobiles" && (
                <div className="absolute start-0 mt-2 w-48 rounded-2xl bg-white border border-slate-200 shadow-lg py-1.5 z-50">
                  {dropdownItems.mobiles.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setOpenDropdown(null)}
                      className="block px-4 py-2 text-xs font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Accessories Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === "accessories" ? null : "accessories")}
                className={cn(
                  navLinkBase,
                  location.search.includes("categoryId=6") || location.search.includes("categoryId=3")
                    ? "text-blue-600 bg-blue-50"
                    : "text-slate-700 hover:text-blue-600 hover:bg-slate-50"
                )}
              >
                <span>{isAr ? "إكسسوارات" : "Accessories"}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>
              {openDropdown === "accessories" && (
                <div className="absolute start-0 mt-2 w-48 rounded-2xl bg-white border border-slate-200 shadow-lg py-1.5 z-50">
                  {dropdownItems.accessories.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setOpenDropdown(null)}
                      className="block px-4 py-2 text-xs font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Electronics Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === "electronics" ? null : "electronics")}
                className={cn(
                  navLinkBase,
                  location.pathname === "/products" && !location.search
                    ? "text-blue-600 bg-blue-50"
                    : "text-slate-700 hover:text-blue-600 hover:bg-slate-50"
                )}
              >
                <span>{isAr ? "إلكترونيات" : "Electronics"}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>
              {openDropdown === "electronics" && (
                <div className="absolute start-0 mt-2 w-52 rounded-2xl bg-white border border-slate-200 shadow-lg py-1.5 z-50">
                  {dropdownItems.electronics.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setOpenDropdown(null)}
                      className="block px-4 py-2 text-xs font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Deals */}
            <Link
              to="/products?sortBy=popularity"
              className={cn(
                navLinkBase,
                location.search.includes("popularity")
                  ? "text-blue-600 bg-blue-50"
                  : "text-slate-700 hover:text-blue-600 hover:bg-slate-50"
              )}
            >
              <Flame className="w-3.5 h-3.5 text-blue-700 fill-blue-700" />
              <span>{isAr ? "العروض" : "Deals"}</span>
              <BadgeCheck className="w-3.5 h-3.5 text-blue-600 fill-blue-600/15" />
            </Link>

            {/* Contact */}
            <a
              href="#footer"
              className={cn(navLinkBase, "text-slate-700 hover:text-blue-600 hover:bg-slate-50")}
            >
              <span>{isAr ? "تواصل معنا" : "Contact"}</span>
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
