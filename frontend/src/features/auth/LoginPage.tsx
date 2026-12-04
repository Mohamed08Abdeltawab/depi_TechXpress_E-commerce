import { useState, type FormEvent } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowRight,
  AlertCircle,
  Cpu
} from "lucide-react";
import { authService } from "../../services/authService";
import { useShop } from "../../context/ShopContext";
import { useLanguage } from "../../context/LanguageContext";

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { refreshUser } = useShop();
  const { t, isRTL } = useLanguage();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const from = (location.state as { from?: { pathname?: string } })?.from?.pathname || "/profile";

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!email.trim() || !password) {
      setErrorMsg(t("auth.errEmptyCreds"));
      return;
    }

    setIsLoading(true);

    try {
      const res = await authService.login({
        email: email.trim(),
        password
      });

      await refreshUser();

      if (res.user?.roles?.some((r) => r !== "Customer")) {
        navigate("/admin");
      } else {
        navigate(from);
      }
    } catch (err: any) {
      if (err?.response?.data?.message) {
        setErrorMsg(err.response.data.message);
      } else if (err?.response?.data?.errors) {
        const errorValues = Object.values(err.response.data.errors).flat();
        setErrorMsg(errorValues.join(" "));
      } else if (err?.response?.status === 401) {
        setErrorMsg(t("auth.errInvalidCreds"));
      } else if (err?.code === "ERR_NETWORK") {
        setErrorMsg("Unable to connect to TechXpress backend server.");
      } else {
        setErrorMsg(err?.message || t("auth.errInvalidCreds"));
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#F7F6F2] py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-tech-dots opacity-55 pointer-events-none" aria-hidden="true" />
      <div className="w-full max-w-md space-y-8 relative z-10">
        <div className="text-center">
          <Link to="/" className="inline-flex items-center gap-2 mb-4 group">
            <div className="w-10 h-10 rounded-2xl btn-gradient-primary flex items-center justify-center text-white shadow-md shadow-orange-700/25 group-hover:scale-105 transition-transform">
              <Cpu className="w-6 h-6" />
            </div>
            <span className="text-2xl font-black text-zinc-900 tracking-tight" dir="ltr">
              Tech<span className="text-orange-700">Xpress</span>
            </span>
          </Link>

          <h2 className="text-2xl sm:text-3xl font-black text-zinc-900 tracking-tight">
            {t("auth.signInTitle")}
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500 mt-2">
            {t("auth.signInSubtitle")}
          </p>
        </div>

        <div className="p-6 sm:p-8 rounded-3xl glass-surface">
          {errorMsg && (
            <div className="mb-5 p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1.5">
                {t("auth.workEmail")}
              </label>
              <div className="relative">
                <Mail className={`w-4 h-4 text-zinc-400 absolute ${isRTL ? "right-3.5" : "left-3.5"} top-1/2 -translate-y-1/2`} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className={`w-full h-11 ${isRTL ? "pr-10 pl-4" : "pl-10 pr-4"} rounded-xl border border-stone-200 focus:outline-none focus:border-orange-600 text-xs sm:text-sm font-medium`}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-zinc-700">
                  {t("auth.password")}
                </label>
                <span className="text-[11px] font-semibold text-zinc-400">
                  {t("auth.minChars")}
                </span>
              </div>
              <div className="relative">
                <Lock className={`w-4 h-4 text-zinc-400 absolute ${isRTL ? "right-3.5" : "left-3.5"} top-1/2 -translate-y-1/2`} />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-11 px-10 rounded-xl border border-stone-200 focus:outline-none focus:border-orange-600 text-xs sm:text-sm font-medium"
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

            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded text-orange-700 focus:ring-orange-500"
                />
                <span className="text-zinc-600 font-medium">{t("auth.keepSignedIn")}</span>
              </label>
              <Link to="/forgot-password" className="font-bold text-orange-700 hover:underline">
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-11 rounded-xl btn-gradient-primary font-extrabold text-xs sm:text-sm shadow-md shadow-orange-700/20 transition-all cursor-pointer flex items-center justify-center gap-2 active:scale-95 disabled:bg-zinc-400"
            >
              {isLoading ? (
                <span className="inline-flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  {t("auth.authenticating")}
                </span>
              ) : (
                <>
                  <span>{t("common.signIn")}</span>
                  <ArrowRight className={`w-4 h-4 ${isRTL ? "rotate-180" : ""}`} />
                </>
              )}
            </button>
          </form>

          {import.meta.env.DEV && (
            <div className="mt-6 pt-5 border-t border-stone-100 space-y-2.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 text-center">
                {isRTL ? "حسابات تجريبية (وضع التطوير فقط)" : "Quick Dev Login (Development Only)"}
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEmail("admin@techxpress.com");
                    setPassword("Admin12345!");
                  }}
                  className="p-2.5 rounded-xl border border-orange-200 bg-orange-50/60 hover:bg-orange-100/80 text-start transition-colors cursor-pointer"
                >
                  <div className="text-xs font-black text-orange-700">
                    {isRTL ? "حساب الأدمن" : "Admin Account"}
                  </div>
                  <div className="text-[10px] text-zinc-500 font-mono truncate">admin@techxpress.com</div>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEmail("customer@techxpress.com");
                    setPassword("Customer123!");
                  }}
                  className="p-2.5 rounded-xl border border-emerald-200 bg-emerald-50/60 hover:bg-emerald-100 text-start transition-colors cursor-pointer"
                >
                  <div className="text-xs font-black text-emerald-700">
                    {isRTL ? "حساب المستخدم" : "Customer Account"}
                  </div>
                  <div className="text-[10px] text-zinc-500 font-mono truncate">customer@techxpress.com</div>
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="text-center text-xs text-zinc-500">
          <span>{t("auth.noAccount")} </span>
          <Link
            to="/register"
            className="font-bold text-orange-700 hover:text-orange-700 underline"
          >
            {t("auth.createAccount")}
          </Link>
        </div>
      </div>
    </div>
  );
}
