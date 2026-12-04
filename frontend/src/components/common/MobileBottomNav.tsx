import { NavLink } from "react-router-dom";
import { Home, Grid, Scale, Heart, ShoppingBag } from "lucide-react";
import { useShop } from "../../context/ShopContext";
import { useLanguage } from "../../context/LanguageContext";

export default function MobileBottomNav() {
  const {
    totalCartCount,
    wishlist,
    compareList,
    setIsCartOpen,
    setIsWishlistOpen,
  } = useShop();

  const { t } = useLanguage();

  return (
    <nav
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-stone-200 px-2 py-1 pb-[calc(env(safe-area-inset-bottom,0px)+6px)] shadow-[0_-4px_20px_rgba(24,24,27,0.06)] flex items-center justify-around text-zinc-500"
      aria-label={t("mobileNav.aria")}
    >
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          `min-h-[44px] min-w-[44px] flex flex-col items-center justify-center gap-1 p-1 text-[10px] font-bold transition-colors ${
            isActive ? "text-orange-700" : "hover:text-zinc-900"
          }`
        }
      >
        <Home className="w-5 h-5" />
        <span>{t("common.home")}</span>
      </NavLink>

      <NavLink
        to="/products"
        className={({ isActive }) =>
          `min-h-[44px] min-w-[44px] flex flex-col items-center justify-center gap-1 p-1 text-[10px] font-bold transition-colors ${
            isActive ? "text-orange-700" : "hover:text-zinc-900"
          }`
        }
      >
        <Grid className="w-5 h-5" />
        <span>{t("common.catalog")}</span>
      </NavLink>

      <NavLink
        to="/compare"
        className={({ isActive }) =>
          `min-h-[44px] min-w-[44px] flex flex-col items-center justify-center gap-1 p-1 text-[10px] font-bold transition-colors relative ${
            isActive ? "text-teal-700" : "hover:text-zinc-900"
          }`
        }
      >
        <div className="relative">
          <Scale className="w-5 h-5" />
          {compareList.length > 0 && (
            <span className="absolute -top-1.5 -right-2 min-w-4 h-4 px-1 rounded-full bg-teal-700 text-white font-extrabold text-[9px] flex items-center justify-center tabular-nums">
              {compareList.length}
            </span>
          )}
        </div>
        <span>{t("common.compare")}</span>
      </NavLink>

      <button
        type="button"
        className="min-h-[44px] min-w-[44px] flex flex-col items-center justify-center gap-1 p-1 text-[10px] font-bold hover:text-zinc-900 transition-colors relative cursor-pointer"
        onClick={() => setIsWishlistOpen(true)}
      >
        <div className="relative">
          <Heart className={`w-5 h-5 ${wishlist.length > 0 ? "text-rose-600 fill-rose-600" : ""}`} />
          {wishlist.length > 0 && (
            <span className="absolute -top-1.5 -right-2 min-w-4 h-4 px-1 rounded-full bg-rose-600 text-white font-extrabold text-[9px] flex items-center justify-center tabular-nums">
              {wishlist.length}
            </span>
          )}
        </div>
        <span>{t("common.saved")}</span>
      </button>

      <button
        type="button"
        className="min-h-[44px] min-w-[44px] flex flex-col items-center justify-center gap-1 p-1 text-[10px] font-bold hover:text-zinc-900 transition-colors relative cursor-pointer"
        onClick={() => setIsCartOpen(true)}
      >
        <div className="relative">
          <ShoppingBag className="w-5 h-5 text-orange-700" />
          {totalCartCount > 0 && (
            <span className="absolute -top-1.5 -right-2 min-w-4 h-4 px-1 rounded-full bg-orange-700 text-white font-black text-[9px] flex items-center justify-center tabular-nums">
              {totalCartCount}
            </span>
          )}
        </div>
        <span>{t("common.cart")}</span>
      </button>
    </nav>
  );
}
