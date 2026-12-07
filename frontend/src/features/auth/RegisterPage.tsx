import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Lock,
  Mail,
  User,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  Cpu,
  CheckCircle2
} from "lucide-react";
import { authService } from "../../services/authService";
import { useShop } from "../../context/ShopContext";
import { useLanguage } from "../../context/LanguageContext";

export default function RegisterPage() {
  const navigate = useNavigate();
  const { refreshUser } = useShop();
  const { t, isRTL } = useLanguage();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(true);

  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleRegister = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!fullName.trim()) {
      setErrorMsg(t("auth.errFullName"));
      return;
    }

    if (!email.trim()) {
      setErrorMsg(t("auth.errValidEmail"));
      return;
    }

    if (password.length < 8 || !/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/\d/.test(password)) {
      setErrorMsg(
        isRTL
          ? "كلمة المرور يجب أن تكون 8 أحرف على الأقل وتحتوي على حرف كبير (A-Z) وحرف صغير (a-z) ورقم (0-9)."
          : "Password must be at least 8 characters and include an uppercase letter (A-Z), a lowercase letter (a-z), and a digit (0-9)."
      );
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg(t("auth.errPassMatch"));
      return;
    }

    if (!agreedToTerms) {
      setErrorMsg(t("auth.errAgreeTerms"));
      return;
    }

    setIsLoading(true);

    try {
      await authService.register({
        fullName: fullName.trim(),
        email: email.trim(),
        password
      });

      refreshUser();
      navigate("/profile");
    } catch (err: any) {
      const apiErrors = err?.response?.data?.errors;
      const errorValues = apiErrors
        ? Object.values(apiErrors).flat().filter((v): v is string => typeof v === "string" && v.trim().length > 0)
        : [];

      if (errorValues.length > 0) {
        setErrorMsg(errorValues.join(" "));
      } else if (err?.response?.data?.message) {
        setErrorMsg(err.response.data.message);
      } else if (err?.code === "ERR_NETWORK") {
        setErrorMsg(
          isRTL
            ? "تعذر الاتصال بالخادم. يرجى المحاولة مرة أخرى لاحقاً."
            : "Unable to connect to TechXpress server. Please try again later."
        );
      } else {
        setErrorMsg(err?.message || "Registration failed. Please check your data.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#F7F6F2] py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-tech-dots opacity-55 pointer-events-none" aria-hidden="true" />
      <div className="w-full max-w-md space-y-8 relative z-10">
        {/* Brand header */}
        <div className="text-center">
          <Link to="/" className="inline-flex items-center gap-2 mb-4 group">
            <div className="w-10 h-10 rounded-2xl btn-gradient-primary flex items-center justify-center text-white shadow-md shadow-blue-800/25 group-hover:scale-105 transition-transform">
              <Cpu className="w-6 h-6" />
            </div>
            <span className="text-2xl font-black text-zinc-900 tracking-tight" dir="ltr">
              Tech<span className="text-blue-800">Xpress</span>
            </span>
          </Link>

          <h2 className="text-2xl sm:text-3xl font-black text-zinc-900 tracking-tight">
            {t("auth.createTitle")}
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500 mt-2">
            {t("auth.createSubtitle")}
          </p>
        </div>

        {/* Register Card */}
        <div className="p-6 sm:p-8 rounded-3xl glass-surface">
          {errorMsg && (
            <div className="mb-5 p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1.5">
                {t("auth.fullLegalName")} <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <User className={`w-4 h-4 text-zinc-400 absolute ${isRTL ? "right-3.5" : "left-3.5"} top-1/2 -translate-y-1/2`} />
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={t("checkoutModal.fullNamePlaceholder")}
                  className={`w-full h-11 ${isRTL ? "pr-10 pl-4" : "pl-10 pr-4"} rounded-xl border border-stone-200 focus:outline-none focus:border-blue-700 text-xs sm:text-sm font-medium`}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1.5">
                {t("auth.emailAddress")} <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Mail className={`w-4 h-4 text-zinc-400 absolute ${isRTL ? "right-3.5" : "left-3.5"} top-1/2 -translate-y-1/2`} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tarek@company.com"
                  className={`w-full h-11 ${isRTL ? "pr-10 pl-4" : "pl-10 pr-4"} rounded-xl border border-stone-200 focus:outline-none focus:border-blue-700 text-xs sm:text-sm font-medium`}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1.5">
                {t("auth.passwordMin")} <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Lock className={`w-4 h-4 text-zinc-400 absolute ${isRTL ? "right-3.5" : "left-3.5"} top-1/2 -translate-y-1/2`} />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-11 px-10 rounded-xl border border-stone-200 focus:outline-none focus:border-blue-700 text-xs sm:text-sm font-medium"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className={`text-zinc-400 hover:text-zinc-600 absolute ${isRTL ? "left-3.5" : "right-3.5"} top-1/2 -translate-y-1/2 cursor-pointer`}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1.5">
                {t("auth.confirmPassword")} <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Lock className={`w-4 h-4 text-zinc-400 absolute ${isRTL ? "right-3.5" : "left-3.5"} top-1/2 -translate-y-1/2`} />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`w-full h-11 ${isRTL ? "pr-10 pl-4" : "pl-10 pr-4"} rounded-xl border border-stone-200 focus:outline-none focus:border-blue-700 text-xs sm:text-sm font-medium`}
                />
              </div>
            </div>

            <div className="pt-1">
              <label className="flex items-start gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  className="mt-0.5 rounded text-blue-800 focus:ring-blue-700"
                />
                <span className="text-[11px] text-zinc-600 leading-relaxed">
                  {t("auth.agreeTerms")}
                </span>
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-11 rounded-xl btn-gradient-primary font-extrabold text-xs sm:text-sm shadow-md shadow-blue-800/20 transition-all cursor-pointer flex items-center justify-center gap-2 active:scale-95 disabled:bg-zinc-400 mt-2"
            >
              {isLoading ? (
                <span className="inline-flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  {t("auth.creatingAccount")}
                </span>
              ) : (
                <>
                  <span>{t("auth.createAccount")}</span>
                  <ArrowRight className={`w-4 h-4 ${isRTL ? "rotate-180" : ""}`} />
                </>
              )}
            </button>
          </form>

          {/* Guarantees */}
          <div className="mt-6 pt-6 border-t border-stone-100 flex items-center justify-center gap-4 text-[11px] text-zinc-500">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>{t("auth.officialWarranties")}</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-800" />
              <span>{t("auth.14DayReturn")}</span>
            </span>
          </div>
        </div>

        {/* Footer link to Login */}
        <div className="text-center text-xs text-zinc-500">
          <span>{t("auth.alreadyAccount")} </span>
          <Link
            to="/login"
            className="font-bold text-blue-800 hover:text-blue-800 underline"
          >
            {t("common.signIn")}
          </Link>
        </div>
      </div>
    </div>
  );
}
