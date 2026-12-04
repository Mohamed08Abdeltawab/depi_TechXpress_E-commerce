import { MessageSquare, Cpu, CheckCircle2, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { useShop } from "../../context/ShopContext";
import { useLanguage } from "../../context/LanguageContext";

export default function TechConciergeSection() {
  const { sendDirectWhatsApp } = useShop();
  const { t, language } = useLanguage();
  const isAr = language === "ar";

  return (
    <section className="py-14 sm:py-20 bg-white border-t border-stone-200/80" id="tech-concierge">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-zinc-950 text-white border border-zinc-800 p-6 sm:p-10 lg:p-12 shadow-[0_24px_60px_-18px_rgba(9,9,11,0.38)]">
          <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-teal-500/15 blur-3xl pointer-events-none" aria-hidden="true" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-orange-600/15 blur-3xl pointer-events-none" aria-hidden="true" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Left Text */}
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-zinc-900 text-teal-400 border border-zinc-700">
                <Cpu className="w-3.5 h-3.5" /> {t("concierge.badge")}
              </span>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight leading-tight">
                {t("concierge.title1")}
                <br />
                <span className="text-gradient-brand">{t("concierge.title2")}</span>
              </h2>

              <p className="text-sm text-zinc-300 max-w-2xl leading-relaxed">{t("concierge.desc")}</p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs sm:text-sm font-semibold text-zinc-200">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{t("concierge.feat1")}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{t("concierge.feat2")}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{t("concierge.feat3")}</span>
                </div>
              </div>
            </div>

            {/* Right Action Buttons */}
            <div className="lg:col-span-4 flex flex-col items-stretch lg:items-end justify-center gap-3">
              <Link
                to="/recommendations"
                className="inline-flex items-center justify-center gap-2.5 px-7 h-12 rounded-full bg-teal-600 hover:bg-teal-500 text-white font-bold text-sm shadow-sm transition-all active:scale-[0.985]"
              >
                <Sparkles className="w-4 h-4" />
                <span>{isAr ? "تحدث مع مستشار Gemini AI" : "Chat with Gemini AI Advisor"}</span>
              </Link>
              <button
                type="button"
                onClick={() => sendDirectWhatsApp(null)}
                className="inline-flex items-center justify-center gap-2.5 px-6 h-11 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shadow-xs transition-all cursor-pointer active:scale-[0.985]"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>{t("concierge.cta")}</span>
              </button>
              <span className="text-xs text-zinc-400 mt-1 text-center lg:text-end">{t("concierge.hours")}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
