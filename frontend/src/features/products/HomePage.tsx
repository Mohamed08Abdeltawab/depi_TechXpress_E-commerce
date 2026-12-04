import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Truck,
  Flame,
  Laptop,
  Smartphone,
  Clock,
  Cpu,
} from "lucide-react";
import { useShop } from "../../context/ShopContext";
import { useLanguage } from "../../context/LanguageContext";
import ProductCard from "./ProductCard";
import MarqueeTicker from "../../components/common/MarqueeTicker";
import GuaranteesSection from "../../components/common/GuaranteesSection";
import ReviewsSection from "../../components/common/ReviewsSection";
import TechConciergeSection from "../../components/common/TechConciergeSection";
import { MOCK_CATEGORIES } from "../../services/mockData";

const CATEGORY_BADGE_STYLES = [
  "bg-orange-50 text-orange-800 border-orange-200/80",
  "bg-teal-50 text-teal-800 border-teal-200/80",
  "bg-amber-50 text-amber-800 border-amber-200/80",
  "bg-stone-100 text-zinc-800 border-stone-300/80",
  "bg-rose-50 text-rose-800 border-rose-200/80",
  "bg-emerald-50 text-emerald-800 border-emerald-200/80",
];

function ProductGridSkeleton() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className="rounded-2xl border border-stone-200/80 bg-white overflow-hidden animate-pulse"
        >
          <div className="aspect-[4/3] bg-stone-100" />
          <div className="p-4 space-y-2.5">
            <div className="h-3 w-24 bg-stone-200 rounded" />
            <div className="h-4 w-full bg-stone-200 rounded" />
            <div className="h-3 w-20 bg-stone-100 rounded" />
            <div className="pt-3 border-t border-stone-100 flex justify-between items-center">
              <div className="h-5 w-20 bg-stone-200 rounded" />
              <div className="flex gap-1.5">
                <div className="w-8 h-8 rounded-xl bg-stone-100" />
                <div className="w-8 h-8 rounded-xl bg-stone-200" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function HomePage() {
  const { products, isLoadingProducts, openCheckoutWithProduct } = useShop();
  const { t, isRTL } = useLanguage();

  const [timeLeft, setTimeLeft] = useState({ hours: 14, mins: 35, secs: 48 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let s = prev.secs - 1;
        let m = prev.mins;
        let h = prev.hours;
        if (s < 0) {
          s = 59;
          m -= 1;
        }
        if (m < 0) {
          m = 59;
          h -= 1;
        }
        if (h < 0) {
          h = 23;
        }
        return { hours: h, mins: m, secs: s };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const bestSellers = products
    .filter((p) => p.badge?.includes("Best") || p.soldCount > 100)
    .slice(0, 4);
  const displayBestSellers = bestSellers.length > 0 ? bestSellers : products.slice(0, 4);

  const laptops = products
    .filter((p) => p.categoryId === 1 || p.categoryName?.toLowerCase().includes("laptop"))
    .slice(0, 4);

  const smartphones = products
    .filter(
      (p) =>
        p.categoryId === 2 ||
        p.categoryName?.toLowerCase().includes("smart") ||
        p.categoryName?.toLowerCase().includes("phone")
    )
    .slice(0, 4);

  const dealProduct = products.find((p) => p.id === 1) || products[0];

  return (
    <div className="flex flex-col">
      {/* 1. Architectural Hero — Warm Studio Stone + Copper-Amber & Sage-Teal Light */}
      <section
        className="relative overflow-hidden bg-gradient-to-b from-[#F7F6F2] via-[#FCFBF8] to-[#EFECE6] border-b border-stone-200/90 py-12 sm:py-16 lg:py-24"
        id="hero"
      >
        {/* Subtle dot matrix & warm studio light pools */}
        <div
          className="absolute inset-0 bg-tech-dots [mask-image:radial-gradient(ellipse_80%_75%_at_50%_35%,black_40%,transparent_100%)] pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute -top-24 right-0 w-[560px] h-[560px] rounded-full bg-orange-400/12 blur-3xl pointer-events-none float-ambient"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-32 left-10 w-[440px] h-[440px] rounded-full bg-teal-500/10 blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Copy Column */}
            <div className="lg:col-span-6 space-y-5 text-start hero-enter">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold glass-surface text-orange-800">
                <span className="w-2 h-2 rounded-full bg-orange-600 animate-pulse" />
                <span>{t("home.heroBadge")}</span>
              </span>

              <h1 className="text-3xl sm:text-4xl lg:text-[46px] xl:text-[50px] font-black text-zinc-900 leading-[1.12] tracking-[-0.025em]">
                {t("home.heroTitle1")}
                <br />
                <span className="text-gradient-brand">{t("home.heroTitle2")}</span>
              </h1>

              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-xl">
                {t("home.heroDesc")}
              </p>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-2 flex-wrap">
                <Link
                  to="/products"
                  className="group w-full sm:w-auto justify-center inline-flex items-center gap-2 bg-zinc-950 hover:bg-orange-700 text-white font-bold h-12 px-7 rounded-full text-sm sm:text-base shadow-lg shadow-zinc-950/20 transition-all"
                >
                  <span>{t("home.exploreHardware")}</span>
                  <ArrowRight
                    className={`w-4 h-4 transition-transform group-hover:translate-x-0.5 ${
                      isRTL ? "rotate-180 group-hover:-translate-x-0.5" : ""
                    }`}
                  />
                </Link>

                <a
                  href="#deal"
                  className="w-full sm:w-auto justify-center inline-flex items-center gap-2 border border-stone-300 bg-white/95 backdrop-blur-sm hover:bg-white hover:border-zinc-900 text-zinc-900 font-bold h-12 px-6 rounded-full text-sm sm:text-base shadow-xs transition-all"
                >
                  <Flame className="w-4 h-4 text-orange-600" />
                  <span>{t("home.flashDeals")}</span>
                </a>
              </div>

              {/* Social Proof */}
              <div className="pt-5 flex items-center gap-3 border-t border-stone-300/60 text-xs sm:text-sm text-zinc-600">
                <span className="text-amber-500 font-bold tracking-wider text-sm">★★★★★</span>
                <div>
                  <b className="text-zinc-900">{t("home.verifiedScore")}</b> · {t("home.trustedBy")}
                </div>
              </div>
            </div>

            {/* Layered Hardware Showcase Stage */}
            <div className="lg:col-span-6 relative flex items-center justify-center">
              <div
                className="hidden sm:block absolute inset-4 rounded-[36px] border border-zinc-900/15 rotate-2 pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative w-full max-w-[460px] aspect-[5/4] rounded-3xl bg-zinc-950 border border-zinc-800 p-3 sm:p-4 flex items-center justify-center group shadow-[0_28px_64px_-18px_rgba(9,9,11,0.45)]">
                {/* Floating Chip Top */}
                <div className="absolute top-2.5 right-2.5 sm:-top-4 sm:-right-5 z-20 flex items-center gap-2.5 p-2.5 sm:p-3 rounded-2xl glass-surface text-xs">
                  <div className="w-8 h-8 rounded-xl bg-orange-50 border border-orange-200/80 text-orange-700 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-extrabold text-zinc-900 text-[11px]">{t("home.warrantyTitle")}</div>
                    <div className="text-[10px] text-zinc-500">{t("home.warrantySub")}</div>
                  </div>
                </div>

                {/* Hardware Hero Image */}
                <div className="relative z-10 w-full h-full overflow-hidden rounded-2xl bg-[#EFECE6]">
                  <img
                    src="https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=1000&auto=format&fit=crop&q=80"
                    alt="Dell XPS 15 Flagship"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>

                {/* Floating Chip Bottom */}
                <div className="absolute bottom-2.5 left-2.5 sm:-bottom-4 sm:-left-5 z-20 flex items-center gap-2.5 p-2.5 sm:p-3 rounded-2xl glass-surface text-xs">
                  <div className="w-8 h-8 rounded-xl bg-emerald-50 border border-emerald-200/80 text-emerald-700 flex items-center justify-center shrink-0">
                    <Truck className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-extrabold text-zinc-900 text-[11px]">{t("home.deliveryTitle")}</div>
                    <div className="text-[10px] text-zinc-500">{t("home.deliverySub")}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Engineering & Trust Ticker */}
      <MarqueeTicker />

      {/* 2. Asymmetric Category Bento Grid */}
      <section className="py-14 sm:py-20 bg-white" id="categories">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-orange-800 bg-orange-50 border border-orange-200/80 mb-2.5">
                {t("home.departmentsBadge")}
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-zinc-900 tracking-tight">
                {t("home.shopByCategory")} <span className="text-gradient-brand">{t("home.categoryWord")}</span>
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 border border-stone-300 bg-white hover:border-orange-500 hover:text-orange-700 text-zinc-800 rounded-full h-10 px-5 text-xs font-bold transition-colors self-start sm:self-auto shadow-2xs"
            >
              <span>{t("home.exploreDepartments")}</span>
              <ArrowRight className={`w-4 h-4 ${isRTL ? "rotate-180" : ""}`} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5">
            {MOCK_CATEGORIES.map((cat, index) => {
              const isFeatured = index < 2;
              const badgeStyle = CATEGORY_BADGE_STYLES[index % CATEGORY_BADGE_STYLES.length];
              return isFeatured ? (
                <Link
                  key={cat.id}
                  to={`/products?categoryId=${cat.id}`}
                  className="lg:col-span-6 group relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#F7F6F2] to-[#EFECE6] p-6 border border-stone-200/90 hover:border-orange-300 hover:bg-white hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-14px_rgba(194,65,12,0.16)] transition-all duration-300 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center"
                >
                  <div className="sm:col-span-6 space-y-2.5">
                    <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border inline-block shadow-2xs ${badgeStyle}`}>
                      {t("home.certifiedModels", { count: cat.productCount })}
                    </span>
                    <h3 className="font-black text-xl text-zinc-900 group-hover:text-orange-700 transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">{cat.description}</p>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-700 pt-1">
                      <span>{t("home.exploreDepartments")}</span>
                      <ArrowRight
                        className={`w-3.5 h-3.5 transition-transform group-hover:translate-x-1 ${
                          isRTL ? "rotate-180 group-hover:-translate-x-1" : ""
                        }`}
                      />
                    </span>
                  </div>
                  <div className="sm:col-span-6 aspect-[4/3] rounded-2xl bg-white border border-stone-200/80 overflow-hidden shadow-xs">
                    <img
                      src={cat.imageUrl}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                    />
                  </div>
                </Link>
              ) : (
                <Link
                  key={cat.id}
                  to={`/products?categoryId=${cat.id}`}
                  className="lg:col-span-3 group relative rounded-2xl overflow-hidden bg-[#F7F6F2] p-5 flex flex-col justify-between border border-stone-200/90 hover:border-orange-300 hover:bg-white hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-14px_rgba(194,65,12,0.14)] transition-all duration-300"
                >
                  <div className="relative z-10 space-y-1.5">
                    <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border inline-block ${badgeStyle}`}>
                      {t("home.certifiedModels", { count: cat.productCount })}
                    </span>
                    <h3 className="font-extrabold text-base sm:text-lg text-zinc-900 group-hover:text-orange-700 transition-colors pt-1">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-zinc-600 leading-relaxed line-clamp-2">{cat.description}</p>
                  </div>

                  <div className="relative mt-4 aspect-[4/3] rounded-xl bg-white border border-stone-200/80 overflow-hidden">
                    <img
                      src={cat.imageUrl}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Best Sellers Section */}
      <section className="py-14 sm:py-20 bg-[#F7F6F2] border-y border-stone-200/90" id="best-sellers">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-amber-900 bg-amber-100/80 border border-amber-300/80 mb-2.5">
                <Flame className="w-3.5 h-3.5 text-amber-700" /> {t("home.highDemand")}
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-zinc-900 tracking-tight">
                {t("home.topTrending")} {t("home.bestSellersWord")}
              </h2>
              <p className="text-xs sm:text-sm text-zinc-600 mt-1.5 max-w-lg leading-relaxed">
                {t("home.bestSellersDesc")}
              </p>
            </div>
            <Link
              to="/products?sortBy=popularity"
              className="inline-flex items-center gap-2 border border-stone-300 bg-white hover:border-orange-500 hover:text-orange-700 text-zinc-800 rounded-full h-10 px-5 text-xs font-bold transition-colors self-start sm:self-auto shadow-2xs"
            >
              <span>{t("home.viewAllBestSellers")}</span>
              <ArrowRight className={`w-4 h-4 ${isRTL ? "rotate-180" : ""}`} />
            </Link>
          </div>

          {isLoadingProducts ? (
            <ProductGridSkeleton />
          ) : displayBestSellers.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
              {displayBestSellers.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="p-8 rounded-2xl bg-white border border-stone-200 text-center space-y-3">
              <Cpu className="w-8 h-8 text-orange-700 mx-auto" />
              <p className="text-sm font-semibold text-zinc-600">{t("home.bestSellersDesc")}</p>
              <Link
                to="/products"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-700 hover:underline"
              >
                {t("home.viewAllBestSellers")} →
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 4. Signature Flash Deal Spotlight — Matte Black & Copper Hardware Stage */}
      <section className="py-14 sm:py-20 bg-white" id="deal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-zinc-950 text-white border border-zinc-800 p-6 sm:p-10 lg:p-12 shadow-[0_24px_64px_-20px_rgba(9,9,11,0.45)]">
            <div
              className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-orange-600/20 blur-3xl pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="hidden lg:block absolute -bottom-24 -right-12 w-72 h-72 rounded-full border border-zinc-800 pointer-events-none"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
              <div className="lg:col-span-7 space-y-4 sm:space-y-5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-zinc-900 text-rose-400 border border-zinc-700">
                  <Clock className="w-3.5 h-3.5 text-rose-500" /> {t("home.dealBadge")}
                </span>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-tight tracking-tight">
                  {dealProduct?.name || "Dell XPS 15 9530 Creator Edition"}
                  <br />
                  <span className="text-gradient-brand">{t("home.dealSave")}</span>
                </h2>

                <p className="text-sm text-zinc-300 leading-relaxed max-w-xl">{t("home.dealDesc")}</p>

                {/* Countdown timer */}
                <div className="flex items-center gap-3 pt-2" dir="ltr">
                  <div className="flex flex-col items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-zinc-900 border border-zinc-700">
                    <span className="text-xl sm:text-2xl font-black font-mono text-orange-400 tabular-nums">
                      {String(timeLeft.hours).padStart(2, "0")}
                    </span>
                    <span className="text-[10px] text-zinc-400 uppercase font-bold">{t("home.hours")}</span>
                  </div>
                  <span className="text-xl font-bold text-zinc-600">:</span>
                  <div className="flex flex-col items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-zinc-900 border border-zinc-700">
                    <span className="text-xl sm:text-2xl font-black font-mono text-orange-400 tabular-nums">
                      {String(timeLeft.mins).padStart(2, "0")}
                    </span>
                    <span className="text-[10px] text-zinc-400 uppercase font-bold">{t("home.mins")}</span>
                  </div>
                  <span className="text-xl font-bold text-zinc-600">:</span>
                  <div className="flex flex-col items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-zinc-900 border border-zinc-700">
                    <span className="text-xl sm:text-2xl font-black font-mono text-orange-400 tabular-nums">
                      {String(timeLeft.secs).padStart(2, "0")}
                    </span>
                    <span className="text-[10px] text-zinc-400 uppercase font-bold">{t("home.secs")}</span>
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex items-center gap-3 pt-4 flex-wrap">
                  <button
                    type="button"
                    className="w-full sm:w-auto btn-gradient-primary text-white font-bold h-12 px-7 rounded-full text-sm sm:text-base cursor-pointer"
                    onClick={() => {
                      if (dealProduct) openCheckoutWithProduct(dealProduct);
                    }}
                  >
                    {t("home.claimOffer", {
                      price: dealProduct ? dealProduct.finalPrice.toLocaleString() : "84,999",
                    })}
                  </button>

                  <Link
                    to={`/products/${dealProduct?.id || 1}`}
                    className="w-full sm:w-auto inline-flex items-center justify-center border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 hover:border-zinc-500 text-white font-bold h-12 px-6 rounded-full text-sm transition-all"
                  >
                    {t("home.viewFullSpecs")}
                  </Link>
                </div>
              </div>

              {/* Poster with Stamp */}
              <div className="lg:col-span-5 relative flex items-center justify-center">
                <div className="relative w-full max-w-[360px] aspect-[4/3] rounded-2xl bg-zinc-900 border border-zinc-800 p-2.5 flex items-center justify-center group">
                  <div className="absolute -top-3 -left-3 z-20 flex flex-col items-center justify-center w-16 h-16 rounded-full bg-rose-600 text-white font-black text-xs shadow-lg shadow-rose-600/30">
                    <span>{t("home.saveBadge")}</span>
                    <span className="text-[10px]">7,000 {t("common.egp")}</span>
                  </div>

                  <div className="w-full h-full rounded-xl overflow-hidden bg-[#EFECE6]">
                    <img
                      src="https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=900&auto=format&fit=crop&q=80"
                      alt="Dell XPS 15 Deal"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Dedicated Laptops & Workstations Collection */}
      <section className="py-14 sm:py-20 bg-[#F7F6F2] border-y border-stone-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-orange-800 bg-orange-50 border border-orange-200/80 mb-2.5">
                <Laptop className="w-3.5 h-3.5" /> {t("home.laptopsBadge")}
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-zinc-900 tracking-tight">
                {t("home.laptopsTitle")} {t("home.workstationsWord")}
              </h2>
              <p className="text-xs sm:text-sm text-zinc-600 mt-1.5 max-w-lg leading-relaxed">
                {t("home.laptopsDesc")}
              </p>
            </div>
            <Link
              to="/products?categoryId=1"
              className="inline-flex items-center gap-2 border border-stone-300 bg-white hover:border-orange-500 hover:text-orange-700 text-zinc-800 rounded-full h-10 px-5 text-xs font-bold transition-colors self-start sm:self-auto shadow-2xs"
            >
              <span>{t("home.exploreLaptops")}</span>
              <ArrowRight className={`w-4 h-4 ${isRTL ? "rotate-180" : ""}`} />
            </Link>
          </div>

          {isLoadingProducts ? (
            <ProductGridSkeleton />
          ) : laptops.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
              {laptops.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="p-8 rounded-2xl bg-white border border-stone-200 text-center space-y-2">
              <Laptop className="w-7 h-7 text-orange-700 mx-auto" />
              <Link
                to="/products?categoryId=1"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-700 hover:underline"
              >
                {t("home.exploreLaptops")} →
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 6. Interactive Assistant Banner — Sage-Teal Studio Accent */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 p-7 sm:p-10 rounded-3xl bg-zinc-900 text-white border border-zinc-800 shadow-[0_18px_44px_-16px_rgba(9,9,11,0.4)]">
            <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-teal-500/15 blur-3xl pointer-events-none" aria-hidden="true" />
            <div className="space-y-2.5 text-center md:text-start relative z-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-zinc-800 text-teal-400 border border-zinc-700">
                <Sparkles className="w-3.5 h-3.5" /> {t("home.matchmakerBadge")}
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                {t("home.matchmakerTitle")}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 max-w-xl leading-relaxed">
                {t("home.matchmakerDesc")}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0 flex-wrap justify-center relative z-10">
              <Link
                to="/recommendations"
                className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-bold px-6 h-12 rounded-full text-xs sm:text-sm shadow-sm transition-all active:scale-[0.985]"
              >
                <span>{t("home.launchFinder")}</span>
                <Sparkles className="w-4 h-4" />
              </Link>
              <Link
                to="/compare"
                className="inline-flex items-center gap-2 border border-zinc-700 bg-zinc-800 hover:bg-zinc-700 text-white font-bold px-5 h-12 rounded-full text-xs sm:text-sm transition-all"
              >
                <span>{t("home.sideBySide")}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Dedicated Flagship Smartphones Collection */}
      <section className="py-14 sm:py-20 bg-[#F7F6F2] border-t border-stone-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-teal-800 bg-teal-50 border border-teal-200/80 mb-2.5">
                <Smartphone className="w-3.5 h-3.5" /> {t("home.mobileBadge")}
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-zinc-900 tracking-tight">
                {t("home.phonesTitle")} {t("home.proTabletsWord")}
              </h2>
              <p className="text-xs sm:text-sm text-zinc-600 mt-1.5 max-w-lg leading-relaxed">
                {t("home.phonesDesc")}
              </p>
            </div>
            <Link
              to="/products?categoryId=2"
              className="inline-flex items-center gap-2 border border-stone-300 bg-white hover:border-teal-600 hover:text-teal-800 text-zinc-800 rounded-full h-10 px-5 text-xs font-bold transition-colors self-start sm:self-auto shadow-2xs"
            >
              <span>{t("home.explorePhones")}</span>
              <ArrowRight className={`w-4 h-4 ${isRTL ? "rotate-180" : ""}`} />
            </Link>
          </div>

          {isLoadingProducts ? (
            <ProductGridSkeleton />
          ) : smartphones.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
              {smartphones.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="p-8 rounded-2xl bg-white border border-stone-200 text-center space-y-2">
              <Smartphone className="w-7 h-7 text-teal-700 mx-auto" />
              <Link
                to="/products?categoryId=2"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-800 hover:underline"
              >
                {t("home.explorePhones")} →
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 8. WhatsApp VIP Tech Concierge */}
      <TechConciergeSection />

      {/* 9. Guarantees 4-Pillars */}
      <GuaranteesSection />

      {/* 10. Real Customer Reviews */}
      <ReviewsSection />
    </div>
  );
}
