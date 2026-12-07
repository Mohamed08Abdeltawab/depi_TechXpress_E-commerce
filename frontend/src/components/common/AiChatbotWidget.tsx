import { useState, useRef, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Sparkles,
  X,
  Send,
  Loader2,
  Bot,
  RotateCcw,
  ShoppingBag,
  Scale,
  Maximize2,
} from "lucide-react";
import { useShop } from "../../context/ShopContext";
import { useLanguage } from "../../context/LanguageContext";
import { aiService } from "../../services/aiService";
import type { AiChatMessage, AiChatRecommendation } from "../../types/ai";

export default function AiChatbotWidget() {
  const { products, addToCart, setIsCartOpen, toggleCompare, isComparing } = useShop();
  const { language, isRTL } = useLanguage();
  const isAr = language === "ar";

  const [isOpen, setIsOpen] = useState(false);

  const initialGreeting = useMemo<AiChatMessage>(
    () => ({
      role: "model",
      text: isAr
        ? "أهلاً بك! أنا مساعد TechXpress الذكي (Gemini AI). قولي بتدور على جهاز لإيه وهساعدك تصفي أفضل الخيارات!"
        : "Hi! I'm TechXpress AI Advisor (Gemini). Tell me what you need a device for and I'll filter the best options!",
    }),
    [isAr]
  );

  const initialQuickReplies = useMemo(
    () =>
      isAr
        ? ["لابتوب للبرمجة", "موبايل كاميرا قوية", "لابتوب ألعاب", "شاشة احترافية"]
        : ["Laptop for coding", "Flagship phone", "Gaming laptop", "Pro monitor"],
    [isAr]
  );

  const [messages, setMessages] = useState<AiChatMessage[]>([initialGreeting]);
  const [quickReplies, setQuickReplies] = useState<string[]>(initialQuickReplies);
  const [recommendations, setRecommendations] = useState<AiChatRecommendation[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesContainerRef = useRef<HTMLDivElement | null>(null);
  const widgetPosition = isOpen
    ? `inset-x-2 top-[calc(env(safe-area-inset-top)+0.5rem)] bottom-[calc(env(safe-area-inset-bottom)+5rem)] md:inset-x-auto md:top-auto md:bottom-20 ${
        isRTL ? "md:left-6 md:right-auto" : "md:right-6 md:left-auto"
      }`
    : `bottom-32 md:bottom-20 ${isRTL ? "left-4 sm:left-6" : "right-4 sm:right-6"}`;

  useEffect(() => {
    const el = messagesContainerRef.current;
    if (isOpen && el) {
      el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    }
  }, [messages, isLoading, isOpen]);

  const resetChat = () => {
    setMessages([initialGreeting]);
    setQuickReplies(initialQuickReplies);
    setRecommendations([]);
    setInput("");
  };

  const handleSend = async (textToSend?: string) => {
    const trimmed = (textToSend ?? input).trim();
    if (!trimmed || isLoading) return;

    if (trimmed === "ابدأ من جديد" || trimmed.toLowerCase() === "start over") {
      resetChat();
      return;
    }

    const updated = [...messages, { role: "user" as const, text: trimmed }];
    setMessages(updated);
    if (!textToSend) setInput("");
    setIsLoading(true);

    try {
      const res = await aiService.chat(updated, language, products);
      setMessages((prev) => [...prev, { role: "model", text: res.reply }]);
      setQuickReplies(res.quickReplies ?? []);
      if (res.recommendations?.length) {
        setRecommendations(res.recommendations);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const matchedProducts = useMemo(
    () =>
      recommendations
        .map((r) => {
          const p = products.find((prod) => prod.id === r.productId);
          return p ? { ...r, product: p } : null;
        })
        .filter((x): x is AiChatRecommendation & { product: (typeof products)[number] } => x !== null),
    [recommendations, products]
  );

  return (
    <div className={`fixed z-50 ${widgetPosition}`}>
      {isOpen ? (
        <div className="w-full h-full md:w-96 md:h-[520px] md:max-h-[80vh] bg-white rounded-2xl md:rounded-3xl border border-stone-200 shadow-2xl flex flex-col overflow-hidden">
          {/* Header */}
          <div className="shrink-0 px-4 py-3 bg-gradient-to-r from-teal-700 to-emerald-700 text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-white/15 flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <div className="text-sm font-extrabold">
                  {isAr ? "مساعد TechXpress الذكي" : "TechXpress AI Advisor"}
                </div>
                <div className="text-xs text-teal-100">Gemini AI</div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Link
                to="/recommendations"
                onClick={() => setIsOpen(false)}
                title={isAr ? "فتح الصفحة الكاملة" : "Expand to full page"}
                className="p-1.5 rounded-lg hover:bg-white/15 transition-colors"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </Link>
              <button
                type="button"
                onClick={resetChat}
                title={isAr ? "محادثة جديدة" : "New chat"}
                className="p-1.5 rounded-lg hover:bg-white/15 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close AI chat"
                className="p-1.5 rounded-lg hover:bg-white/15 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div ref={messagesContainerRef} className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-3.5 space-y-3">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    m.role === "user"
                      ? "bg-teal-700 text-white rounded-br-sm"
                      : "bg-[#F7F6F2] text-zinc-800 rounded-bl-sm"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {matchedProducts.length > 0 && (
              <div className="space-y-2 pt-1">
                {matchedProducts.slice(0, 3).map(({ product, matchScore, reason }) => (
                  <div
                    key={product.id}
                    className="p-2.5 rounded-2xl border border-teal-200/80 bg-teal-50/50 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Link
                        to={`/products/${product.id}`}
                        onClick={() => setIsOpen(false)}
                        className="text-xs font-bold text-zinc-900 hover:text-blue-800 line-clamp-1"
                      >
                        {product.name}
                      </Link>
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 shrink-0">
                        {matchScore}%
                      </span>
                    </div>
                    <p className="text-[11px] text-zinc-600 line-clamp-2">{reason}</p>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-xs font-extrabold text-blue-800 tabular-nums">
                        {product.finalPrice.toLocaleString()} {isAr ? "ج.م" : "EGP"}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => toggleCompare(product.id)}
                          className={`px-2 py-1 rounded-lg text-[10px] font-bold border cursor-pointer ${
                            isComparing(product.id)
                              ? "bg-teal-700 border-teal-700 text-white"
                              : "border-stone-200 bg-white text-zinc-600"
                          }`}
                        >
                          <Scale className="w-3 h-3 inline mr-0.5" />
                          {isAr ? "قارن" : "Compare"}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            addToCart(product, 1);
                            setIsCartOpen(true);
                          }}
                          className="px-2 py-1 rounded-lg bg-blue-800 hover:bg-blue-900 text-white text-[10px] font-bold cursor-pointer"
                        >
                          <ShoppingBag className="w-3 h-3 inline mr-0.5" />
                          {isAr ? "أضف" : "Add"}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {isLoading && (
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-teal-700" />
                <span>{isAr ? "جاري التفكير..." : "Thinking..."}</span>
              </div>
            )}
          </div>

          {/* Quick Replies */}
          {quickReplies.length > 0 && !isLoading && (
            <div className="shrink-0 max-h-20 overflow-y-auto px-3 py-1.5 flex flex-nowrap md:flex-wrap gap-1 overflow-x-auto border-t border-stone-100 bg-[#F7F6F2]">
              {quickReplies.map((qr) => (
                <button
                  key={qr}
                  type="button"
                  onClick={() => handleSend(qr)}
                  className="shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold bg-white border border-teal-200 text-teal-800 hover:bg-teal-50 cursor-pointer"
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
            className="shrink-0 p-2.5 border-t border-stone-200 flex items-center gap-2 bg-white"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={isAr ? "اكتب سؤالك..." : "Ask anything..."}
              disabled={isLoading}
              className="flex-1 px-3.5 py-2 rounded-xl bg-stone-100 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="p-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 disabled:opacity-50 text-white cursor-pointer"
            >
              <Send className={`w-3.5 h-3.5 ${isRTL ? "rotate-180" : ""}`} />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="group flex items-center gap-2.5 px-4 py-3 rounded-full bg-teal-700 hover:bg-teal-800 text-white shadow-lg shadow-teal-900/20 hover:scale-[1.03] active:scale-[0.985] transition-all cursor-pointer"
        >
          <Sparkles className="w-5 h-5" />
          <span className="text-xs font-extrabold hidden sm:inline">{isAr ? "مستشار AI" : "AI Advisor"}</span>
        </button>
      )}
    </div>
  );
}
