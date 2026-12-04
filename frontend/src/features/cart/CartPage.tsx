import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShoppingBag,
  Trash2,
  ArrowRight,
  ShieldCheck,
  Truck,
  RotateCcw,
  CheckCircle2,
  Tag
} from "lucide-react";
import { useShop } from "../../context/ShopContext";
import { useLanguage } from "../../context/LanguageContext";
import { EGYPT_GOVERNORATES } from "../../types/cart";
import { toast } from "sonner";

export default function CartPage() {
  const {
    cart,
    totalCartCount,
    cartSubtotal,
    isFreeShipping,
    shippingFee,
    cartTotal,
    updateCartQty,
    removeFromCart,
    clearCart,
    selectedGov,
    setSelectedGov
  } = useShop();

  const { t, language, isRTL } = useLanguage();
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const navigate = useNavigate();

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === "TECH2026" || promoCode.trim().toUpperCase() === "SAVE500") {
      setPromoApplied(true);
      toast.success(t("cartPage.promoSuccess"));
    } else {
      toast.error(t("cartPage.promoError"));
    }
  };

  const discountAmount = promoApplied ? 500 : 0;
  const finalPayable = Math.max(0, cartTotal - discountAmount);

  if (cart.length === 0) {
    return (
      <div className="bg-[#F7F6F2] min-h-[70vh] flex flex-col items-center justify-center px-4 py-20 text-center">
        <div className="w-20 h-20 rounded-full bg-orange-50 border border-orange-200 text-orange-700 flex items-center justify-center mx-auto mb-4">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 mb-2">{t("cartPage.emptyTitle")}</h1>
        <p className="text-sm text-zinc-500 max-w-md mx-auto mb-6">
          {t("cartPage.emptyDesc")}
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 btn-gradient-primary font-extrabold px-7 py-3.5 rounded-full text-sm"
        >
          <span>{t("cartPage.exploreCatalog")}</span>
          <ArrowRight className={`w-4 h-4 ${isRTL ? "rotate-180" : ""}`} />
        </Link>
      </div>
    );
  }

  return (
    <div className="py-10 bg-[#F7F6F2] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Title & Breadcrumb */}
        <div className="mb-8">
          <nav className="flex items-center gap-2 text-xs text-zinc-400 font-semibold mb-2">
            <Link to="/" className="hover:text-orange-700">{t("common.home")}</Link>
            <span>/</span>
            <span className="text-zinc-800">{t("nav.shoppingCart")}</span>
          </nav>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h1 className="text-2xl sm:text-3xl font-black text-zinc-900">
              {t("cartPage.title", { count: totalCartCount })}
            </h1>
            <button
              type="button"
              onClick={clearCart}
              className="text-xs font-semibold text-rose-600 hover:text-rose-700 flex items-center gap-1 cursor-pointer self-start sm:self-auto"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t("cartPage.clearCart")}</span>
            </button>
          </div>
        </div>

        {/* Free Shipping Progress Card */}
        <div className="p-4 bg-white rounded-2xl border border-stone-200 mb-6 shadow-xs">
          <div className="flex items-center justify-between text-xs font-bold text-zinc-700 mb-2">
            {isFreeShipping ? (
              <span className="text-emerald-700 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{t("cartPage.freeShippingDesc")}</span>
              </span>
            ) : (
              <span>
                {t("cartPage.addMoreFree", { amount: (5000 - cartSubtotal).toLocaleString() })}
              </span>
            )}
            <span className="text-zinc-400 font-semibold">{t("cartPage.freeThreshold")}</span>
          </div>
          <div className="w-full bg-stone-200 rounded-full h-2.5 overflow-hidden">
            <div
              className="bg-gradient-to-r from-orange-600 to-amber-500 h-full rounded-full transition-all duration-300"
              style={{ width: `${Math.min(100, (cartSubtotal / 5000) * 100)}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Cart Items List */}
          <div className="lg:col-span-8 space-y-4">
            {cart.map((item) => (
              <div
                key={`${item.productId}-${item.selectedColor || ''}`}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-white border border-stone-200 shadow-xs"
              >
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-xl bg-[#EFECE6] p-2 border border-stone-200/70 shrink-0 flex items-center justify-center">
                    <img
                      src={item.imageUrl || "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&auto=format&fit=crop&q=80"}
                      alt={item.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>

                  <div className="min-w-0">
                    <Link
                      to={`/products/${item.productId}`}
                      className="font-extrabold text-sm sm:text-base text-zinc-900 hover:text-orange-700 transition-colors line-clamp-1 mb-1"
                    >
                      {item.name}
                    </Link>
                    <div className="text-xs text-zinc-400 font-mono mb-2">
                      SKU: {item.sku || "TECH-SKU"}
                    </div>
                    <div className="text-sm font-black text-orange-700 tabular-nums">
                      {item.price.toLocaleString()} {t("common.egp")}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-6 pt-3 sm:pt-0 border-t sm:border-t-0 border-stone-100">
                  {/* Stepper */}
                  <div className="flex items-center border border-stone-300 rounded-xl bg-[#F7F6F2] overflow-hidden h-9">
                    <button
                      type="button"
                      className="w-9 h-full flex items-center justify-center text-zinc-600 hover:bg-stone-200 font-bold text-sm cursor-pointer"
                      onClick={() => updateCartQty(item.productId, -1)}
                      aria-label={t("cartDrawer.decreaseQty")}
                    >
                      -
                    </button>
                    <span className="w-10 text-center text-xs font-extrabold text-zinc-900 tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      className="w-9 h-full flex items-center justify-center text-zinc-600 hover:bg-stone-200 font-bold text-sm cursor-pointer"
                      onClick={() => updateCartQty(item.productId, 1)}
                      aria-label={t("cartDrawer.increaseQty")}
                    >
                      +
                    </button>
                  </div>

                  {/* Line Total */}
                  <div className="text-end min-w-[90px]">
                    <div className="text-xs text-zinc-400">{t("cartPage.totalLabel")}</div>
                    <div className="font-extrabold text-sm sm:text-base text-zinc-900 tabular-nums">
                      {(item.price * item.quantity).toLocaleString()} {t("common.egp")}
                    </div>
                  </div>

                  {/* Delete */}
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.productId)}
                    className="text-zinc-400 hover:text-rose-600 p-2 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer"
                    title={t("cartPage.removeItem")}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary Column */}
          <div className="lg:col-span-4 space-y-4">
            {/* Order Summary Box */}
            <div className="p-5 sm:p-6 rounded-3xl bg-white border border-stone-200 shadow-xs space-y-4">
              <h2 className="font-extrabold text-lg text-zinc-900 border-b border-stone-100 pb-3">
                {t("cartPage.orderSummary")}
              </h2>

              {/* Governorate Selection */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-700 flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-orange-700" />
                  <span>{t("cartPage.deliveryGov")}</span>
                </label>
                <select
                  value={selectedGov.id}
                  onChange={(e) => {
                    const g = EGYPT_GOVERNORATES.find((gov) => gov.id === e.target.value);
                    if (g) setSelectedGov(g);
                  }}
                  className="w-full h-10 px-3 rounded-xl border border-stone-300 bg-white text-xs font-medium text-zinc-800 outline-none focus:border-orange-600 cursor-pointer"
                >
                  {EGYPT_GOVERNORATES.map((gov) => (
                    <option key={gov.id} value={gov.id}>
                      {language === "ar" ? gov.nameAr : gov.name} ({gov.days})
                    </option>
                  ))}
                </select>
              </div>

              {/* Promo Code Form */}
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    placeholder={t("cartPage.couponPlaceholder")}
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className={`w-full h-10 px-3 ${isRTL ? "pr-8" : "pl-8"} rounded-xl border border-stone-300 text-xs outline-none focus:border-orange-600 uppercase`}
                  />
                  <Tag className={`w-3.5 h-3.5 text-zinc-400 absolute ${isRTL ? "right-2.5" : "left-2.5"} top-1/2 -translate-y-1/2`} />
                </div>
                <button
                  type="submit"
                  className="px-4 bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs rounded-xl transition-colors cursor-pointer"
                >
                  {t("cartPage.apply")}
                </button>
              </form>

              {/* Calculations */}
              <div className="space-y-2 pt-2 border-t border-stone-100 text-xs text-zinc-600 font-semibold">
                <div className="flex justify-between">
                  <span>{t("cartPage.subtotalItems", { count: totalCartCount })}</span>
                  <span className="font-bold text-zinc-900 tabular-nums">{cartSubtotal.toLocaleString()} {t("common.egp")}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t("cartPage.shippingFeeGov", { gov: language === "ar" ? selectedGov.nameAr : selectedGov.name })}</span>
                  <span className="font-bold text-emerald-700 tabular-nums">
                    {isFreeShipping ? t("cartPage.freeOver5k") : `${shippingFee.toLocaleString()} ${t("common.egp")}`}
                  </span>
                </div>
                {promoApplied && (
                  <div className="flex justify-between text-emerald-700 font-bold">
                    <span>{t("cartPage.discountCode")}</span>
                    <span>-500 {t("common.egp")}</span>
                  </div>
                )}
                <div className="border-t border-stone-200 pt-3 flex justify-between text-base font-black text-zinc-900">
                  <span>{t("cartPage.totalPayable")}</span>
                  <span className="text-orange-700 text-xl tabular-nums">{finalPayable.toLocaleString()} {t("common.egp")}</span>
                </div>
              </div>

              {/* Trust Callout */}
              <div className="bg-teal-50/70 p-3 rounded-xl border border-teal-200/70 text-[11px] text-teal-950 flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                <span>
                  {t("cartPage.inspectGuarantee")}
                </span>
              </div>

              {/* Checkout CTA */}
              <button
                type="button"
                onClick={() => navigate("/checkout")}
                className="w-full btn-gradient-primary font-extrabold h-12 rounded-xl text-sm flex items-center justify-center gap-2 transition-transform active:scale-[0.99] cursor-pointer"
              >
                <span>{t("cartPage.proceedCheckout")}</span>
                <ArrowRight className={`w-4 h-4 ${isRTL ? "rotate-180" : ""}`} />
              </button>

              <Link
                to="/products"
                className="block text-center text-xs font-bold text-zinc-500 hover:text-orange-700"
              >
                {isRTL ? `→ ${t("cartPage.continueShopping")}` : `← ${t("cartPage.continueShopping")}`}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
