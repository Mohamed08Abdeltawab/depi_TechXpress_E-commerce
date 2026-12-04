import { useState } from "react";
import {
  ShieldCheck,
  Eye,
  Truck,
  Zap,
  CreditCard,
  RefreshCw,
  PackageCheck,
  MessageSquare,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

interface TickerItem {
  icon: React.ReactNode;
  text: string;
}

export default function MarqueeTicker({ items }: { items?: { icon: string; text: string }[] }) {
  const [isPaused, setIsPaused] = useState(false);
  const { t } = useLanguage();

  const defaultItems: TickerItem[] = [
    { icon: <ShieldCheck className="w-4 h-4 text-orange-700" />, text: t("ticker.1") },
    { icon: <Eye className="w-4 h-4 text-emerald-700" />, text: t("ticker.2") },
    { icon: <Truck className="w-4 h-4 text-teal-700" />, text: t("ticker.3") },
    { icon: <Zap className="w-4 h-4 text-amber-600" />, text: t("ticker.4") },
    { icon: <CreditCard className="w-4 h-4 text-zinc-700" />, text: t("ticker.5") },
    { icon: <RefreshCw className="w-4 h-4 text-emerald-700" />, text: t("ticker.6") },
    { icon: <PackageCheck className="w-4 h-4 text-orange-700" />, text: t("ticker.7") },
    { icon: <MessageSquare className="w-4 h-4 text-emerald-700" />, text: t("ticker.8") },
  ];

  const activeItems: TickerItem[] = items
    ? items.map((it) => ({ icon: <span className="text-sm leading-none">{it.icon}</span>, text: it.text }))
    : defaultItems;

  return (
    <div
      className="relative w-full bg-zinc-950 text-zinc-100 py-3.5 overflow-hidden select-none border-y border-zinc-800 group cursor-pointer"
      aria-label={t("ticker.aria")}
      role="region"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
      onTouchCancel={() => setIsPaused(false)}
    >
      <div className="w-full overflow-hidden mask-fade-x" dir="ltr">
        <div
          className="animate-marquee flex items-center group-hover:[animation-play-state:paused] active:[animation-play-state:paused]"
          style={{ animationPlayState: isPaused ? "paused" : "running" }}
        >
          {/* Group 1 */}
          <div className="flex shrink-0 items-center gap-6 px-3 font-semibold text-xs sm:text-[13px] tracking-tight text-zinc-200">
            {activeItems.map((item, idx) => (
              <span key={`ticker-1-${idx}`} className="inline-flex items-center gap-2 shrink-0">
                <span className="w-6 h-6 rounded-full bg-zinc-900 border border-zinc-700 flex items-center justify-center shrink-0">
                  {item.icon}
                </span>
                <span>{item.text}</span>
                <span className="text-orange-500/70 font-black ml-3 text-xs select-none">•</span>
              </span>
            ))}
          </div>

          {/* Group 2 */}
          <div
            className="flex shrink-0 items-center gap-6 px-3 font-semibold text-xs sm:text-[13px] tracking-tight text-zinc-200"
            aria-hidden="true"
          >
            {activeItems.map((item, idx) => (
              <span key={`ticker-2-${idx}`} className="inline-flex items-center gap-2 shrink-0">
                <span className="w-6 h-6 rounded-full bg-zinc-900 border border-zinc-700 flex items-center justify-center shrink-0">
                  {item.icon}
                </span>
                <span>{item.text}</span>
                <span className="text-orange-500/70 font-black ml-3 text-xs select-none">•</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
