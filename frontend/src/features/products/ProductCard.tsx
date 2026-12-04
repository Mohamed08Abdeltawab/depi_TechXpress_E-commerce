import { Link } from "react-router-dom";
import { Heart, Eye, ShoppingBag, Star, Scale, MessageSquare } from "lucide-react";
import type { ProductListItemDto, ProductDetailDto } from "../../types/product";
import { useShop } from "../../context/ShopContext";
import { useLanguage } from "../../context/LanguageContext";

interface ProductCardProps {
  product: ProductListItemDto | ProductDetailDto;
}

export default function ProductCard({ product }: ProductCardProps) {
  const {
    wishlist,
    toggleWishlist,
    addToCart,
    openQuickViewById,
    compareList,
    toggleCompare,
    sendDirectWhatsApp,
  } = useShop();

  const { t, isRTL } = useLanguage();

  if (!product) return null;

  const isFav = wishlist.includes(product.id);
  const isComp = compareList.includes(product.id);

  const discount =
    product.discountPrice && product.price > product.discountPrice
      ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
      : 0;

  const imageUrl =
    product.primaryImageUrl ||
    product.images?.find((i) => i.isPrimary)?.imageUrl ||
    product.images?.[0]?.imageUrl;

  const displayImage =
    imageUrl || "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=80";

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-[0_2px_12px_rgba(24,24,27,0.03)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-14px_rgba(194,65,12,0.18)] hover:border-orange-300">
      {/* Product Image Frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFECE6] border-b border-stone-100">
        <Link to={`/products/${product.id}`} className="block w-full h-full">
          <img
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            src={displayImage}
            alt={product.name}
            loading="lazy"
          />
        </Link>

        {/* Badges */}
        <div className={`absolute top-2.5 ${isRTL ? "right-2.5" : "left-2.5"} flex flex-col gap-1 z-10 pointer-events-none`}>
          {product.badge && (
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-zinc-900/90 backdrop-blur-sm text-white shadow-xs">
              {product.badge}
            </span>
          )}
          {discount > 0 && (
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-600 text-white shadow-xs">
              {t("wishlistDrawer.off", { pct: discount })}
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          type="button"
          className={`absolute top-2.5 ${isRTL ? "left-2.5" : "right-2.5"} z-10 flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/90 border border-white/90 ring-1 ring-zinc-900/5 shadow-sm backdrop-blur-md transition-all hover:scale-105 cursor-pointer ${
            isFav ? "text-rose-600" : "text-zinc-500 hover:text-zinc-900"
          }`}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-label={isFav ? t("productCard.removeFromWishlist") : t("productCard.addToWishlist")}
          title={isFav ? t("productCard.removeFromWishlist") : t("productCard.addToWishlist")}
        >
          <Heart className={`w-4 h-4 ${isFav ? "fill-current" : ""}`} />
        </button>

        {/* Quick View Button for Mobile */}
        <button
          type="button"
          className={`absolute bottom-2.5 ${isRTL ? "right-2.5" : "left-2.5"} sm:hidden z-10 flex items-center justify-center w-8 h-8 rounded-full bg-white/90 border border-white/90 ring-1 ring-zinc-900/5 text-orange-700 shadow-md backdrop-blur-md transition-transform active:scale-90 cursor-pointer`}
          title={t("productCard.quickView")}
          aria-label={t("productCard.quickView")}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            openQuickViewById(product.id);
          }}
        >
          <Eye className="w-4 h-4" />
        </button>

        {/* Quick View Hover Bar for Desktop */}
        <div className="absolute inset-x-3 bottom-3 z-10 hidden sm:block translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-200">
          <button
            type="button"
            className="w-full flex items-center justify-center gap-1.5 bg-white/92 hover:bg-zinc-900 hover:text-white text-zinc-900 border border-white/90 ring-1 ring-zinc-900/5 text-xs font-bold rounded-xl backdrop-blur-md shadow-lg h-9 transition-colors cursor-pointer"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              openQuickViewById(product.id);
            }}
          >
            <Eye className="w-3.5 h-3.5 text-orange-600" />
            <span>{t("productCard.quickSpecsView")}</span>
          </button>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        {/* Meta & Rating */}
        <div className="flex items-center justify-between text-[11px] sm:text-xs text-zinc-500 mb-1.5 gap-2">
          <span className="font-semibold text-teal-800 truncate">
            {product.brandName} · {product.categoryName}
          </span>
          <span className="inline-flex items-center gap-1 font-bold text-zinc-800 bg-amber-50 border border-amber-200/70 px-1.5 py-0.5 rounded-md shrink-0 tabular-nums text-[11px]">
            <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
            <span>{product.rating || 4.9}</span>
            <span className="text-zinc-400 text-[10px] font-normal">({product.reviewsCount || 12})</span>
          </span>
        </div>

        {/* Title */}
        <h3 className="font-bold text-xs sm:text-sm text-zinc-900 group-hover:text-orange-700 transition-colors line-clamp-2 mb-2 leading-snug">
          <Link to={`/products/${product.id}`} title={product.name}>
            {product.name}
          </Link>
        </h3>

        {/* Stock & SKU line */}
        <div className="flex items-center justify-between text-[11px] text-zinc-400 mb-3">
          <span className="font-mono truncate">SKU: {product.sku}</span>
          {product.inStock ? (
            <span className="text-emerald-700 font-semibold flex items-center gap-1 shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 inline-block" />
              {t("common.inStock")}
            </span>
          ) : (
            <span className="text-rose-600 font-semibold shrink-0">{t("common.outOfStock")}</span>
          )}
        </div>

        {/* Price & Actions Foot */}
        <div className="mt-auto pt-3 border-t border-stone-100 flex items-center justify-between gap-1.5 sm:gap-2">
          {/* Prices */}
          <div className="flex flex-col min-w-0">
            {Boolean(product.discountPrice && product.price > product.discountPrice) && (
              <s className="text-[11px] text-zinc-400 line-through truncate tabular-nums">
                {product.price.toLocaleString()} {t("common.egp")}
              </s>
            )}
            <div className="flex items-baseline gap-1 text-sm sm:text-base font-black text-zinc-900 truncate tabular-nums">
              <span>{product.finalPrice.toLocaleString()}</span>
              <span className="text-[10px] sm:text-xs font-bold text-zinc-500">{t("common.egp")}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <button
              type="button"
              className={`flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-xl border transition-colors cursor-pointer ${
                isComp
                  ? "bg-teal-50 border-teal-300 text-teal-800"
                  : "border-stone-200 text-zinc-500 hover:text-zinc-900 hover:bg-stone-50"
              }`}
              title={isComp ? t("productCard.removeComparison") : t("productCard.compareSpecs")}
              aria-label={t("productCard.compareSpecs")}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleCompare(product.id);
              }}
            >
              <Scale className="w-4 h-4" />
            </button>

            <button
              type="button"
              className="hidden xs:flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white transition-transform active:scale-[0.985] shadow-xs cursor-pointer"
              title={t("productCard.quickWhatsapp")}
              aria-label={t("productCard.quickWhatsapp")}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                sendDirectWhatsApp(product);
              }}
            >
              <MessageSquare className="w-4 h-4 fill-current" />
            </button>

            <button
              type="button"
              className="flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-xl btn-gradient-primary text-white font-bold cursor-pointer"
              aria-label={t("productCard.addToCart")}
              title={t("productCard.addToCart")}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                addToCart(product, 1);
              }}
            >
              <ShoppingBag className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
