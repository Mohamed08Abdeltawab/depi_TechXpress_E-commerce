import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { X, ChevronLeft, ChevronRight, ShoppingBag, Check, Eye, Truck, Scale } from "lucide-react";
import { useShop } from "../../context/ShopContext";
import { useLanguage } from "../../context/LanguageContext";

export default function QuickViewModal() {
  const {
    quickProduct,
    setQuickProduct,
    addToCart,
    openCheckoutWithProduct,
    toggleCompare,
    isComparing,
  } = useShop();

  const { t } = useLanguage();
  const [activeImgIndex, setActiveImgIndex] = useState(0);

  useEffect(() => {
    setActiveImgIndex(0);
  }, [quickProduct]);

  if (!quickProduct) return null;

  const images =
    quickProduct.images && quickProduct.images.length > 0
      ? quickProduct.images.map((i) => i.imageUrl)
      : ["https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=80"];

  const discount =
    quickProduct.discountPrice && quickProduct.price > quickProduct.discountPrice
      ? Math.round(((quickProduct.price - quickProduct.discountPrice) / quickProduct.price) * 100)
      : 0;

  const handleNext = () => {
    if (images.length <= 1) return;
    setActiveImgIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = () => {
    if (images.length <= 1) return;
    setActiveImgIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-zinc-900/50 backdrop-blur-sm transition-opacity animate-in fade-in duration-200"
        onClick={() => setQuickProduct(null)}
      />

      {/* Modal Dialog */}
      <div className="relative z-10 w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-stone-200 overflow-hidden my-8 animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-stone-200 bg-[#EFECE6]/90">
          <div className="font-extrabold text-base sm:text-lg text-zinc-900">{t("quickView.title")}</div>
          <button
            className="flex items-center justify-center w-9 h-9 rounded-full bg-white hover:bg-stone-200/80 text-zinc-700 border border-stone-200 transition-colors text-sm font-bold cursor-pointer"
            type="button"
            onClick={() => setQuickProduct(null)}
            aria-label={t("quickView.close")}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Grid */}
        <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-6 max-h-[75vh] overflow-y-auto">
          {/* Media Column */}
          <div className="flex flex-col gap-3">
            <div className="relative aspect-square w-full rounded-2xl bg-[#EFECE6] p-4 flex items-center justify-center border border-stone-200/90 overflow-hidden select-none group">
              <img
                key={activeImgIndex}
                src={images[activeImgIndex]}
                alt={quickProduct.name}
                className="w-full h-full object-contain transition-all duration-300"
              />

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-zinc-900 shadow-md border border-stone-200 flex items-center justify-center transition-all cursor-pointer"
                    aria-label={t("common.previousImage")}
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-zinc-900 shadow-md border border-stone-200 flex items-center justify-center transition-all cursor-pointer"
                    aria-label={t("common.nextImage")}
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>

                  <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full bg-white/95 text-zinc-800 border border-stone-200 shadow-2xs text-[11px] font-bold backdrop-blur-sm tabular-nums">
                    {activeImgIndex + 1} / {images.length}
                  </div>
                </>
              )}
            </div>

            {images.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto py-1 scrollbar-none">
                {images.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveImgIndex(i)}
                    className={`relative w-14 h-14 rounded-xl border-2 p-1 bg-white shrink-0 transition-all cursor-pointer overflow-hidden ${
                      activeImgIndex === i
                        ? "border-orange-600 ring-2 ring-orange-200 shadow-xs"
                        : "border-stone-200 opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-contain" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details Column */}
          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#EFECE6] text-zinc-700 border border-stone-200">
                {quickProduct.categoryName}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-teal-50 text-teal-800 border border-teal-200">
                {quickProduct.brandName}
              </span>
              {discount > 0 && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-rose-600 text-white">
                  {t("wishlistDrawer.off", { pct: discount })}
                </span>
              )}
            </div>

            <h3 className="font-extrabold text-base sm:text-lg text-zinc-900 mb-1 leading-snug">
              {quickProduct.name}
            </h3>

            <div className="text-xs text-zinc-500 mb-3">
              SKU: <span className="font-mono">{quickProduct.sku}</span>
            </div>

            {/* Price Box */}
            <div className="flex items-baseline gap-2 mb-4 p-3 bg-[#F7F6F2] rounded-xl border border-stone-200/90">
              <span className="text-2xl font-black text-orange-700 tabular-nums">
                {quickProduct.finalPrice.toLocaleString()} {t("common.egp")}
              </span>
              {Boolean(quickProduct.discountPrice && quickProduct.price > quickProduct.discountPrice) && (
                <s className="text-xs text-zinc-400 line-through tabular-nums">
                  {quickProduct.price.toLocaleString()} {t("common.egp")}
                </s>
              )}
            </div>

            {/* Highlights */}
            <div className="space-y-1.5 text-xs text-zinc-700 mb-4 bg-emerald-50/50 p-3 rounded-xl border border-emerald-200/70">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>{t("quickView.warranty")}</span>
              </div>
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>{t("quickView.inspect")}</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>{t("quickView.delivery")}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-2 mt-auto">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  className="flex items-center justify-center gap-1.5 btn-gradient-primary font-bold h-11 rounded-xl text-xs sm:text-sm cursor-pointer"
                  onClick={() => addToCart(quickProduct, 1)}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{t("wishlistDrawer.addToCart")}</span>
                </button>

                <button
                  type="button"
                  className="flex items-center justify-center bg-zinc-900 hover:bg-zinc-800 text-white font-bold h-11 rounded-xl text-xs sm:text-sm transition-colors cursor-pointer"
                  onClick={() => {
                    setQuickProduct(null);
                    openCheckoutWithProduct(quickProduct);
                  }}
                >
                  <span>{t("quickView.buyNow")}</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => toggleCompare(quickProduct.id)}
                  className={`flex items-center justify-center gap-1.5 h-9 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                    isComparing(quickProduct.id)
                      ? "bg-teal-50 border-teal-300 text-teal-800"
                      : "border-stone-200 text-zinc-700 hover:bg-[#F7F6F2]"
                  }`}
                >
                  <Scale className="w-3.5 h-3.5" />
                  <span>{isComparing(quickProduct.id) ? t("quickView.inComparison") : t("quickView.compareSpecs")}</span>
                </button>

                <Link
                  to={`/products/${quickProduct.id}`}
                  onClick={() => setQuickProduct(null)}
                  className="flex items-center justify-center h-9 rounded-xl border border-stone-200 text-zinc-700 hover:bg-[#F7F6F2] text-xs font-semibold transition-colors"
                >
                  {t("quickView.fullSpecs")}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
