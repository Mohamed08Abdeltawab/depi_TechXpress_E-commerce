import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Trophy,
  Cpu,
} from "lucide-react";
import { useShop } from "../../context/ShopContext";
import { useLanguage } from "../../context/LanguageContext";
import ProductCard from "./ProductCard";
import GuaranteesSection from "../../components/common/GuaranteesSection";
import ReviewsSection from "../../components/common/ReviewsSection";

function ProductGridSkeleton() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
      {[0, 1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="rounded-2xl border border-slate-200/80 bg-white overflow-hidden animate-pulse"
        >
          <div className="aspect-[4/3] bg-slate-100" />
          <div className="p-4 space-y-2.5">
            <div className="h-4 w-3/4 bg-slate-200 rounded" />
            <div className="h-4 w-1/2 bg-slate-200 rounded" />
            <div className="h-3 w-1/3 bg-slate-100 rounded" />
            <div className="h-9 w-full bg-slate-200 rounded-xl mt-2" />
          </div>
        </div>
      ))}
    </div>
  );
}

function PromoGiftBoxSvg() {
  return (
    <svg
      viewBox="0 0 180 170"
      className="w-32 h-32 sm:w-40 sm:h-40 drop-shadow-[0_18px_28px_rgba(0,0,0,0.45)] select-none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="giftBoxFront" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E879F9" />
          <stop offset="45%" stopColor="#A855F7" />
          <stop offset="100%" stopColor="#6D28D9" />
        </linearGradient>
        <linearGradient id="giftBoxSide" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9333EA" />
          <stop offset="100%" stopColor="#4C1D95" />
        </linearGradient>
        <linearGradient id="giftLid" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F0ABFC" />
          <stop offset="55%" stopColor="#C084FC" />
          <stop offset="100%" stopColor="#7E22CE" />
        </linearGradient>
        <linearGradient id="goldRibbon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="50%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      {/* Sparkles */}
      <circle cx="24" cy="46" r="3" fill="#FDE047" opacity="0.85" />
      <circle cx="154" cy="40" r="4" fill="#FDE047" opacity="0.75" />
      <circle cx="158" cy="118" r="2.5" fill="#F0ABFC" opacity="0.85" />
      <path d="M32 108 L35 114 L41 117 L35 120 L32 126 L29 120 L23 117 L29 114 Z" fill="#FDE047" opacity="0.85" />

      {/* Main Box Body */}
      <g transform="rotate(-6 90 95)">
        {/* Front Face */}
        <path d="M34 68 L96 78 L96 146 L34 134 Z" fill="url(#giftBoxFront)" />
        {/* Right Side Face */}
        <path d="M96 78 L148 64 L148 130 L96 146 Z" fill="url(#giftBoxSide)" />

        {/* Vertical Ribbons on Body */}
        <path d="M58 72 L73 74.5 L73 141.5 L58 138.5 Z" fill="url(#goldRibbon)" />
        <path d="M115 73 L129 69 L129 136 L115 140 Z" fill="url(#goldRibbon)" opacity="0.92" />

        {/* Box Lid */}
        <path d="M26 52 L88 38 L154 50 L96 68 Z" fill="#F5D0FE" opacity="0.35" />
        <path d="M26 52 L96 66 L96 82 L26 68 Z" fill="url(#giftLid)" />
        <path d="M96 66 L154 50 L154 66 L96 82 Z" fill="#7E22CE" />

        {/* Top Surface of Lid */}
        <path d="M26 52 L86 38 L154 50 L96 66 Z" fill="url(#giftLid)" />

        {/* Cross Ribbons on Top Lid */}
        <path d="M54 45.5 L70 42 L129 56.5 L114 61 Z" fill="url(#goldRibbon)" />
        <path d="M52 57.5 L118 44 L132 46.5 L67 60.5 Z" fill="url(#goldRibbon)" />

        {/* Ribbon on Lid Rim */}
        <path d="M55 58 L71 61 L71 77 L55 74 Z" fill="url(#goldRibbon)" />
        <path d="M114 61 L130 56.5 L130 72.5 L114 77 Z" fill="url(#goldRibbon)" />

        {/* 3D Bow Loops */}
        <path
          d="M90 48 C68 20, 44 28, 62 46 C72 52, 85 50, 90 48 Z"
          fill="url(#goldRibbon)"
          stroke="#B45309"
          strokeWidth="0.8"
        />
        <path
          d="M92 48 C114 18, 138 26, 120 44 C110 50, 97 50, 92 48 Z"
          fill="url(#goldRibbon)"
          stroke="#B45309"
          strokeWidth="0.8"
        />
        <ellipse cx="91" cy="48" rx="9" ry="7" fill="#FBBF24" stroke="#B45309" strokeWidth="0.8" />
        <path d="M84 52 L72 68 L82 67 Z" fill="#F59E0B" />
        <path d="M98 52 L112 66 L101 67 Z" fill="#F59E0B" />
      </g>
    </svg>
  );
}

export default function HomePage() {
  const { products, isLoadingProducts } = useShop();
  const { language, isRTL } = useLanguage();
  const isAr = language === "ar";

  const [timeLeft, setTimeLeft] = useState({
    days: 12,
    hours: 8,
    mins: 45,
    secs: 32,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let s = prev.secs - 1;
        let m = prev.mins;
        let h = prev.hours;
        let d = prev.days;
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
          d = Math.max(0, d - 1);
        }
        return { days: d, hours: h, mins: m, secs: s };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const categories = [
    {
      name: isAr ? "لابتوبات" : "Laptops",
      to: "/products?categoryId=1",
      bgGradient: "from-[#EDF3FF] to-[#E1EBFF]",
      image:
        "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&auto=format&fit=crop&q=80",
    },
    {
      name: isAr ? "موبايلات" : "Mobiles",
      to: "/products?categoryId=2",
      bgGradient: "from-[#F7EEFF] to-[#EFE2FF]",
      image:
        "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&auto=format&fit=crop&q=80",
    },
    {
      name: isAr ? "إكسسوارات" : "Accessories",
      to: "/products?categoryId=3",
      bgGradient: "from-[#EEF4FB] to-[#E3ECF8]",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80",
    },
    {
      name: isAr ? "شاشات" : "Monitors",
      to: "/products?categoryId=4",
      bgGradient: "from-[#EAF6FF] to-[#DCEEFF]",
      image:
        "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&auto=format&fit=crop&q=80",
    },
    {
      name: isAr ? "ألعاب" : "Gaming",
      to: "/products?categoryId=5",
      bgGradient: "from-[#F3EEFF] to-[#E8DEFF]",
      image:
        "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80",
    },
    {
      name: isAr ? "ساعات ذكية" : "Smart Watches",
      to: "/products?categoryId=6",
      bgGradient: "from-[#EDF3FF] to-[#E0EAFF]",
      image:
        "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&auto=format&fit=crop&q=80",
    },
  ];

  const sortedByPopularity = [...products].sort((a, b) => (b.soldCount || 0) - (a.soldCount || 0));
  const bestSellers = sortedByPopularity.slice(0, 5);

  const countdownUnits = [
    { value: timeLeft.days, label: isAr ? "يوم" : "Days" },
    { value: timeLeft.hours, label: isAr ? "ساعة" : "Hours" },
    { value: timeLeft.mins, label: isAr ? "دقيقة" : "Min" },
    { value: timeLeft.secs, label: isAr ? "ثانية" : "Sec" },
  ];

  return (
    <div className="flex flex-col bg-white">
      {/* 1. Asymmetric Bento Hero */}
      <section className="pt-5 pb-6 sm:pt-6 sm:pb-8 bg-white" id="hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            {/* Left Main Card: Flagship Phones */}
            <div className="lg:col-span-8 relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#F1F8FF] via-[#DCEEFF] to-[#CFEDF8] border border-blue-100/80 min-h-[320px] sm:min-h-[380px] lg:min-h-[410px] flex items-center shadow-[0_12px_34px_-16px_rgba(37,99,235,0.16)] group">
              {/* Flowing subtle wave contour lines */}
              <svg
                viewBox="0 0 800 420"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none opacity-45"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M-40 310 C120 220, 260 360, 440 260 C600 170, 700 260, 840 160"
                  stroke="#93C5FD"
                  strokeWidth="1.2"
                  strokeOpacity="0.45"
                />
                <path
                  d="M-40 340 C130 250, 270 390, 450 290 C610 200, 710 290, 840 190"
                  stroke="#7DD3FC"
                  strokeWidth="1.1"
                  strokeOpacity="0.4"
                />
                <path
                  d="M-40 370 C140 280, 280 420, 460 320 C620 230, 720 320, 840 220"
                  stroke="#93C5FD"
                  strokeWidth="1"
                  strokeOpacity="0.35"
                />
                <path
                  d="M280 -20 C360 80, 520 40, 620 140 C700 220, 780 180, 850 240"
                  stroke="#93C5FD"
                  strokeWidth="1"
                  strokeOpacity="0.3"
                />
              </svg>

              {/* Left Copy */}
              <div className="relative z-10 px-6 py-10 sm:px-10 lg:px-12 max-w-[65%] sm:max-w-[54%] space-y-3 text-start hero-enter">
                <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold text-slate-900 leading-[1.12] tracking-tight">
                  {isAr ? (
                    <>
                      أحدث الهواتف
                      <br />
                      الرائدة.
                    </>
                  ) : (
                    <>
                      New Flagship
                      <br />
                      Phones.
                    </>
                  )}
                </h1>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {isAr
                    ? "سرعة 5G فائقة وكاميرات احترافية"
                    : "Blazing 5G and pro-grade cameras"}
                </p>

                <div className="pt-2">
                  <Link
                    to="/products?categoryId=2"
                    className="inline-flex items-center justify-center bg-gradient-to-r from-[#172554] to-[#475569] hover:brightness-110 text-white font-semibold h-10 px-5 rounded-md text-xs sm:text-sm shadow-sm shadow-[#172554]/25 transition-all active:scale-[0.985]"
                  >
                    {isAr ? "تسوق الهواتف الذكية" : "Shop Smartphone"}
                  </Link>
                </div>
              </div>

              {/* Right Smartphone Visual */}
              <div
                className={`absolute inset-y-0 end-0 w-[52%] sm:w-[55%] pointer-events-none ${
                  isRTL
                    ? "[mask-image:linear-gradient(to_left,transparent_0%,black_28%,black_100%)]"
                    : "[mask-image:linear-gradient(to_right,transparent_0%,black_28%,black_100%)]"
                }`}
              >
                <img
                  src="https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=900&auto=format&fit=crop&q=85"
                  alt={isAr ? "أحدث الهواتف الرائدة" : "New Flagship Phones"}
                  className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-700"
                />
              </div>
            </div>

            {/* Right Column: 2 Stacked Pastel Bento Cards */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              {/* Top Card: Noise Cancelling Headphones (Peach-Blush Gradient) */}
              <Link
                to="/products?categoryId=3"
                className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#FFF1DC] via-[#FFE6DF] to-[#FFD8DC] border border-blue-100/80 flex-1 min-h-[175px] sm:min-h-[195px] p-6 flex flex-col justify-between group hover:shadow-md transition-all"
              >
                <h2 className="relative z-10 text-base sm:text-lg font-bold text-slate-900 leading-snug max-w-[56%]">
                  {isAr
                    ? "أفضل سماعات عازلة للضوضاء."
                    : "The Ultimate Noise Cancelling Headphones."}
                </h2>

                <span className="relative z-10 inline-flex items-center gap-1 text-xs font-semibold text-slate-800 group-hover:text-blue-600 transition-colors pt-4">
                  <span>{isAr ? "تسوق الصوتيات" : "Shop Audio"}</span>
                  <ArrowUpRight className={`w-3.5 h-3.5 ${isRTL ? "-scale-x-100" : ""}`} />
                </span>

                <div
                  className={`absolute inset-y-0 end-0 w-[48%] pointer-events-none ${
                    isRTL
                      ? "[mask-image:linear-gradient(to_left,transparent_0%,black_28%,black_100%)]"
                      : "[mask-image:linear-gradient(to_right,transparent_0%,black_28%,black_100%)]"
                  }`}
                >
                  <img
                    src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=85"
                    alt={isAr ? "سماعات عازلة للضوضاء" : "Noise Cancelling Headphones"}
                    className="w-full h-full object-cover object-center group-hover:scale-[1.05] transition-transform duration-500"
                  />
                </div>
              </Link>

              {/* Bottom Card: Smartwatches (Mint-Aqua Gradient) */}
              <Link
                to="/products?categoryId=6"
                className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#ECFBEC] via-[#DCFCE7] to-[#D1FAF0] border border-emerald-100/80 flex-1 min-h-[175px] sm:min-h-[195px] p-6 flex flex-col justify-between group hover:shadow-md transition-all"
              >
                <h2 className="relative z-10 text-base sm:text-lg font-bold text-slate-900 leading-snug max-w-[54%]">
                  {isAr
                    ? "صحة أذكى، وبطارية تدوم أطول."
                    : "Smarter Health, Longer Battery."}
                </h2>

                <span className="relative z-10 inline-flex items-center gap-1 text-xs font-semibold text-slate-800 group-hover:text-blue-600 transition-colors pt-4">
                  <span>{isAr ? "تسوق الساعات الذكية" : "Shop Smartwatch"}</span>
                  <ArrowUpRight className={`w-3.5 h-3.5 ${isRTL ? "-scale-x-100" : ""}`} />
                </span>

                <div
                  className={`absolute inset-y-0 end-0 w-[48%] pointer-events-none ${
                    isRTL
                      ? "[mask-image:linear-gradient(to_left,transparent_0%,black_28%,black_100%)]"
                      : "[mask-image:linear-gradient(to_right,transparent_0%,black_28%,black_100%)]"
                  }`}
                >
                  <img
                    src="https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&auto=format&fit=crop&q=85"
                    alt={isAr ? "ساعة ذكية" : "Smartwatch"}
                    className="w-full h-full object-cover object-center group-hover:scale-[1.05] transition-transform duration-500"
                  />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Shop by Category (6 Clean Cards) */}
      <section className="py-8 sm:py-10 bg-white" id="categories">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                {isAr ? "تسوق حسب الفئة" : "Shop by Category"}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                {isAr ? "اعثر على ما تحتاجه بالضبط" : "Find exactly what you need"}
              </p>
            </div>

            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 border border-slate-200 bg-white hover:border-blue-500 hover:text-blue-600 text-slate-700 rounded-full h-9 px-4 text-xs font-semibold transition-colors self-start sm:self-auto"
            >
              <span>{isAr ? "تصفح جميع الفئات" : "Browse All Categories"}</span>
              <ArrowRight className={`w-3.5 h-3.5 ${isRTL ? "rotate-180" : ""}`} />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                to={cat.to}
                className="group rounded-2xl overflow-hidden border border-slate-200/80 bg-white hover:border-blue-300 hover:shadow-lg hover:shadow-blue-900/5 hover:-translate-y-0.5 transition-all duration-300 flex flex-col"
              >
                <div className={`aspect-[4/3] w-full bg-gradient-to-br ${cat.bgGradient} p-2.5 overflow-hidden`}>
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="w-full h-full object-cover rounded-xl group-hover:scale-[1.05] transition-transform duration-500"
                  />
                </div>
                <div className="px-3.5 py-2.5 bg-white flex items-center justify-between gap-2 border-t border-slate-100">
                  <span className="font-bold text-xs sm:text-[13px] text-slate-900 group-hover:text-blue-600 transition-colors truncate">
                    {cat.name}
                  </span>
                  <span className="w-6 h-6 rounded-full bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                    <ArrowRight className={`w-3.5 h-3.5 ${isRTL ? "rotate-180" : ""}`} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Best Sellers (5-Column Grid) */}
      <section className="py-8 sm:py-10 bg-white" id="best-sellers">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-500 shrink-0" />
                <span>{isAr ? "الأكثر مبيعاً" : "Best Sellers"}</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                {isAr ? "منتجاتنا الأكثر طلباً وشعبية" : "Our most popular products"}
              </p>
            </div>

            <Link
              to="/products?sortBy=popularity"
              className="inline-flex items-center gap-1.5 border border-slate-200 bg-white hover:border-blue-500 hover:text-blue-600 text-slate-700 rounded-full h-9 px-4 text-xs font-semibold transition-colors self-start sm:self-auto"
            >
              <span>{isAr ? "عرض جميع المنتجات" : "View All Products"}</span>
              <ArrowRight className={`w-3.5 h-3.5 ${isRTL ? "rotate-180" : ""}`} />
            </Link>
          </div>

          {isLoadingProducts ? (
            <ProductGridSkeleton />
          ) : bestSellers.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {bestSellers.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-3">
              <Cpu className="w-8 h-8 text-blue-600 mx-auto" />
              <p className="text-sm font-semibold text-slate-600">
                {isAr ? "تصفح أحدث الإلكترونيات المتاحة" : "Explore our latest electronics catalog"}
              </p>
              <Link
                to="/products"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:underline"
              >
                {isAr ? "عرض المنتجات" : "View All Products"} →
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 4. Purple-Gold Special Offer Promo Banner */}
      <section className="py-6 sm:py-8 bg-white" id="deal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-promo-purple px-6 py-7 sm:px-10 sm:py-8 shadow-[0_20px_48px_-18px_rgba(76,29,149,0.55)]">
            {/* Ambient purple glow shapes */}
            <div
              className="absolute -left-14 -bottom-16 w-56 h-56 rounded-full bg-fuchsia-500/25 blur-2xl pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute -right-12 -top-12 w-60 h-60 rounded-full bg-purple-400/20 blur-2xl pointer-events-none"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
              {/* 3D Gift Box Visual */}
              <div className="lg:col-span-3 flex items-center justify-center">
                <PromoGiftBoxSvg />
              </div>

              {/* Offer Copy & Gold CTA */}
              <div className="lg:col-span-5 text-center lg:text-start space-y-2.5">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#FBBF24] tracking-tight leading-tight">
                  {isAr ? "عرض خاص!" : "Special Offer!"}
                </h2>
                <p className="text-sm sm:text-lg font-medium text-white/95">
                  {isAr
                    ? "احصل على خصم يصل إلى 50% على منتجات مختارة"
                    : "Get up to 50% OFF on selected items"}
                </p>
                <div className="pt-1.5">
                  <Link
                    to="/products?sortBy=popularity"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-[#FBBF24] to-[#F59E0B] hover:brightness-105 text-slate-950 font-bold px-6 h-10 rounded-full text-xs sm:text-sm shadow-lg shadow-amber-500/25 transition-all active:scale-[0.985]"
                  >
                    <span>{isAr ? "تسوق العرض الآن" : "Shop the Deal"}</span>
                    <ArrowRight className={`w-4 h-4 ${isRTL ? "rotate-180" : ""}`} />
                  </Link>
                </div>
              </div>

              {/* 4-Box Countdown Timer */}
              <div className="lg:col-span-4 flex items-center justify-center lg:justify-end gap-2.5 sm:gap-3" dir="ltr">
                {countdownUnits.map((unit) => (
                  <div
                    key={unit.label}
                    className="flex flex-col items-center justify-center w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-xl bg-[#1A103D]/80 backdrop-blur-md border border-white/15 shadow-inner"
                  >
                    <span className="text-xl sm:text-2xl font-extrabold text-white tabular-nums leading-none">
                      {String(unit.value).padStart(2, "0")}
                    </span>
                    <span className="text-[10px] text-slate-300 font-medium mt-1.5">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Why Choose TechXpress? */}
      <GuaranteesSection />

      {/* 6. What Our Customers Say */}
      <ReviewsSection />
    </div>
  );
}
