import { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { Bell, CheckCheck, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { enterpriseService, type NotificationItem } from "../../services/enterpriseService";
import { useShop } from "../../context/ShopContext";
import { useLanguage } from "../../context/LanguageContext";

export default function NotificationsBell() {
  const { isAuthenticated } = useShop();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [items, setItems] = useState<NotificationItem[]>([]);

  const load = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      const feed = await enterpriseService.getNotifications(25);
      setUnreadCount(feed.unreadCount);
      setItems(feed.items);
    } catch {
      // silent polling failure
    }
  }, [isAuthenticated]);

  useEffect(() => {
    void load();
    const id = window.setInterval(() => void load(), 30_000);
    return () => window.clearInterval(id);
  }, [load]);

  if (!isAuthenticated) return null;

  const handleClickItem = async (n: NotificationItem) => {
    if (!n.isRead) {
      await enterpriseService.markNotificationRead(n.id).catch(() => {});
      setItems((prev) => prev.map((x) => (x.id === n.id ? { ...x, isRead: true } : x)));
      setUnreadCount((c) => Math.max(0, c - 1));
    }
    setOpen(false);
    if (n.link) navigate(n.link);
  };

  const handleMarkAll = async () => {
    await enterpriseService.markAllNotificationsRead().catch(() => {});
    setItems((prev) => prev.map((x) => ({ ...x, isRead: true })));
    setUnreadCount(0);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          void load();
        }}
        className="relative flex items-center justify-center w-9 h-9 rounded-full bg-[#EFECE6] hover:bg-stone-200/80 border border-stone-200 text-zinc-700 transition-colors cursor-pointer"
        aria-label={t("notifications.label")}
        title={t("notifications.label")}
      >
        <Bell className="w-4 h-4 text-orange-700" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-rose-600 text-white text-[10px] font-black flex items-center justify-center tabular-nums">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {createPortal(
        <div
          className={`fixed inset-0 z-50 transition-opacity duration-300 ${
            open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
          aria-hidden={!open}
        >
          <div
            className="fixed inset-0 bg-zinc-900/45 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <aside
            className={`fixed inset-y-0 left-0 z-10 w-full max-w-sm bg-white text-zinc-900 shadow-2xl border-r border-stone-200 flex flex-col transition-transform duration-300 ease-out ${
              open ? "translate-x-0" : "-translate-x-full"
            }`}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-stone-200 bg-[#EFECE6]/90">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-orange-700" />
                <span className="font-black text-sm">{t("notifications.title", { count: unreadCount })}</span>
              </div>
              <div className="flex items-center gap-3">
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={handleMarkAll}
                    className="text-xs font-bold text-orange-700 hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    <CheckCheck className="w-3.5 h-3.5" /> {t("notifications.markAll")}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="w-8 h-8 rounded-full hover:bg-stone-200/70 text-zinc-600 flex items-center justify-center cursor-pointer"
                  aria-label={t("notifications.close")}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-stone-100">
              {items.length === 0 ? (
                <div className="p-10 text-center text-xs text-zinc-500">{t("notifications.empty")}</div>
              ) : (
                items.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => handleClickItem(n)}
                    className={`w-full text-start p-4 hover:bg-[#F7F6F2] transition-colors cursor-pointer ${
                      !n.isRead ? "bg-orange-50/70" : ""
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-xs text-zinc-900">{n.title}</span>
                      {!n.isRead && <span className="w-2 h-2 rounded-full bg-orange-600 shrink-0" />}
                    </div>
                    <p className="text-xs text-zinc-600 mt-1 leading-relaxed">{n.message}</p>
                    <span className="text-[10px] text-zinc-400 mt-1.5 block">
                      {new Date(n.createdAt).toLocaleString()}
                    </span>
                  </button>
                ))
              )}
            </div>
          </aside>
        </div>,
        document.body
      )}
    </>
  );
}
