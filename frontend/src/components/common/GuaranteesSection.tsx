import { ShieldCheck, Eye, Truck, RefreshCw } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export default function GuaranteesSection() {
  const { t, isRTL } = useLanguage();

  const items = [
    {
      num: "01",
      icon: <ShieldCheck className="w-6 h-6 text-orange-700" />,
      wellClass: "bg-orange-50 border-orange-200/70",
      title: t("guarantees.1.title"),
      desc: t("guarantees.1.desc"),
    },
    {
      num: "02",
      icon: <Eye className="w-6 h-6 text-teal-700" />,
      wellClass: "bg-teal-50 border-teal-200/70",
      title: t("guarantees.2.title"),
      desc: t("guarantees.2.desc"),
    },
    {
      num: "03",
      icon: <Truck className="w-6 h-6 text-emerald-700" />,
      wellClass: "bg-emerald-50 border-emerald-200/70",
      title: t("guarantees.3.title"),
      desc: t("guarantees.3.desc"),
    },
    {
      num: "04",
      icon: <RefreshCw className="w-6 h-6 text-amber-700" />,
      wellClass: "bg-amber-50 border-amber-200/70",
      title: t("guarantees.4.title"),
      desc: t("guarantees.4.desc"),
    },
  ];

  return (
    <section
      className="py-14 sm:py-20 bg-[#F7F6F2] border-y border-stone-200/90"
      id="guarantees"
      aria-label={t("guarantees.badge")}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 space-y-2.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-orange-800 bg-orange-50 border border-orange-200/80">
            {t("guarantees.badge")}
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-zinc-900 tracking-tight">
            {t("guarantees.titlePrefix")} <span className="text-gradient-brand">TechXpress</span>
            {isRTL ? "؟" : "?"}
          </h2>
          <p className="text-sm text-zinc-600 leading-relaxed">{t("guarantees.subtitle")}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="relative overflow-hidden rounded-2xl p-6 bg-white border border-stone-200/90 shadow-[0_2px_12px_rgba(24,24,27,0.03)] hover:border-orange-300 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_-14px_rgba(194,65,12,0.16)] group flex flex-col"
            >
              <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-orange-600 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity" />

              <span
                className={`absolute top-5 ${
                  isRTL ? "left-5" : "right-5"
                } font-black font-mono text-xl text-stone-300 group-hover:text-orange-200 transition-colors tabular-nums`}
              >
                {item.num}
              </span>

              <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center mb-4 group-hover:scale-105 transition-transform ${item.wellClass}`}>
                {item.icon}
              </div>

              <h3 className="font-extrabold text-base text-zinc-900 mb-2">{item.title}</h3>

              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
