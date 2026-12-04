import { Link } from "react-router-dom";
import { Cpu, ArrowRight, ShoppingBag } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export default function NotFoundPage() {
  const { t, isRTL } = useLanguage();

  return (
    <div className="min-h-screen bg-[#F7F6F2] flex flex-col items-center justify-center p-4 sm:p-6 text-center">
      <div className="w-20 h-20 rounded-3xl bg-orange-50 border border-orange-200/80 text-orange-700 flex items-center justify-center mx-auto mb-6 shadow-xs">
        <Cpu className="w-10 h-10" />
      </div>

      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold mb-3">
        <span>{t("notFound.badge")}</span>
      </div>

      <h1 className="text-3xl sm:text-5xl font-black text-zinc-900 tracking-tight mb-2">
        {t("notFound.title")}
      </h1>

      <p className="text-xs sm:text-sm text-zinc-600 max-w-md mx-auto mb-8 leading-relaxed">
        {t("notFound.desc")}
      </p>

      <div className="flex items-center justify-center gap-3 flex-wrap">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 h-11 rounded-xl btn-gradient-primary text-xs font-bold"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>{t("notFound.returnHome")}</span>
        </Link>

        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-6 h-11 rounded-xl border border-stone-300 bg-white hover:bg-[#EFECE6] text-zinc-800 text-xs font-bold transition-colors"
        >
          <span>{t("notFound.browseAll")}</span>
          <ArrowRight className={`w-4 h-4 ${isRTL ? "rotate-180" : ""}`} />
        </Link>
      </div>
    </div>
  );
}
