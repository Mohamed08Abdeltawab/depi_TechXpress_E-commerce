import { ShieldCheck, Truck, Headphones, RefreshCw } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export default function GuaranteesSection() {
  const { language, isRTL } = useLanguage();
  const isAr = language === "ar";

  const items = [
    {
      icon: <ShieldCheck className="w-5 h-5 text-blue-600" />,
      title: isAr ? "دفع آمن 100%" : "Secure Payment",
      desc: isAr ? "بياناتك محمية ومشفرة بالكامل" : "Your data is safe with us",
    },
    {
      icon: <Truck className="w-5 h-5 text-blue-600" />,
      title: isAr ? "توصيل سريع" : "Fast Delivery",
      desc: isAr ? "استلم طلبك في أسرع وقت" : "Get your order quickly",
    },
    {
      icon: <Headphones className="w-5 h-5 text-blue-600" />,
      title: isAr ? "دعم فني 24/7" : "24/7 Support",
      desc: isAr ? "فريقنا متاح لمساعدتك دائماً" : "We're here to help",
    },
    {
      icon: <RefreshCw className="w-5 h-5 text-blue-600" />,
      title: isAr ? "استرجاع سهل" : "Easy Returns",
      desc: isAr ? "استبدال واسترجاع بدون تعقيد" : "Hassle-free returns",
    },
  ];

  return (
    <section
      className="py-10 sm:py-12 bg-white"
      id="guarantees"
      aria-label={isAr ? "لماذا تختار TechXpress؟" : "Why Choose TechXpress?"}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            {isAr ? "لماذا تختار TechXpress؟" : "Why Choose TechXpress?"}
            {isRTL ? "" : ""}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {isAr ? "رضاك هو أولويتنا القصوى" : "Your satisfaction is our priority"}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl p-4 sm:p-5 bg-[#F4F7FC] border border-[#E5ECF6] hover:border-blue-300 hover:bg-white hover:shadow-md hover:shadow-blue-900/5 transition-all duration-300 flex items-center gap-3.5 group"
            >
              <div className="w-11 h-11 rounded-full bg-[#E8F0FE] border border-blue-200/60 flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:bg-blue-600 group-hover:text-white transition-all">
                <span className="group-hover:[&>svg]:text-white transition-colors">
                  {item.icon}
                </span>
              </div>

              <div className="min-w-0">
                <h3 className="font-bold text-sm text-slate-900 leading-snug">{item.title}</h3>
                <p className="text-xs text-slate-500 mt-0.5 leading-snug">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
