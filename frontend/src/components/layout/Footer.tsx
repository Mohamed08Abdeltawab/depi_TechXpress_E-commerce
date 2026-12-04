import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, ArrowUp } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { toast } from "sonner";

export default function Footer() {
  const { language, isRTL } = useLanguage();
  const isAr = language === "ar";
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      toast.error(isAr ? "يرجى إدخال بريد إلكتروني صحيح" : "Please enter a valid email address.");
      return;
    }
    toast.success(
      isAr
        ? "تم الاشتراك في النشرة البريدية بنجاح!"
        : "Subscribed! You'll receive the latest deals and updates."
    );
    setEmail("");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#0B1221] text-slate-300 pt-12 pb-20 md:pb-8 border-t border-slate-800/80" id="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-slate-800/90">
          {/* Column 1: Brand & Socials */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5 group">
              <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-[#172554] to-[#475569] text-white shadow-sm shadow-[#172554]/30">
                <ShoppingBag className="w-4 h-4" />
              </span>
              <span className="flex flex-col">
                <span className="font-extrabold text-base text-white tracking-tight leading-none" dir="ltr">
                  TechXpress
                </span>
                <span className="text-[10px] font-medium text-slate-400 mt-0.5">
                  {isAr ? "تكنولوجيا ذكية. حياة أفضل." : "Smart Tech. Better Life."}
                </span>
              </span>
            </Link>

            <p className="text-xs leading-relaxed text-slate-400 max-w-xs">
              {isAr
                ? "متجرك المتكامل لأحدث الإلكترونيات والتكنولوجيا."
                : "Your one-stop shop for the latest technology and electronics."}
            </p>

            {/* Social Circular Icons */}
            <div className="flex items-center gap-2 pt-1">
              <a
                href="#footer"
                aria-label="Facebook"
                className="w-8 h-8 rounded-full bg-slate-800/90 hover:bg-blue-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors text-xs font-bold"
              >
                f
              </a>
              <a
                href="#footer"
                aria-label="X"
                className="w-8 h-8 rounded-full bg-slate-800/90 hover:bg-blue-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors text-xs font-bold"
              >
                𝕏
              </a>
              <a
                href="#footer"
                aria-label="YouTube"
                className="w-8 h-8 rounded-full bg-slate-800/90 hover:bg-blue-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
                </svg>
              </a>
              <a
                href="#footer"
                aria-label="Instagram"
                className="w-8 h-8 rounded-full bg-slate-800/90 hover:bg-blue-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="#footer"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-full bg-slate-800/90 hover:bg-blue-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors text-[11px] font-bold"
              >
                in
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-bold text-xs text-white mb-4">
              {isAr ? "روابط سريعة" : "Quick Links"}
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link to="/" className="hover:text-blue-400 transition-colors">
                  {isAr ? "الرئيسية" : "Home"}
                </Link>
              </li>
              <li>
                <a href="#guarantees" className="hover:text-blue-400 transition-colors">
                  {isAr ? "من نحن" : "About Us"}
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/201065712366"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-400 transition-colors"
                >
                  {isAr ? "تواصل معنا" : "Contact Us"}
                </a>
              </li>
              <li>
                <Link to="/recommendations" className="hover:text-blue-400 transition-colors">
                  {isAr ? "الأسئلة الشائعة" : "FAQs"}
                </Link>
              </li>
              <li>
                <Link to="/orders/track" className="hover:text-blue-400 transition-colors">
                  {isAr ? "معلومات الشحن" : "Shipping Info"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Categories */}
          <div className="lg:col-span-2">
            <h3 className="font-bold text-xs text-white mb-4">
              {isAr ? "الأقسام" : "Categories"}
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link to="/products?categoryId=1" className="hover:text-blue-400 transition-colors">
                  {isAr ? "لابتوبات" : "Laptops"}
                </Link>
              </li>
              <li>
                <Link to="/products?categoryId=2" className="hover:text-blue-400 transition-colors">
                  {isAr ? "موبايلات" : "Mobiles"}
                </Link>
              </li>
              <li>
                <Link to="/products?categoryId=6" className="hover:text-blue-400 transition-colors">
                  {isAr ? "إكسسوارات" : "Accessories"}
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-blue-400 transition-colors">
                  {isAr ? "إلكترونيات" : "Electronics"}
                </Link>
              </li>
              <li>
                <Link to="/products?sortBy=popularity" className="hover:text-blue-400 transition-colors">
                  {isAr ? "العروض" : "Deals"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Subscribe to Newsletter */}
          <div className="lg:col-span-4">
            <h3 className="font-bold text-xs text-white mb-1.5">
              {isAr ? "اشترك في نشرتنا البريدية" : "Subscribe to Our Newsletter"}
            </h3>
            <p className="text-xs text-slate-400 mb-3.5">
              {isAr ? "احصل على أحدث العروض والتحديثات." : "Get the latest deals and updates."}
            </p>
            <form onSubmit={handleSubscribe} className="flex items-center gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={isAr ? "أدخل بريدك الإلكتروني" : "Enter your email address"}
                aria-label={isAr ? "البريد الإلكتروني" : "Email address"}
                className="flex-1 min-w-0 h-10 px-3.5 rounded-lg bg-white text-slate-900 placeholder:text-slate-400 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="h-10 px-4 rounded-lg bg-gradient-to-r from-[#172554] to-[#475569] hover:brightness-110 text-white font-bold text-xs transition-all shrink-0 cursor-pointer"
              >
                {isAr ? "اشتراك" : "Subscribe"}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-400">
          <div>
            © {new Date().getFullYear()} TechXpress. {isAr ? "جميع الحقوق محفوظة." : "All rights reserved."}
          </div>

          <div className="flex items-center gap-3 text-slate-400">
            <a href="#guarantees" className="hover:text-white transition-colors">
              {isAr ? "سياسة الخصوصية" : "Privacy Policy"}
            </a>
            <span className="text-slate-600">|</span>
            <a href="#guarantees" className="hover:text-white transition-colors">
              {isAr ? "شروط الخدمة" : "Terms of Service"}
            </a>
            <span className="text-slate-600">|</span>
            <Link to="/orders/track" className="hover:text-white transition-colors">
              {isAr ? "المساعدة" : "Help"}
            </Link>
          </div>
        </div>
      </div>

      {/* Floating Scroll-to-Top Blue Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label={isAr ? "العودة للأعلى" : "Scroll to top"}
        title={isAr ? "العودة للأعلى" : "Back to top"}
        className={`fixed bottom-20 md:bottom-6 ${
          isRTL ? "left-4 sm:left-6" : "right-4 sm:right-6"
        } z-30 w-10 h-10 rounded-full bg-gradient-to-br from-[#172554] to-[#475569] hover:brightness-110 text-white shadow-lg shadow-[#172554]/30 flex items-center justify-center transition-all hover:scale-105 cursor-pointer`}
      >
        <ArrowUp className="w-4 h-4" />
      </button>
    </footer>
  );
}
