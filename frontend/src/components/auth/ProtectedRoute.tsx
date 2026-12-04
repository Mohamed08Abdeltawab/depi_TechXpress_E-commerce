import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useShop } from "../../context/ShopContext";
import { useLanguage } from "../../context/LanguageContext";

export function RequireAuth() {
  const { isAuthenticated } = useShop();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
}

export function RequireAdmin() {
  const { isAuthenticated, isAdmin, user } = useShop();
  const { t } = useLanguage();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F6F2] text-xs font-bold text-zinc-500">
        {t("common.verifyingPermissions")}
      </div>
    );
  }

  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
