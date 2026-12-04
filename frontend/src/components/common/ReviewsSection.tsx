import { Star } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export default function ReviewsSection() {
  const { t, language } = useLanguage();

  const reviews =
    language === "ar"
      ? [
          {
            stars: 5,
            quote:
              "استلمت لابتوب Dell XPS 15 في أقل من 30 ساعة في القاهرة الجديدة. المندوب انتظر بصبر حتى فتحت العلبة المختومة واختبرت شاشة OLED وفحصت المواصفات قبل الدفع. جودة ممتازة وضمان أصلي.",
            avatar: "AE",
            name: "م. أحمد السيد",
            role: "مهندس معماري برمجيات",
            location: "القاهرة الجديدة، مصر",
            product: "Dell XPS 15 9530 OLED",
          },
          {
            stars: 5,
            quote:
              "طلب MacBook Pro M3 أونلاين كان يبدو مخاطرة حتى وجدت TechXpress بسياسة المعاينة عند الاستلام. الجهاز كان مختوماً من المصنع 100% وتم التحقق من السيريال على موقع Apple فوراً.",
            avatar: "MK",
            name: "مريم خليل",
            role: "مديرة إبداعية ومصممة 3D",
            location: "المعادي، القاهرة",
            product: 'Apple MacBook Pro 16" M3 Max',
          },
          {
            stars: 5,
            quote:
              "شاشة Odyssey OLED G9 خرافية! التوصيل للإسكندرية كان سلساً وبعناية فائقة. خدمة العملاء على واتساب أجابوا على كل أسئلتي حول الترددات والكابلات خلال دقيقتين.",
            avatar: "TA",
            name: "طارق عبد الرحمن",
            role: "لاعب محترف وصانع محتوى",
            location: "سموحة، الإسكندرية",
            product: 'Samsung Odyssey OLED G9 49"',
          },
        ]
      : [
          {
            stars: 5,
            quote:
              "Received my Dell XPS 15 in under 30 hours in New Cairo. The courier patiently waited while I unboxed the sealed package, tested the OLED screen and ran the diagnostics before paying. Pristine quality and genuine warranty card inside.",
            avatar: "AE",
            name: "Eng. Ahmed El-Sayed",
            role: "Lead Software Architect",
            location: "New Cairo, Egypt",
            product: "Dell XPS 15 9530 OLED",
          },
          {
            stars: 5,
            quote:
              "Ordering a MacBook Pro M3 online seemed risky until I found TechXpress with their inspection-on-delivery policy. The machine was 100% factory sealed, verified on Apple's coverage site immediately, and serial matched the invoice.",
            avatar: "MK",
            name: "Mariam Khalil",
            role: "Creative Director & 3D Artist",
            location: "Maadi, Cairo",
            product: 'Apple MacBook Pro 16" M3 Max',
          },
          {
            stars: 5,
            quote:
              "The Odyssey OLED G9 monitor is monumental! Delivery to Alexandria was seamless and handled with extreme care. Customer support on WhatsApp answered all my questions regarding refresh rates and cables within 2 minutes.",
            avatar: "TA",
            name: "Tarek Abdel-Rahman",
            role: "Competitive Gamer & Streamer",
            location: "Smouha, Alexandria",
            product: 'Samsung Odyssey OLED G9 49"',
          },
        ];

  return (
    <section className="py-14 sm:py-20 bg-white" id="reviews" aria-label={t("reviews.badge")}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-amber-900 bg-amber-50 border border-amber-200/80 mb-2.5">
              {t("reviews.badge")}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-zinc-900 tracking-tight">
              {t("reviews.titlePrefix")} <span className="text-gradient-brand">{t("reviews.titleHighlight")}</span>
            </h2>
          </div>
          <p className="text-sm text-zinc-600 max-w-md leading-relaxed">{t("reviews.subtitle")}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-[#F7F6F2] border border-stone-200/90 hover:border-orange-300 hover:bg-white hover:shadow-[0_16px_36px_-14px_rgba(194,65,12,0.14)] hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(rev.stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                  ))}
                </div>
                <p className="text-sm text-zinc-700 leading-relaxed mb-6">"{rev.quote}"</p>
              </div>

              <div className="pt-4 border-t border-stone-200/80">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-700 to-amber-600 text-white font-extrabold text-xs flex items-center justify-center shrink-0 shadow-xs">
                    {rev.avatar}
                  </div>
                  <div className="min-w-0">
                    <div className="font-extrabold text-sm text-zinc-900 truncate">{rev.name}</div>
                    <div className="text-xs text-zinc-500 truncate">
                      {rev.role} · {rev.location}
                    </div>
                    <div className="text-[11px] font-semibold text-teal-800 truncate mt-0.5">
                      {t("reviews.purchased")} {rev.product}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
