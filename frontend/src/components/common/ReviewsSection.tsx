import { useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export default function ReviewsSection() {
  const { language, isRTL } = useLanguage();
  const isAr = language === "ar";
  const [page, setPage] = useState(0);

  const reviewPages = isAr
    ? [
        [
          {
            stars: 5,
            quote: '"خدمة ممتازة ومنتجات مذهلة! أنصح بالتعامل معهم بشدة."',
            avatarUrl:
              "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80",
            initials: "AM",
            name: "أحمد محمد",
          },
          {
            stars: 5,
            quote: '"توصيل سريع وجودة رائعة. بالتأكيد سأتسوق من هنا مجدداً."',
            avatarUrl:
              "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80",
            initials: "SA",
            name: "سارة علي",
          },
          {
            stars: 5,
            quote: '"أفضل متجر إلكترونيات. الأسعار تنافسية والضمان أصلي!"',
            avatarUrl:
              "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80",
            initials: "OH",
            name: "عمر حسن",
          },
        ],
        [
          {
            stars: 5,
            quote: '"استلمت اللابتوب مختوماً من المصنع ومعاينة كاملة قبل الدفع."',
            avatarUrl:
              "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&auto=format&fit=crop&q=80",
            initials: "KA",
            name: "كريم أشرف",
          },
          {
            stars: 5,
            quote: '"الدعم الفني ساعدني أختار أنسب جهاز لميزانيتي في دقائق."',
            avatarUrl:
              "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&auto=format&fit=crop&q=80",
            initials: "NM",
            name: "نور محمود",
          },
          {
            stars: 5,
            quote: '"شحن سريع جداً للإسكندرية وتغليف ممتاز يحمي الجهاز."',
            avatarUrl:
              "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&auto=format&fit=crop&q=80",
            initials: "YT",
            name: "يوسف طارق",
          },
        ],
      ]
    : [
        [
          {
            stars: 5,
            quote: '"Excellent service and amazing products! Highly recommended."',
            avatarUrl:
              "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80",
            initials: "AM",
            name: "Ahmed Mohamed",
          },
          {
            stars: 5,
            quote: '"Fast delivery and great quality. I will definitely shop again."',
            avatarUrl:
              "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80",
            initials: "SA",
            name: "Sara Ali",
          },
          {
            stars: 5,
            quote: '"The best tech store. Prices are great!"',
            avatarUrl:
              "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80",
            initials: "OH",
            name: "Omar Hassan",
          },
        ],
        [
          {
            stars: 5,
            quote: '"Factory sealed Dell XPS with inspection before paying. Unmatched trust!"',
            avatarUrl:
              "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&auto=format&fit=crop&q=80",
            initials: "KA",
            name: "Karim Ashraf",
          },
          {
            stars: 5,
            quote: '"Customer support helped me compare specs and pick the ideal setup."',
            avatarUrl:
              "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&auto=format&fit=crop&q=80",
            initials: "NM",
            name: "Nour Mahmoud",
          },
          {
            stars: 5,
            quote: '"Super fast delivery to Alexandria and careful packaging."',
            avatarUrl:
              "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&auto=format&fit=crop&q=80",
            initials: "YT",
            name: "Youssef Tarek",
          },
        ],
      ];

  const currentReviews = reviewPages[page % reviewPages.length];

  const handlePrev = () => setPage((p) => (p - 1 + reviewPages.length) % reviewPages.length);
  const handleNext = () => setPage((p) => (p + 1) % reviewPages.length);

  return (
    <section
      className="py-10 sm:py-14 bg-[#F8FAFC]"
      id="reviews"
      aria-label={isAr ? "آراء عملائنا" : "What Our Customers Say"}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              {isAr ? "ماذا يقول عملاؤنا" : "What Our Customers Say"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              {isAr
                ? "تقييمات حقيقية من عملائنا الكرام"
                : "Real feedback from our valued customers"}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label={isAr ? "السابق" : "Previous reviews"}
              className="w-8 h-8 rounded-full border border-slate-200 bg-white hover:bg-blue-50 hover:border-blue-300 text-slate-600 hover:text-blue-600 flex items-center justify-center transition-colors cursor-pointer"
            >
              {isRTL ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={isAr ? "التالي" : "Next reviews"}
              className="w-8 h-8 rounded-full border border-slate-200 bg-white hover:bg-blue-50 hover:border-blue-300 text-slate-600 hover:text-blue-600 flex items-center justify-center transition-colors cursor-pointer"
            >
              {isRTL ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {currentReviews.map((rev, idx) => (
            <div
              key={`${page}-${idx}`}
              className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-[0_2px_12px_rgba(15,23,42,0.03)] hover:border-blue-300 hover:shadow-md transition-all duration-300 flex items-center gap-4"
            >
              <img
                src={rev.avatarUrl}
                alt={rev.name}
                loading="lazy"
                className="w-14 h-14 rounded-full object-cover border-2 border-slate-100 shrink-0 bg-slate-100"
              />

              <div className="min-w-0">
                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed mb-2">
                  {rev.quote}
                </p>
                <div className="flex items-center gap-0.5 mb-1">
                  {[...Array(rev.stars)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <div className="font-extrabold text-xs text-slate-900 truncate">{rev.name}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
