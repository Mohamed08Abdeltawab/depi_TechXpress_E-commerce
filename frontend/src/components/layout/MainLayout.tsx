import { Outlet, ScrollRestoration } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import MobileBottomNav from "../common/MobileBottomNav";
import MobileMenuDrawer from "../common/MobileMenuDrawer";
import CartDrawer from "../common/CartDrawer";
import WishlistDrawer from "../common/WishlistDrawer";
import QuickViewModal from "../common/QuickViewModal";
import SearchModal from "../common/SearchModal";
import CheckoutModal from "../common/CheckoutModal";
import AiChatbotWidget from "../common/AiChatbotWidget";

export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F6F2] text-zinc-900 selection:bg-orange-600 selection:text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-zinc-900 focus:text-white focus:text-xs focus:font-bold focus:shadow-lg"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <Footer />
      <MobileBottomNav />

      {/* Global Modals & Drawers */}
      <MobileMenuDrawer />
      <CartDrawer />
      <WishlistDrawer />
      <QuickViewModal />
      <SearchModal />
      <CheckoutModal />
      <AiChatbotWidget />

      <ScrollRestoration />
    </div>
  );
}
