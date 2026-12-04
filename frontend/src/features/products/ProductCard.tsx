import { Link } from "react-router-dom";
import { Heart, Eye, ShoppingCart, Star, Scale } from "lucide-react";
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
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_2px_12px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_32px_-12px_rgba(37,99,235,0.18)] hover:border-blue-300">
      {/* Product Image Frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F8FAFC] border-b border-slate-100">
        <Link to={`/products/${product.id}`} className="block w-full h-full p-2">
          <img
            className="w-full h-full object-cover rounded-xl transition-transform duration-500 group-hover:scale-[1.04]"
            src={displayImage}
            alt={product.name}
            loading="lazy"
          />
        </Link>

        {/* Discount / Badge Pill Top-Left */}
        <div className={`absolute top-3 ${isRTL ? "right-3" : "left-3"} flex flex-col gap-1 z-10 pointer-events-none`}>
          {discount > 0 ? (
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#EF4444] text-white shadow-xs tabular-nums">
              -{discount}%
            </span>
          ) : product.badge ? (
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-600 text-white shadow-xs">
              {product.badge}
            </span>
          ) : null}
        </div>

        {/* Subtle Wishlist & Quick Action Buttons Top-Right */}
        <div className={`absolute top-3 ${isRTL ? "left-3" : "right-3"} z-10 flex flex-col gap-1.5`}>
          <button
            type="button"
            className={`flex items-center justify-center w-8 h-8 rounded-full bg-white/90 border border-slate-200/80 shadow-xs backdrop-blur-md transition-all hover:scale-105 cursor-pointer ${
              isFav ? "text-rose-500" : "text-slate-400 hover:text-rose-500"
            }`}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            aria-label={isFav ? t("productCard.removeFromWishlist") : t("productCard.addToWishlist")}
            title={isFav ? t("productCard.removeFromWishlist") : t("productCard.addToWishlist")}
          >
            <Heart className={`w-3.5 h-3.5 ${isFav ? "fill-current" : ""}`} />
          </button>

          <button
            type="button"
            className={`hidden sm:flex items-center justify-center w-8 h-8 rounded-full bg-white/90 border border-slate-200/80 shadow-xs backdrop-blur-md transition-all opacity-0 group-hover:opacity-100 hover:scale-105 cursor-pointer ${
              isComp ? "text-blue-600 border-blue-300 bg-blue-50 opacity-100" : "text-slate-500 hover:text-blue-600"
            }`}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleCompare(product.id);
            }}
            aria-label={t("productCard.compareSpecs")}
            title={isComp ? t("productCard.removeComparison") : t("productCard.compareSpecs")}
          >
            <Scale className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            className="hidden sm:flex items-center justify-center w-8 h-8 rounded-full bg-white/90 border border-slate-200/80 text-slate-500 hover:text-blue-600 shadow-xs backdrop-blur-md transition-all opacity-0 group-hover:opacity-100 hover:scale-105 cursor-pointer"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              openQuickViewById(product.id);
            }}
            aria-label={t("productCard.quickView")}
            title={t("productCard.quickView")}
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        {/* Title */}
        <h3 className="font-bold text-xs sm:text-sm text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1 mb-1.5">
          <Link to={`/products/${product.id}`} title={product.name}>
            {product.name}
          </Link>
        </h3>

        {/* Price Row */}
        <div className="flex items-baseline gap-2 mb-2 flex-wrap tabular-nums">
          {Boolean(product.discountPrice && product.price > product.discountPrice) && (
            <s className="text-xs text-slate-400 line-through">
              {product.price.toLocaleString()} {t("common.egp")}
            </s>
          )}
          <span
            className={`text-sm sm:text-base font-extrabold ${
              discount > 0 ? "text-[#BE123C]" : "text-slate-900"
            }`}
          >
            {product.finalPrice.toLocaleString()} <span className="text-[11px] font-bold">{t("common.egp")}</span>
          </span>
        </div>

        {/* Rating Row */}
        <div className="flex items-center gap-1 text-xs mb-3.5">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 shrink-0" />
          <span className="font-bold text-slate-800 tabular-nums">{product.rating || 4.8}</span>
          <span className="text-slate-400 tabular-nums">({product.reviewsCount || 120})</span>
        </div>

        {/* Full-Width Dark Navy Add to Cart Button */}
        <button
          type="button"
          className="mt-auto w-full h-9 sm:h-10 rounded-xl bg-[#0B1221] hover:bg-blue-600 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-xs cursor-pointer active:scale-[0.99]"
          aria-label={t("productCard.addToCart")}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            addToCart(product, 1);
          }}
        >
          <ShoppingCart className="w-3.5 h-3.5" />
          <span>{t("productCard.addToCart")}</span>
        </button>
      </div>
    </article>
  );
}
