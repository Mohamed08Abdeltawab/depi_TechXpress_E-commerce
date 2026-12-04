import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Mail, Lock, KeyRound, ArrowLeft, CheckCircle2, AlertCircle, Cpu, Copy } from "lucide-react";
import { authService } from "../../services/authService";
import { toast } from "sonner";
import { useLanguage } from "../../context/LanguageContext";

export default function ForgotPasswordPage() {
  const { t, language } = useLanguage();
  const isAr = language === "ar";
  const [step, setStep] = useState<"request" | "reset" | "done">("request");
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [devTokenHint, setDevTokenHint] = useState<string | null>(null);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRequest = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await authService.forgotPassword(email.trim());
      const returnedToken = res.resetToken || (res as { devResetToken?: string }).devResetToken;
      if (returnedToken) {
        setToken(returnedToken);
        setDevTokenHint(returnedToken);
      }
      toast.success(res.message || t("authForgot.resetGenerated"));
      setStep("reset");
    } catch (err: any) {
      setError(err?.response?.data?.message || t("authForgot.requestFailed"));
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (newPassword.length < 8) {
      setError(t("authForgot.errPass"));
      return;
    }
    if (newPassword !== confirmPassword) {
      setError(t("authForgot.errMatch"));
      return;
    }
    setLoading(true);
    try {
      await authService.resetPassword({
        email: email.trim(),
        token: token.trim(),
        newPassword,
      });
      toast.success(t("authForgot.updatedToast"));
      setStep("done");
    } catch (err: any) {
      setError(err?.response?.data?.message || t("authForgot.invalidToken"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#F7F6F2] py-12 px-4 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-tech-dots opacity-55 pointer-events-none" aria-hidden="true" />
      <div className="w-full max-w-md space-y-6 relative z-10">
        <div className="text-center">
          <Link to="/" className="inline-flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-2xl btn-gradient-primary flex items-center justify-center text-white">
              <Cpu className="w-6 h-6" />
            </div>
            <span className="text-2xl font-black text-zinc-900" dir="ltr">
              Tech<span className="text-blue-800">Xpress</span>
            </span>
          </Link>
          <h2 className="text-2xl font-black text-zinc-900">{t("authForgot.title")}</h2>
          <p className="text-xs text-zinc-500 mt-1">{t("authForgot.subtitle")}</p>
        </div>

        <div className="p-6 sm:p-8 rounded-3xl glass-surface">
          {error && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {step === "request" && (
            <form onSubmit={handleRequest} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-zinc-700 mb-1.5">{t("authForgot.accountEmail")}</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t("authForgot.emailPlaceholder")}
                    className="w-full h-11 pl-10 pr-4 rounded-xl border border-stone-200 text-sm bg-white"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full h-11 rounded-xl btn-gradient-primary font-bold text-sm cursor-pointer disabled:opacity-50"
              >
                {loading ? t("authForgot.generating") : t("authForgot.sendInstructions")}
              </button>
            </form>
          )}

          {step === "reset" && (
            <form onSubmit={handleReset} className="space-y-4">
              {devTokenHint && (
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-[11px] break-all">
                  <div className="flex items-start justify-between gap-2">
                    <div className="break-all">
                      <strong>{t("authForgot.devToken")}</strong>{" "}
                      <span className="font-mono select-all">{devTokenHint}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        void navigator.clipboard.writeText(devTokenHint);
                        toast.success(isAr ? "تم نسخ رمز الإعادة" : "Reset token copied");
                      }}
                      className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-200/70 hover:bg-amber-300/80 text-amber-950 font-bold text-[10px] transition-colors cursor-pointer"
                    >
                      <Copy className="w-3 h-3" />
                      <span>{isAr ? "نسخ" : "Copy"}</span>
                    </button>
                  </div>
                </div>
              )}
              <div>
                <label className="block text-xs font-bold text-zinc-700 mb-1.5">{t("authForgot.resetToken")}</label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={token}
                    disabled
                    className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-200 text-xs font-mono bg-slate-100 text-slate-600 cursor-not-allowed"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-zinc-700 mb-1.5">{t("authForgot.newPassword")}</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full h-11 pl-10 pr-4 rounded-xl border border-stone-200 text-sm bg-white"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-zinc-700 mb-1.5">{t("authForgot.confirmNewPassword")}</label>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full h-11 px-4 rounded-xl border border-stone-200 text-sm bg-white"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full h-11 rounded-xl btn-gradient-primary font-bold text-sm cursor-pointer disabled:opacity-50"
              >
                {loading ? t("authForgot.updating") : t("authForgot.resetPassword")}
              </button>
            </form>
          )}

          {step === "done" && (
            <div className="text-center space-y-4 py-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
              <p className="text-sm font-bold text-zinc-800">{t("authForgot.passwordUpdated")}</p>
              <Link
                to="/login"
                className="inline-flex items-center justify-center px-6 h-10 rounded-xl btn-gradient-primary text-xs font-bold"
              >
                Continue to Sign In
              </Link>
            </div>
          )}

          <div className="mt-5 pt-4 border-t border-stone-100 text-center">
            <Link to="/login" className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-blue-800">
              <ArrowLeft className="w-3.5 h-3.5" /> {t("authForgot.backSignIn")}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
