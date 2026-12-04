import { useState, useRef, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Sparkles,
  Send,
  RotateCcw,
  ShoppingBag,
  Scale,
  CheckCircle2,
  Bot,
  User,
  Loader2,
  ArrowRight,
  ShieldCheck,
  MessageSquare,
} from "lucide-react";
import { useShop } from "../../context/ShopContext";
import { useLanguage } from "../../context/LanguageContext";
import { aiService } from "../../services/aiService";
import type { AiChatMessage, AiChatRecommendation } from "../../types/ai";
import type { ProductListItemDto } from "../../types/product";

interface MatchedProduct {
  product: ProductListItemDto;
  matchScore: number;
  reason: string;
  highlights: string[];
}

export default function RecommendationsPage() {
  const {
    products,
    compareList,
    addToCart,
    setIsCartOpen,
    openCheckoutWithProduct,
    toggleCompare,
    isComparing,
    sendDirectWhatsApp,
  } = useShop();

  const { t, language, isRTL } = useLanguage();
  const isAr = language === "ar";

  const initialGreeting = useMemo<AiChatMessage>(
    () => ({
      role: "model",
      text: isAr
        ? "أهلاً بك في TechXpress! أنا مستشارك الذكي المدعوم بـ Gemini AI. هسألك كام سؤال سريع علشان أرشح لك أنسب جهاز من المتجر. بتدور على جهاز لاستخدام إيه بشكل أساسي؟"
        : "Welcome to TechXpress! I'm your Gemini AI Hardware Advisor. I'll ask you a few quick questions to narrow down the best devices from our catalog. What will you primarily use this device for?",
    }),
    [isAr]
  );

  const initialQuickReplies = useMemo(
    () =>
      isAr
        ? [
            "البرمجة وهندسة البرمجيات",
            "المونتاج والتصميم 3D",
            "ألعاب AAA والرياضات الإلكترونية",
            "الدراسة والعمل اليومي",
          ]
        : [
            "Software Engineering & Coding",
            "Video Editing & 3D Design",
            "AAA Gaming & Esports",
            "University & Daily Productivity",
          ],
    [isAr]
  );

  const [messages, setMessages] = useState<AiChatMessage[]>([initialGreeting]);
  const [quickReplies, setQuickReplies] = useState<string[]>(initialQuickReplies);
  const [recommendations, setRecommendations] = useState<AiChatRecommendation[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [usedFallback, setUsedFallback] = useState(false);
  const messagesContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = messagesContainerRef.current;
    if (el) {
      el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    }
  }, [messages, isLoading]);

  const resetChat = () => {
    setMessages([initialGreeting]);
    setQuickReplies(initialQuickReplies);
    setRecommendations([]);
    setInput("");
    setUsedFallback(false);
  };

  const handleSend = async (textToSend?: string) => {
    const trimmed = (textToSend ?? input).trim();
    if (!trimmed || isLoading) return;

    if (trimmed === "ابدأ من جديد" || trimmed.toLowerCase() === "start over") {
      resetChat();
      return;
    }

    const userMsg: AiChatMessage = { role: "user", text: trimmed };
    const updatedHistory = [...messages, userMsg];
    setMessages(updatedHistory);
    if (!textToSend) setInput("");
    setIsLoading(true);

    try {
      const res = await aiService.chat(updatedHistory, language, products);
      setMessages((prev) => [...prev, { role: "model", text: res.reply }]);
      setQuickReplies(res.quickReplies ?? []);
      setUsedFallback(Boolean(res.usedFallback));
      if (res.recommendations && res.recommendations.length > 0) {
        setRecommendations(res.recommendations);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const matchedProducts = useMemo<MatchedProduct[]>(() => {
    if (recommendations.length === 0) return [];
    return recommendations
      .map((rec) => {
        const product = products.find((p) => p.id === rec.productId);
        if (!product) return null;
        return {
          product,
          matchScore: rec.matchScore,
          reason: rec.reason,
          highlights: rec.highlights ?? [],
        };
      })
      .filter((item): item is MatchedProduct => item !== null);
  }, [recommendations, products]);

  return (
    <div className="min-h-screen bg-[#F7F6F2] py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-zinc-500 mb-6">
          <Link to="/" className="hover:text-teal-700 transition-colors">
            {t("common.home")}
          </Link>
          <span>/</span>
          <span className="text-zinc-900 font-semibold">
            {isAr ? "مستشار الأجهزة الذكي (AI)" : "AI Device Advisor"}
          </span>
        </nav>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-stone-200 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 text-teal-800 border border-teal-200 text-xs font-bold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              {isAr ? "مدعوم بـ Gemini AI" : "Powered by Gemini AI"}
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 tracking-tight">
              {isAr ? "المستشار الذكي لاختيار جهازك" : "AI Hardware Advisor Chatbot"}
            </h1>
            <p className="text-sm text-zinc-500 mt-1">
              {isAr
                ? "تحدث مع المساعد الذكي وسيقوم بتصفية أفضل الأجهزة المتوفرة في المتجر حسب احتياجك وميزانيتك."
                : "Chat with our AI assistant to dynamically filter and match the best devices in our store for your needs."}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {compareList.length >= 2 && (
              <Link
                to="/compare"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl btn-gradient-primary text-xs font-bold shadow-xs transition-colors"
              >
                <Scale className="w-4 h-4" />
                {isAr
                  ? `قارن الأجهزة المختارة (${compareList.length})`
                  : `Compare Selected (${compareList.length})`}
              </Link>
            )}
            <button
              type="button"
              onClick={resetChat}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-stone-200 bg-white text-zinc-700 text-xs font-bold hover:bg-stone-100 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {isAr ? "محادثة جديدة" : "New Chat"}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Chatbot Panel */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-stone-200 shadow-xs overflow-hidden flex flex-col h-[620px]">
            {/* Chat Header */}
            <div className="px-5 py-4 bg-gradient-to-r from-teal-700 to-emerald-700 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-2xl bg-white/15 backdrop-blur flex items-center justify-center">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold leading-tight">
                    {isAr ? "مستشار TechXpress الذكي" : "TechXpress AI Advisor"}
                  </h2>
                  <p className="text-xs text-teal-100">
                    {usedFallback
                      ? isAr
                        ? "وضع التصفية الذكي المحلي"
                        : "Smart Local Filter Mode"
                      : isAr
                        ? "متصل بـ Gemini API"
                        : "Connected to Gemini API"}
                  </p>
                </div>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            </div>

            {/* Messages */}
            <div ref={messagesContainerRef} className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
              {messages.map((msg, idx) => {
                const isUser = msg.role === "user";
                return (
                  <div
                    key={idx}
                    className={`flex items-end gap-2.5 ${
                      isUser ? "flex-row-reverse" : "flex-row"
                    }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                        isUser
                          ? "bg-teal-700 text-white"
                          : "bg-stone-100 text-teal-700"
                      }`}
                    >
                      {isUser ? (
                        <User className="w-3.5 h-3.5" />
                      ) : (
                        <Sparkles className="w-3.5 h-3.5" />
                      )}
                    </div>
                    <div
                      className={`max-w-[82%] px-4 py-3 rounded-2xl text-sm sm:text-base leading-relaxed whitespace-pre-line ${
                        isUser
                          ? "bg-teal-700 text-white rounded-br-sm"
                          : "bg-stone-100 text-zinc-800 rounded-bl-sm"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex items-end gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-stone-100 text-teal-700 flex items-center justify-center shrink-0">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                  <div className="px-4 py-3 rounded-2xl bg-stone-100 text-zinc-500 text-sm flex items-center gap-2">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>{isAr ? "جاري التحليل والبحث في الكتالوج..." : "Analyzing catalog..."}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Replies */}
            {quickReplies.length > 0 && !isLoading && (
              <div className="px-4 pb-2 pt-1 flex flex-wrap gap-1.5 border-t border-stone-100 bg-[#F7F6F2]/70">
                {quickReplies.map((qr) => (
                  <button
                    key={qr}
                    type="button"
                    onClick={() => handleSend(qr)}
                    className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-white border border-teal-200 text-teal-800 hover:bg-teal-50 transition-colors cursor-pointer"
                  >
                    {qr}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="p-3 border-t border-stone-200 bg-white flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  isAr
                    ? "اكتب إجابتك أو سؤالك هنا..."
                    : "Type your answer or question..."
                }
                disabled={isLoading}
                className="flex-1 px-4 py-2.5 rounded-xl bg-stone-100 text-sm sm:text-base text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                aria-label={isAr ? "إرسال" : "Send"}
                className="p-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 disabled:opacity-50 text-white transition-colors cursor-pointer"
              >
                <Send className={`w-4 h-4 ${isRTL ? "rotate-180" : ""}`} />
              </button>
            </form>
          </div>

          {/* Right: Live Filtered Recommendations */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-zinc-900 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                {isAr ? "الأجهزة المرشحة لك من النظام" : "AI-Matched Devices from Store"}
              </h2>
              {matchedProducts.length > 0 && (
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700">
                  {matchedProducts.length}{" "}
                  {isAr ? "خيارات مطابقة" : "matches"}
                </span>
              )}
            </div>

            {matchedProducts.length === 0 ? (
              <div className="bg-white rounded-3xl border border-dashed border-stone-300 p-8 sm:p-12 text-center space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center mx-auto">
                  <Sparkles className="w-7 h-7" />
                </div>
                <h3 className="text-base font-bold text-zinc-900">
                  {isAr
                    ? "أجب على أسئلة المستشار لتصفية الأجهزة"
                    : "Answer the advisor's questions to filter devices"}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-500 max-w-md mx-auto">
                  {isAr
                    ? "اختر من الردود السريعة أو اكتب احتياجك وميزانيتك بحرية، وسيعرض الذكاء الاصطناعي أفضل الأجهزة المتاحة مع نسبة التطابق."
                    : "Pick from the quick replies or describe your needs and budget freely—the AI will surface the best matching hardware with match scores."}
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => sendDirectWhatsApp(null)}
                    className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 hover:text-emerald-700 cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" />
                    {isAr
                      ? "أو تواصل مع خبير بشري عبر واتساب"
                      : "Or chat with a human specialist on WhatsApp"}
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {matchedProducts.map(({ product, matchScore, reason, highlights }) => {
                  const comparing = isComparing(product.id);
                  return (
                    <div
                      key={product.id}
                      className="bg-white rounded-2xl border border-stone-200 p-4 flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2 mb-3">
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-emerald-50 text-emerald-700">
                            <Sparkles className="w-3 h-3" />
                            {matchScore}% {isAr ? "تطابق" : "Match"}
                          </span>
                          <span className="text-[11px] font-semibold text-zinc-400">
                            {product.brandName}
                          </span>
                        </div>

                        <Link
                          to={`/products/${product.id}`}
                          className="flex items-center gap-3 group mb-3"
                        >
                          <img
                            src={
                              product.primaryImageUrl ||
                              "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&auto=format&fit=crop&q=80"
                            }
                            alt={product.name}
                            className="w-20 h-20 object-cover rounded-xl bg-stone-100 shrink-0"
                          />
                          <div>
                            <h3 className="text-sm font-bold text-zinc-900 group-hover:text-teal-700 transition-colors line-clamp-2">
                              {product.name}
                            </h3>
                            <p className="text-xs font-extrabold text-teal-700 mt-1">
                              {product.finalPrice.toLocaleString()}{" "}
                              {isAr ? "ج.م" : "EGP"}
                            </p>
                          </div>
                        </Link>

                        <p className="text-xs text-zinc-600 leading-relaxed mb-3 bg-[#F7F6F2] p-2.5 rounded-xl">
                          {reason}
                        </p>

                        {highlights.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mb-4">
                            {highlights.slice(0, 3).map((h, i) => (
                              <span
                                key={i}
                                className="px-2 py-0.5 rounded-md bg-teal-50 text-teal-800 border border-teal-200 text-[10px] font-semibold"
                              >
                                {h}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="space-y-2 pt-2 border-t border-stone-100">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              addToCart(product, 1);
                              setIsCartOpen(true);
                            }}
                            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl btn-gradient-primary text-xs font-bold transition-colors cursor-pointer"
                          >
                            <ShoppingBag className="w-3.5 h-3.5" />
                            {isAr ? "أضف للسلة" : "Add to Cart"}
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleCompare(product.id)}
                            title={isAr ? "أضف للمقارنة" : "Add to Compare"}
                            className={`px-3 py-2 rounded-xl border text-xs font-bold inline-flex items-center gap-1 transition-colors cursor-pointer ${
                              comparing
                                ? "bg-teal-50 border-teal-500 text-teal-800"
                                : "border-stone-200 text-zinc-600 hover:bg-stone-100"
                            }`}
                          >
                            <Scale className="w-3.5 h-3.5" />
                            {comparing
                              ? isAr ? "مضاف" : "Added"
                              : isAr ? "قارن" : "Compare"}
                          </button>
                        </div>

                        <div className="flex items-center justify-between text-[11px]">
                          <button
                            type="button"
                            onClick={() => openCheckoutWithProduct(product)}
                            className="text-zinc-600 hover:text-teal-700 font-semibold inline-flex items-center gap-1 cursor-pointer"
                          >
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                            {isAr ? "شراء فوري" : "Instant Checkout"}
                          </button>
                          <Link
                            to={`/products/${product.id}`}
                            className="text-teal-700 font-semibold inline-flex items-center gap-0.5 hover:underline"
                          >
                            {isAr ? "التفاصيل" : "Details"}
                            <ArrowRight
                              className={`w-3 h-3 ${isRTL ? "rotate-180" : ""}`}
                            />
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
