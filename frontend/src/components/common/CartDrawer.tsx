import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { X, ShoppingBag, Trash2, ArrowRight, Truck } from "lucide-react";
import { useShop } from "../../context/ShopContext";
import { useLanguage } from "../../context/LanguageContext";

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    totalCartCount,
    cartSubtotal,
    isFreeShipping,
    updateCartQty,
    removeFromCart,
    setIsCheckoutOpen,
  } = useShop();

  const { t, isRTL } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isCartOpen) {
      setMounted(true);
      const timer = setTimeout(() => {
        setVisible(true);
      }, 25);
      return () => clearTimeout(timer);
    } else {
      setVisible(false);
      const timer = setTimeout(() => {
        setMounted(false);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isCartOpen]);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-zinc-900/45 backdrop-blur-sm transition-opacity duration-500 ease-out ${
          visible ? "opacity-100" : "opacity-0"
        }`}
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer Panel */}
      <aside
        className={`fixed inset-y-0 ${
          isRTL ? "right-0" : "left-0"
        } z-50 w-full max-w-md bg-white shadow-2xl border-stone-200 flex flex-col transition-transform duration-500 ease-out transform ${
          visible ? "translate-x-0" : isRTL ? "translate-x-full" : "-translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-stone-200 bg-[#EFECE6]/90">
          <div className="flex items-center gap-2.5 font-extrabold text-base sm:text-lg text-zinc-900">
            <ShoppingBag className="w-5 h-5 text-orange-700" />
            <span>{t("cartDrawer.title", { count: totalCartCount })}</span>
          </div>
          <button
            className="flex items-center justify-center w-9 h-9 rounded-full bg-white hover:bg-stone-200/80 text-zinc-700 border border-stone-200 transition-colors text-sm font-bold cursor-pointer"
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label={t("cartDrawer.close")}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress */}
        <div className="p-3.5 bg-orange-50/80 border-b border-orange-200/70">
          <div className="text-xs font-semibold text-zinc-700 mb-1.5 flex items-center justify-between">
            {isFreeShipping ? (
              <span className="text-emerald-700 font-bold flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{t("cartDrawer.freeShippingReached")}</span>
              </span>
            ) : (
              <span>
                {t("cartDrawer.addMoreForFree", { amount: (5000 - cartSubtotal).toLocaleString() })}
              </span>
            )}
          </div>
          <div className="w-full bg-stone-200 rounded-full h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-orange-600 to-amber-500 h-full rounded-full transition-all duration-300"
              style={{ width: `${Math.min(100, (cartSubtotal / 5000) * 100)}%` }}
            />
          </div>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F7F6F2]/50">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-12 px-4">
              <div className="w-16 h-16 rounded-full bg-orange-50 text-orange-700 border border-orange-200/70 flex items-center justify-center mb-3">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-lg text-zinc-900 mb-1">{t("cartDrawer.emptyTitle")}</h3>
              <p className="text-xs sm:text-sm text-zinc-500 max-w-xs mb-5 leading-relaxed">
                {t("cartDrawer.emptyDesc")}
              </p>
              <Link
                to="/products"
                onClick={() => setIsCartOpen(false)}
                className="inline-flex items-center gap-2 btn-gradient-primary font-bold text-xs sm:text-sm px-6 h-11 rounded-xl"
              >
                <span>{t("cartDrawer.browseProducts")}</span>
                <ArrowRight className={`w-4 h-4 ${isRTL ? "rotate-180" : ""}`} />
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={`${item.productId}-${item.selectedColor || ""}`}
                className="flex items-center gap-3 p-3 rounded-2xl border border-stone-200/90 bg-white hover:border-orange-300 transition-colors shadow-2xs"
              >
                <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#EFECE6] p-1.5 border border-stone-200/70 shrink-0 flex items-center justify-center">
                  {item.imageUrl ? (
                    <img className="w-full h-full object-contain" src={item.imageUrl} alt={item.name} />
                  ) : (
                    <div className="text-xs text-zinc-400 font-bold">Tech</div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-xs sm:text-sm text-zinc-900 truncate mb-1" title={item.name}>
                    {item.name}
                  </h4>
                  <div className="text-xs font-black text-orange-700 mb-2 tabular-nums">
                    {item.price.toLocaleString()} {t("common.egp")}
                  </div>

                  {/* Controls */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center border border-stone-200 rounded-lg overflow-hidden bg-[#F7F6F2]">
                      <button
                        type="button"
                        className="w-8 h-8 flex items-center justify-center text-zinc-700 hover:bg-stone-200/70 font-bold text-sm cursor-pointer"
                        onClick={() => updateCartQty(item.productId, -1)}
                        aria-label={t("cartDrawer.decreaseQty")}
                      >
                        -
                      </button>
                      <span className="w-8 text-center text-xs font-bold text-zinc-900 tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        className="w-8 h-8 flex items-center justify-center text-zinc-700 hover:bg-stone-200/70 font-bold text-sm cursor-pointer"
                        onClick={() => updateCartQty(item.productId, 1)}
                        aria-label={t("cartDrawer.increaseQty")}
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      className="text-xs font-semibold text-rose-600 hover:text-rose-700 flex items-center gap-1 cursor-pointer p-1"
                      onClick={() => removeFromCart(item.productId)}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{t("cartDrawer.remove")}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-4 sm:p-5 border-t border-stone-200 bg-[#EFECE6] space-y-3">
            <div className="flex items-center justify-between text-sm sm:text-base font-bold text-zinc-800">
              <span>{t("cartDrawer.subtotal")}</span>
              <span className="font-black text-lg text-orange-700 tabular-nums">
                {cartSubtotal.toLocaleString()} {t("common.egp")}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Link
                to="/cart"
                onClick={() => setIsCartOpen(false)}
                className="flex items-center justify-center border border-stone-300 bg-white hover:bg-stone-100 text-zinc-800 font-bold text-xs sm:text-sm h-11 rounded-xl transition-colors"
              >
                {t("cartDrawer.viewFullCart")}
              </Link>
              <button
                type="button"
                className="flex items-center justify-center btn-gradient-primary font-bold text-xs sm:text-sm h-11 rounded-xl active:scale-[0.985] cursor-pointer"
                onClick={() => {
                  setIsCartOpen(false);
                  setIsCheckoutOpen(true);
                }}
              >
                {t("cartDrawer.fastCheckout")}
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
