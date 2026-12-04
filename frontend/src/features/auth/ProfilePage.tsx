import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  MapPin,
  Package,
  ShieldCheck,
  LogOut,
  Plus,
  Trash2,
  ExternalLink,
  ArrowRight,
  Shield,
  Phone
} from "lucide-react";
import { useShop } from "../../context/ShopContext";
import { useLanguage } from "../../context/LanguageContext";
import { orderService } from "../../services/orderService";
import { authService } from "../../services/authService";
import { toast } from "sonner";
import type { AddressDto } from "../../types/order";
import { EGYPT_GOVERNORATES } from "../../types/cart";

export default function ProfilePage() {
  const navigate = useNavigate();
  const { user, isAuthenticated, isAdmin, logout, refreshUser } = useShop();
  const { t, language, isRTL } = useLanguage();

  const [editFullName, setEditFullName] = useState(user?.fullName || "");
  const [editPhone, setEditPhone] = useState(user?.phoneNumber || "");
  const [savingProfile, setSavingProfile] = useState(false);
  const [currPwd, setCurrPwd] = useState("");
  const [newPwd, setNewPwd] = useState("");
  const [savingPwd, setSavingPwd] = useState(false);

  const [activeTab, setActiveTab] = useState<"addresses" | "orders" | "account">("addresses");
  const [addresses, setAddresses] = useState<AddressDto[]>([]);
  const [isLoadingAddresses, setIsLoadingAddresses] = useState(false);
  const [showAddAddressModal, setShowAddAddressModal] = useState(false);

  const [newRecipient, setNewRecipient] = useState(user?.fullName || "");
  const [newPhone, setNewPhone] = useState(user?.phoneNumber || "");
  const [newGov, setNewGov] = useState("Cairo (القاهرة)");
  const [newCity, setNewCity] = useState("");
  const [newStreet, setNewStreet] = useState("");
  const [newBuilding, setNewBuilding] = useState("");
  const [newNotes, setNewNotes] = useState("");
  const [isDefault, setIsDefault] = useState(false);
  const [addressError, setAddressError] = useState("");
  const [isSavingAddress, setIsSavingAddress] = useState(false);

  const loadAddresses = () => {
    if (isAuthenticated) {
      setIsLoadingAddresses(true);
      orderService
        .getAddresses()
        .then((res) => {
          if (res && Array.isArray(res)) {
            setAddresses(res);
          }
        })
        .finally(() => setIsLoadingAddresses(false));
    }
  };

  useEffect(() => {
    loadAddresses();
  }, [isAuthenticated]);

  const handleSignOut = () => {
    logout();
    navigate("/");
  };

  const handleCreateAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddressError("");

    if (!newRecipient.trim() || !newPhone.trim() || !newStreet.trim() || !newCity.trim()) {
      setAddressError(t("checkoutModal.errAddress"));
      return;
    }

    setIsSavingAddress(true);

    try {
      await orderService.createAddress({
        recipientName: newRecipient.trim(),
        phoneNumber: newPhone.trim(),
        city: `${newGov} - ${newCity.trim()}`,
        street: newStreet.trim(),
        buildingNumber: newBuilding.trim() || undefined,
        additionalDetails: newNotes.trim() || undefined,
        isDefault: isDefault || addresses.length === 0
      });

      setShowAddAddressModal(false);
      setNewCity("");
      setNewStreet("");
      setNewBuilding("");
      setNewNotes("");
      loadAddresses();
    } catch (err: any) {
      setAddressError(err?.response?.data?.message || t("profile.addressSaveFailed"));
    } finally {
      setIsSavingAddress(false);
    }
  };

  const handleDeleteAddress = async (id: number) => {
    try {
      await orderService.deleteAddress(id);
      loadAddresses();
    } catch (err: any) {
      setAddressError(err?.response?.data?.message || t("profile.addressDeleteFailed"));
    }
  };

  if (!isAuthenticated && !user) {
    return (
      <div className="min-h-screen bg-[#F7F6F2] py-16 px-4">
        <div className="max-w-md mx-auto text-center bg-white p-8 rounded-3xl border border-stone-200 shadow-xs">
          <div className="w-16 h-16 rounded-2xl bg-orange-50 text-orange-700 border border-orange-200 flex items-center justify-center mx-auto mb-4">
            <User className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-black text-zinc-900 mb-2">{t("profile.signInAccess")}</h2>
          <p className="text-xs text-zinc-500 mb-6">
            {t("profile.signInDesc")}
          </p>
          <div className="flex gap-3 justify-center">
            <Link
              to="/login"
              className="px-5 h-11 rounded-xl btn-gradient-primary text-xs font-bold transition-all shadow-xs flex items-center justify-center"
            >
              {t("common.signIn")}
            </Link>
            <Link
              to="/register"
              className="px-5 h-11 rounded-xl border border-stone-200 bg-white hover:bg-[#F7F6F2] text-zinc-700 text-xs font-bold transition-colors flex items-center justify-center"
            >
              {t("auth.createAccount")}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const initials = user?.fullName
    ? user.fullName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "TX";

  return (
    <div className="min-h-screen bg-[#F7F6F2] py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-zinc-500 mb-6">
          <Link to="/" className="hover:text-orange-700 transition-colors">{t("common.home")}</Link>
          <span>/</span>
          <span className="text-zinc-900 font-semibold">{t("profile.breadcrumb")}</span>
        </nav>

        {/* Profile Header Banner */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-stone-200/90 shadow-2xs text-zinc-900 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
          <div className="flex items-center gap-4 relative z-10">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-orange-700 to-amber-600 text-white font-black text-xl sm:text-2xl flex items-center justify-center shadow-xs shrink-0">
              {initials}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-black text-zinc-900">{user?.fullName || t("nav.myAccount")}</h1>
                {isAdmin ? (
                  <span className="text-[10px] font-black uppercase tracking-wider bg-rose-50 text-rose-700 border border-rose-200 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                    <Shield className="w-3 h-3" /> {t("profile.systemAdmin")}
                  </span>
                ) : (
                  <span className="text-[10px] font-black uppercase tracking-wider bg-orange-50 text-orange-800 border border-orange-200 border border-orange-200 px-2.5 py-0.5 rounded-full">
                    {t("profile.verifiedCustomer")}
                  </span>
                )}
              </div>
              <p className="text-xs text-zinc-500 mt-1 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-zinc-400" />
                <span>{user?.email || "customer@techxpress.eg"}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 relative z-10 flex-wrap">
            {isAdmin && (
              <Link
                to="/admin"
                className="inline-flex items-center gap-2 px-4 h-11 rounded-xl btn-gradient-primary text-xs font-bold shadow-xs transition-all"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{t("drawer.adminDashboard")}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            )}

            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-2 px-4 h-11 rounded-xl border border-stone-200 bg-[#F7F6F2] hover:bg-stone-100 text-zinc-700 text-xs font-bold transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>{t("common.signOut")}</span>
            </button>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex border-b border-stone-200 mb-8 gap-4 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab("addresses")}
            className={`pb-4 px-2 text-xs sm:text-sm font-bold border-b-2 transition-colors cursor-pointer whitespace-nowrap flex items-center gap-2 ${
              activeTab === "addresses"
                ? "border-orange-600 text-orange-700"
                : "border-transparent text-zinc-500 hover:text-zinc-800"
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>{t("profile.tabAddresses", { count: addresses.length })}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("orders")}
            className={`pb-4 px-2 text-xs sm:text-sm font-bold border-b-2 transition-colors cursor-pointer whitespace-nowrap flex items-center gap-2 ${
              activeTab === "orders"
                ? "border-orange-600 text-orange-700"
                : "border-transparent text-zinc-500 hover:text-zinc-800"
            }`}
          >
            <Package className="w-4 h-4" />
            <span>{t("profile.tabOrders")}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("account")}
            className={`pb-4 px-2 text-xs sm:text-sm font-bold border-b-2 transition-colors cursor-pointer whitespace-nowrap flex items-center gap-2 ${
              activeTab === "account"
                ? "border-orange-600 text-orange-700"
                : "border-transparent text-zinc-500 hover:text-zinc-800"
            }`}
          >
            <User className="w-4 h-4" />
            <span>{t("profile.tabAccount")}</span>
          </button>
        </div>

        {/* Tab 1: Delivery Addresses */}
        {activeTab === "addresses" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base sm:text-lg font-black text-zinc-900">
                  {t("profile.savedLocations")}
                </h3>
                <p className="text-xs text-zinc-500">
                  {t("profile.savedLocationsDesc")}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowAddAddressModal(true)}
                className="inline-flex items-center gap-1.5 px-4 h-10 rounded-xl btn-gradient-primary text-xs font-bold transition-all shadow-xs cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{t("profile.addNewAddress")}</span>
              </button>
            </div>

            {isLoadingAddresses ? (
              <div className="p-8 text-center text-xs text-zinc-400">{t("profile.loadingAddresses")}</div>
            ) : addresses.length === 0 ? (
              <div className="p-10 rounded-3xl bg-white border border-stone-200 text-center">
                <MapPin className="w-10 h-10 text-stone-300 mx-auto mb-3" />
                <h4 className="font-bold text-zinc-800 text-sm">{t("profile.noAddressesTitle")}</h4>
                <p className="text-xs text-zinc-400 mt-1 mb-4">{t("profile.noAddressesDesc")}</p>
                <button
                  type="button"
                  onClick={() => setShowAddAddressModal(true)}
                  className="inline-flex items-center gap-2 px-4 h-10 rounded-xl bg-zinc-900 text-white text-xs font-bold cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> {t("profile.addAddress")}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {addresses.map((addr) => (
                  <div
                    key={addr.id}
                    className="p-5 rounded-2xl bg-white border border-stone-200 shadow-xs relative flex flex-col"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold text-sm text-zinc-900">{addr.recipientName}</span>
                      {addr.isDefault && (
                        <span className="text-[10px] font-extrabold text-teal-800 bg-teal-50 border border-teal-200 px-2 py-0.5 rounded">
                          {t("profile.defaultDest")}
                        </span>
                      )}
                    </div>

                    <div className="text-xs text-zinc-600 space-y-1 mb-4 flex-1">
                      <div className="font-semibold text-zinc-800">{addr.city}</div>
                      <div>{addr.street} {addr.buildingNumber ? `, ${addr.buildingNumber}` : ""}</div>
                      {addr.additionalDetails && (
                        <div className="text-[11px] text-zinc-400 italic">{addr.additionalDetails}</div>
                      )}
                      <div className="text-zinc-500 pt-2 flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-zinc-400" />
                        <span>{addr.phoneNumber}</span>
                      </div>
                    </div>

                    {!addr.isLocked && (
                      <div className="pt-3 border-t border-stone-100 flex justify-end">
                        <button
                          type="button"
                          onClick={() => handleDeleteAddress(addr.id)}
                          className="text-xs font-bold text-rose-500 hover:text-rose-700 inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>{t("common.delete")}</span>
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Orders */}
        {activeTab === "orders" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base sm:text-lg font-black text-zinc-900">
                  {t("profile.orderHistoryTitle")}
                </h3>
                <p className="text-xs text-zinc-500">
                  {t("profile.orderHistoryDesc")}
                </p>
              </div>

              <Link
                to="/orders"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-700 hover:text-orange-700"
              >
                <span>{t("profile.fullOrdersPortal")}</span>
                <ArrowRight className={`w-3.5 h-3.5 ${isRTL ? "rotate-180" : ""}`} />
              </Link>
            </div>

            <div className="p-8 rounded-3xl bg-white border border-stone-200 text-center">
              <Package className="w-10 h-10 text-stone-300 mx-auto mb-3" />
              <h4 className="font-bold text-zinc-800 text-sm">{t("profile.reviewOrdersTitle")}</h4>
              <p className="text-xs text-zinc-400 mt-1 mb-4 max-w-sm mx-auto">
                {t("profile.reviewOrdersDesc")}
              </p>
              <Link
                to="/orders"
                className="inline-flex items-center gap-2 px-5 h-10 rounded-xl btn-gradient-primary text-xs font-bold shadow-xs"
              >
                <Package className="w-4 h-4" />
                <span>{t("profile.goToOrders")}</span>
              </Link>
            </div>
          </div>
        )}

        {/* Tab 3: Account Info & Security */}
        {activeTab === "account" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setSavingProfile(true);
                try {
                  await authService.updateProfile({
                    fullName: editFullName.trim(),
                    phoneNumber: editPhone.trim() || undefined,
                  });
                  await refreshUser();
                  toast.success(t("profile.updated"));
                } catch (err: any) {
                  toast.error(err?.response?.data?.message || t("profile.updateFailed"));
                } finally {
                  setSavingProfile(false);
                }
              }}
              className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs space-y-4"
            >
              <h3 className="text-base sm:text-lg font-black text-zinc-900 pb-3 border-b border-stone-100">
                {t("profile.credentialsTitle")}
              </h3>
              <div>
                <label className="block text-xs font-bold text-zinc-600 mb-1">
                  {t("auth.fullLegalName")}
                </label>
                <input
                  type="text"
                  required
                  value={editFullName}
                  onChange={(e) => setEditFullName(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-stone-200 text-xs font-semibold bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-zinc-600 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-stone-200 text-xs font-semibold bg-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs pt-1">
                <div>
                  <span className="font-bold text-zinc-500 block mb-1">{t("auth.emailAddress")}</span>
                  <div className="p-2.5 bg-[#F7F6F2] rounded-xl font-bold truncate border border-stone-100">
                    {user?.email}
                  </div>
                </div>
                <div>
                  <span className="font-bold text-zinc-500 block mb-1">{t("profile.assignedRole")}</span>
                  <div className="p-2.5 bg-[#F7F6F2] rounded-xl font-bold text-orange-700 border border-stone-100 truncate">
                    {user?.roles?.join(", ") || t("auth.customer")}
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-end pt-2">
                <button
                  type="submit"
                  disabled={savingProfile}
                  className="px-5 h-10 rounded-xl btn-gradient-primary text-xs font-bold cursor-pointer disabled:opacity-50"
                >
                  {savingProfile ? t("profile.saving") : t("profile.saveProfile")}
                </button>
              </div>
            </form>

            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (newPwd.length < 8) {
                  toast.error(t("profile.passTooShort"));
                  return;
                }
                setSavingPwd(true);
                try {
                  await authService.changePassword({ currentPassword: currPwd, newPassword: newPwd });
                  setCurrPwd("");
                  setNewPwd("");
                  toast.success(t("profile.passChanged"));
                } catch (err: any) {
                  toast.error(err?.response?.data?.message || t("profile.passChangeFailed"));
                } finally {
                  setSavingPwd(false);
                }
              }}
              className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs space-y-4"
            >
              <h3 className="text-base sm:text-lg font-black text-zinc-900 pb-3 border-b border-stone-100 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" /> {t("profile.accountSecurity")}
              </h3>
              <div>
                <label className="block text-xs font-bold text-zinc-600 mb-1">
                  {t("profile.currentPassword")}
                </label>
                <input
                  type="password"
                  required
                  value={currPwd}
                  onChange={(e) => setCurrPwd(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-stone-200 text-xs bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-zinc-600 mb-1">
                  {t("profile.newPasswordRule")}
                </label>
                <input
                  type="password"
                  required
                  value={newPwd}
                  onChange={(e) => setNewPwd(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-stone-200 text-xs bg-white"
                />
              </div>
              <button
                type="submit"
                disabled={savingPwd}
                className="px-5 h-10 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-bold cursor-pointer disabled:opacity-50"
              >
                {savingPwd ? t("profile.updating") : t("profile.updatePassword")}
              </button>
            </form>
          </div>
        )}

        {/* Add Address Modal */}
        {showAddAddressModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/40 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl animate-in zoom-in-95 duration-200">
              <div className="flex items-center justify-between pb-4 border-b border-stone-100 mb-5">
                <h3 className="font-black text-base sm:text-lg text-zinc-900 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-orange-700" />
                  <span>{t("profile.addModalTitle")}</span>
                </h3>
                <button
                  type="button"
                  onClick={() => setShowAddAddressModal(false)}
                  className="w-8 h-8 rounded-full bg-stone-100 text-zinc-500 hover:text-zinc-800 flex items-center justify-center text-sm font-bold cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {addressError && (
                <div className="mb-4 p-3 rounded-xl bg-rose-50 text-rose-700 text-xs font-bold">
                  {addressError}
                </div>
              )}

              <form onSubmit={handleCreateAddress} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-zinc-700 mb-1">
                      {t("profile.recipientName")}
                    </label>
                    <input
                      type="text"
                      required
                      value={newRecipient}
                      onChange={(e) => setNewRecipient(e.target.value)}
                      className="w-full h-10 px-3 rounded-xl border border-stone-200 text-xs font-semibold focus:outline-none focus:border-orange-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-700 mb-1">
                      {t("profile.egyptPhone")}
                    </label>
                    <input
                      type="tel"
                      required
                      value={newPhone}
                      onChange={(e) => setNewPhone(e.target.value)}
                      placeholder="01012345678"
                      className="w-full h-10 px-3 rounded-xl border border-stone-200 text-xs font-semibold focus:outline-none focus:border-orange-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-zinc-700 mb-1">
                      {t("checkoutPage.governorate")} *
                    </label>
                    <select
                      value={newGov}
                      onChange={(e) => setNewGov(e.target.value)}
                      className="w-full h-10 px-2 rounded-xl border border-stone-200 text-xs font-semibold bg-white focus:outline-none focus:border-orange-600"
                    >
                      {EGYPT_GOVERNORATES.map((g) => (
                        <option key={g.name} value={g.name}>
                          {language === "ar" ? g.nameAr : g.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-700 mb-1">
                      {t("checkoutPage.cityDistrict")} *
                    </label>
                    <input
                      type="text"
                      required
                      value={newCity}
                      onChange={(e) => setNewCity(e.target.value)}
                      className="w-full h-10 px-3 rounded-xl border border-stone-200 text-xs font-semibold focus:outline-none focus:border-orange-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-700 mb-1">
                    {t("checkoutPage.streetAddress")} *
                  </label>
                  <input
                    type="text"
                    required
                    value={newStreet}
                    onChange={(e) => setNewStreet(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl border border-stone-200 text-xs font-semibold focus:outline-none focus:border-orange-600"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-zinc-700 mb-1">
                      {t("checkoutPage.building")}
                    </label>
                    <input
                      type="text"
                      value={newBuilding}
                      onChange={(e) => setNewBuilding(e.target.value)}
                      className="w-full h-10 px-3 rounded-xl border border-stone-200 text-xs font-semibold focus:outline-none focus:border-orange-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-700 mb-1">
                      {t("checkoutPage.notes")}
                    </label>
                    <input
                      type="text"
                      value={newNotes}
                      onChange={(e) => setNewNotes(e.target.value)}
                      className="w-full h-10 px-3 rounded-xl border border-stone-200 text-xs font-semibold focus:outline-none focus:border-orange-600"
                    />
                  </div>
                </div>

                <label className="flex items-center gap-2 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={isDefault}
                    onChange={(e) => setIsDefault(e.target.checked)}
                    className="rounded text-orange-700"
                  />
                  <span className="text-xs text-zinc-700 font-semibold">
                    {t("profile.setDefault")}
                  </span>
                </label>

                <div className="flex gap-2 pt-3">
                  <button
                    type="button"
                    onClick={() => setShowAddAddressModal(false)}
                    className="flex-1 h-10 rounded-xl border border-stone-200 text-xs font-bold text-zinc-600 hover:bg-[#F7F6F2] cursor-pointer"
                  >
                    {t("common.cancel")}
                  </button>

                  <button
                    type="submit"
                    disabled={isSavingAddress}
                    className="flex-1 h-10 rounded-xl btn-gradient-primary text-xs font-bold shadow-xs cursor-pointer disabled:bg-zinc-400"
                  >
                    {isSavingAddress ? t("profile.saving") : t("profile.saveAddress")}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
