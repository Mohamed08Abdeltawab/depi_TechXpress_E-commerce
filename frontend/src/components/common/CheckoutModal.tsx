import { useState, useRef, type FormEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { X, CheckCircle2, Shield, Phone, MessageSquare, AlertCircle, LogIn } from "lucide-react";
import { useShop } from "../../context/ShopContext";
import { useLanguage } from "../../context/LanguageContext";
import { EGYPT_GOVERNORATES } from "../../types/cart";
import { orderService } from "../../services/orderService";
import PaymentDetailsPanel, { type StripePaymentHandle } from "./PaymentDetailsPanel";

export default function CheckoutModal() {
  const location = useLocation();
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    totalCartCount,
    cartSubtotal,
    isFreeShipping,
    shippingFee,
    cartTotal,
    selectedGov,
    setSelectedGov,
    clearCart,
    cart,
    syncCartToBackend,
    isAuthenticated
  } = useShop();

  const { t, language, isRTL } = useLanguage();
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [paymentGroup, setPaymentGroup] = useState<"CashOnDelivery" | "Digital" | "Stripe">("CashOnDelivery");
  const [digitalMethod, setDigitalMethod] = useState<"InstaPay" | "SmartWallet">("InstaPay");
  const effectivePaymentMethod = paymentGroup === "Digital" ? digitalMethod : paymentGroup;
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [stripeHandle, setStripeHandle] = useState<StripePaymentHandle | null>(null);
  const idempotencyKeyRef = useRef<string>(crypto.randomUUID());
  const [completedOrder, setCompletedOrder] = useState<{
    orderRef: string;
    whatsappUrl: string;
  } | null>(null);

  if (!isCheckoutOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};

    if (!isAuthenticated) {
      errors.payment = "Please sign in before placing an order.";
    }
    if (!customerName.trim()) {
      errors.name = t("checkoutModal.errName");
    }
    if (!customerPhone.trim() || !/^\+?[0-9\s\-]{7,20}$/.test(customerPhone.trim())) {
      errors.phone = t("checkoutModal.errPhone");
    }
    if (!customerAddress.trim()) {
      errors.address = t("checkoutModal.errAddress");
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setSubmitting(true);
    setFormErrors({});

    try {
      const synced = await syncCartToBackend();
      if (!synced) {
        setFormErrors({ payment: "Could not synchronize cart with server. Please try again." });
        return;
      }

      const address = await orderService.createAddress({
        recipientName: customerName.trim(),
        phoneNumber: customerPhone.trim(),
        city: selectedGov.name,
        street: customerAddress.trim(),
        isDefault: false
      });

      const created = await orderService.createOrder(
        {
          addressId: address.id,
          paymentMethod: effectivePaymentMethod,
          shippingZoneId: selectedGov.zoneId
        },
        idempotencyKeyRef.current
      );
      idempotencyKeyRef.current = crypto.randomUUID();

      const activeRef = created.orderNumber;
      const createdOrderId = created.id;

      if (effectivePaymentMethod === "Stripe") {
        const completedOrderData = {
          orderId: createdOrderId,
          orderNumber: activeRef,
          createdAt: created.createdAt,
          customerName: customerName.trim(),
          phone: customerPhone.trim(),
          governorate: selectedGov.name,
          city: selectedGov.name,
          street: customerAddress.trim(),
          items: cart,
          subtotal: created.subtotal,
          shippingFee: created.shippingCost,
          discountAmount: created.discountAmount,
          totalAmount: created.totalAmount,
          paymentMethod: "Stripe (Card)",
          status: created.status
        };
        localStorage.setItem("techxpress_last_order", JSON.stringify(completedOrderData));

        if (stripeHandle) {
          const intent = await orderService.createPaymentIntent(createdOrderId);
          const confirmedIntentId = await stripeHandle.confirmPayment(intent.clientSecret, customerName.trim());
          await orderService.verifyPaymentIntent(confirmedIntentId);

          const itemsList = cart.map((i) => `• ${i.name} (Qty: ${i.quantity})`).join("\n");
          const msg = `Hello TechXpress,\nI have paid for Order *#${activeRef}* via Stripe:\nCustomer: ${customerName}\nPhone: ${customerPhone}\nCity: ${selectedGov.name}\nAddress: ${customerAddress}\n\n*Items:*\n${itemsList}\n\n*Total Paid:* ${created.totalAmount.toLocaleString()} EGP`;
          const waUrl = `https://wa.me/201065712366?text=${encodeURIComponent(msg)}`;
          setCompletedOrder({ orderRef: activeRef, whatsappUrl: waUrl });
          clearCart();
          return;
        } else {
          const origin = window.location.origin;
          const stripeSession = await orderService.createStripeCheckoutSession(
            createdOrderId,
            `${origin}/order-confirmation/${activeRef}?session_id={CHECKOUT_SESSION_ID}`,
            `${origin}/checkout?payment=cancelled&order=${activeRef}`
          );
          window.location.href = stripeSession.url;
          return;
        }
      }

      const paymentLabel =
        effectivePaymentMethod === "CashOnDelivery"
          ? "Cash on Delivery (after inspection)"
          : effectivePaymentMethod === "InstaPay"
            ? "InstaPay Egypt"
            : "Smart Wallet";

      const itemsList = cart.map((i) => `• ${i.name} (Qty: ${i.quantity})`).join("\n");
      const msg = `Hello TechXpress,\nI have submitted Order *#${activeRef}*:\nCustomer: ${customerName}\nPhone: ${customerPhone}\nCity: ${selectedGov.name}\nAddress: ${customerAddress}\nPayment: ${paymentLabel}\n\n*Items:*\n${itemsList}\n\n*Total Amount:* ${created.totalAmount.toLocaleString()} EGP`;
      const waUrl = `https://wa.me/201065712366?text=${encodeURIComponent(msg)}`;

      setCompletedOrder({
        orderRef: activeRef,
        whatsappUrl: waUrl
      });
      clearCart();
    } catch (err: any) {
      setFormErrors({ payment: err?.response?.data?.message || err?.message || "Failed to submit order." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto" role="dialog" aria-modal="true">
      <div
        className="fixed inset-0 bg-zinc-900/50 backdrop-blur-sm transition-opacity animate-in fade-in duration-200"
        onClick={() => setIsCheckoutOpen(false)}
      />

      <div className="relative z-10 w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-stone-200 overflow-hidden my-8 animate-in zoom-in-95 duration-200">
        <div className="flex items-start justify-between p-5 sm:p-6 border-b border-stone-200 bg-[#EFECE6]/90">
          <div>
            <h3 className="font-extrabold text-lg sm:text-xl text-zinc-900">
              {t("checkoutModal.title")}
            </h3>
            <p className="text-xs text-zinc-500 mt-1">
              {t("checkoutModal.subtitle")}
            </p>
          </div>
          <button
            className="flex items-center justify-center w-9 h-9 rounded-full bg-white hover:bg-stone-200/80 text-zinc-700 border border-stone-200 transition-colors text-sm font-bold cursor-pointer"
            type="button"
            onClick={() => setIsCheckoutOpen(false)}
            aria-label={t("checkoutModal.close")}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {completedOrder ? (
          <div className="p-6 sm:p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto text-3xl">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h3 className="font-extrabold text-xl text-zinc-900">
              {t("checkoutModal.successTitle")}
            </h3>

            <div className="bg-teal-50/70 border-2 border-dashed border-teal-300 rounded-2xl p-4 my-4 text-teal-950">
              <span className="text-xs font-semibold text-teal-700">{t("checkoutModal.trackingCode")}</span>
              <div className="text-2xl sm:text-3xl font-black text-orange-700 tracking-wider my-1">
                #{completedOrder.orderRef}
              </div>
              <small className="text-[11px] text-teal-800">
                {t("checkoutModal.keepCode")}
              </small>
            </div>

            <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed max-w-md mx-auto">
              {t("checkoutModal.fulfillmentDesc")}
            </p>

            <div className="space-y-2 pt-2">
              <a
                href={completedOrder.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white font-extrabold h-12 rounded-xl text-sm shadow-md transition-colors"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>{t("checkoutModal.trackWhatsapp", { ref: completedOrder.orderRef })}</span>
              </a>

              <button
                type="button"
                className="w-full border border-stone-200 hover:bg-[#F7F6F2] text-zinc-700 font-bold h-10 rounded-xl text-xs transition-colors cursor-pointer"
                onClick={() => {
                  setCompletedOrder(null);
                  setIsCheckoutOpen(false);
                }}
              >
                {t("checkoutModal.returnStore")}
              </button>
            </div>
          </div>
        ) : (
          <form className="p-5 sm:p-6 space-y-4 max-h-[75vh] overflow-y-auto" onSubmit={handleSubmit}>
            {!isAuthenticated && (
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-amber-900 flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 shrink-0 text-amber-600" />
                  Sign in is required to complete your order.
                </span>
                <Link
                  to="/login"
                  state={{ from: location }}
                  onClick={() => setIsCheckoutOpen(false)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg btn-gradient-primary text-xs font-bold"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>{t("common.signIn")}</span>
                </Link>
              </div>
            )}

            <div className="space-y-1">
              <label className="text-xs font-bold text-zinc-800">{t("checkoutModal.fullName")}</label>
              <input
                type="text"
                placeholder={t("checkoutModal.fullNamePlaceholder")}
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className={`w-full h-11 px-3.5 rounded-xl border text-sm outline-none transition-colors ${
                  formErrors.name ? "border-rose-500 focus:border-rose-500" : "border-stone-300 focus:border-orange-600"
                }`}
              />
              {formErrors.name && (
                <span className="text-[11px] font-semibold text-rose-500">{formErrors.name}</span>
              )}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-zinc-800">{t("checkoutModal.phone")}</label>
              <div className="relative">
                <input
                  type="tel"
                  placeholder="01xxxxxxxxx"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className={`w-full h-11 px-3.5 ${isRTL ? "pl-10" : "pr-10"} rounded-xl border text-sm outline-none transition-colors ${
                    formErrors.phone ? "border-rose-500 focus:border-rose-500" : "border-stone-300 focus:border-orange-600"
                  }`}
                />
                <Phone className={`w-4 h-4 text-zinc-400 absolute ${isRTL ? "left-3.5" : "right-3.5"} top-1/2 -translate-y-1/2 pointer-events-none`} />
              </div>
              {formErrors.phone && (
                <span className="text-[11px] font-semibold text-rose-500">{formErrors.phone}</span>
              )}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-zinc-800">{t("checkoutModal.gov")}</label>
              <select
                value={selectedGov.id}
                onChange={(e) => {
                  const g = EGYPT_GOVERNORATES.find((gov) => gov.id === e.target.value);
                  if (g) setSelectedGov(g);
                }}
                className="w-full h-11 px-3 rounded-xl border border-stone-300 bg-white text-sm font-medium text-zinc-800 outline-none focus:border-orange-600 cursor-pointer"
              >
                {EGYPT_GOVERNORATES.map((gov) => (
                  <option key={gov.id} value={gov.id}>
                    {language === "ar" ? gov.nameAr : gov.name} — {gov.shipping === 0 ? t("common.free") : `${gov.shipping} ${t("common.egp")}`} ({gov.days})
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-zinc-800">{t("checkoutModal.address")}</label>
              <input
                type="text"
                placeholder={t("checkoutModal.addressPlaceholder")}
                value={customerAddress}
                onChange={(e) => setCustomerAddress(e.target.value)}
                className={`w-full h-11 px-3.5 rounded-xl border text-sm outline-none transition-colors ${
                  formErrors.address ? "border-rose-500 focus:border-rose-500" : "border-stone-300 focus:border-orange-600"
                }`}
              />
              {formErrors.address && (
                <span className="text-[11px] font-semibold text-rose-500">{formErrors.address}</span>
              )}
            </div>

            <div className="pt-2 space-y-2.5">
              <label className="text-xs font-bold text-zinc-800 block">{t("checkoutModal.paymentMethod")}</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <label className={`flex items-center gap-2 p-3 rounded-xl border cursor-pointer text-xs font-bold transition-all ${
                  paymentGroup === "CashOnDelivery"
                    ? "border-orange-600 bg-orange-50/70 text-zinc-900 ring-1 ring-orange-500"
                    : "border-stone-200 text-zinc-600"
                }`}>
                  <input
                    type="radio"
                    name="paymentGroup"
                    value="CashOnDelivery"
                    checked={paymentGroup === "CashOnDelivery"}
                    onChange={() => setPaymentGroup("CashOnDelivery")}
                    className="accent-orange-700 shrink-0"
                  />
                  <span>{t("checkoutModal.codOption")}</span>
                </label>

                <label className={`flex items-center gap-2 p-3 rounded-xl border cursor-pointer text-xs font-bold transition-all ${
                  paymentGroup === "Digital"
                    ? "border-orange-600 bg-orange-50/70 text-zinc-900 ring-1 ring-orange-500"
                    : "border-stone-200 text-zinc-600"
                }`}>
                  <input
                    type="radio"
                    name="paymentGroup"
                    value="Digital"
                    checked={paymentGroup === "Digital"}
                    onChange={() => setPaymentGroup("Digital")}
                    className="accent-orange-700 shrink-0"
                  />
                  <span>{t("checkoutModal.walletOrInstapayOption")}</span>
                </label>

                <label className={`flex items-center gap-2 p-3 rounded-xl border cursor-pointer text-xs font-bold transition-all ${
                  paymentGroup === "Stripe"
                    ? "border-orange-600 bg-orange-50/70 text-zinc-900 ring-1 ring-orange-500"
                    : "border-stone-200 text-zinc-600"
                }`}>
                  <input
                    type="radio"
                    name="paymentGroup"
                    value="Stripe"
                    checked={paymentGroup === "Stripe"}
                    onChange={() => setPaymentGroup("Stripe")}
                    className="accent-orange-700 shrink-0"
                  />
                  <span>{t("checkoutModal.stripeOption")}</span>
                </label>
              </div>

              {paymentGroup === "Digital" && (
                <div className="p-3 rounded-xl bg-[#F7F6F2] border border-orange-200 space-y-2">
                  <span className="text-[11px] font-bold text-zinc-500 block">
                    {t("checkoutModal.chooseSubMethod")}
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <label className={`flex items-center gap-2 p-2.5 rounded-lg border cursor-pointer text-xs font-bold transition-all ${
                      digitalMethod === "InstaPay"
                        ? "border-teal-600 bg-teal-50/70 text-zinc-900"
                        : "border-stone-200 text-zinc-600 bg-white"
                    }`}>
                      <input
                        type="radio"
                        name="digitalMethod"
                        value="InstaPay"
                        checked={digitalMethod === "InstaPay"}
                        onChange={() => setDigitalMethod("InstaPay")}
                        className="accent-teal-700 shrink-0"
                      />
                      <span>{t("checkoutModal.instapayOnly")}</span>
                    </label>

                    <label className={`flex items-center gap-2 p-2.5 rounded-lg border cursor-pointer text-xs font-bold transition-all ${
                      digitalMethod === "SmartWallet"
                        ? "border-teal-600 bg-teal-50/70 text-zinc-900"
                        : "border-stone-200 text-zinc-600 bg-white"
                    }`}>
                      <input
                        type="radio"
                        name="digitalMethod"
                        value="SmartWallet"
                        checked={digitalMethod === "SmartWallet"}
                        onChange={() => setDigitalMethod("SmartWallet")}
                        className="accent-teal-700 shrink-0"
                      />
                      <span>{t("checkoutModal.smartWalletOnly")}</span>
                    </label>
                  </div>
                </div>
              )}

              <PaymentDetailsPanel
                effectivePaymentMethod={effectivePaymentMethod}
                amount={cartSubtotal}
                onStripeHandle={setStripeHandle}
              />

              {formErrors.payment && (
                <span className="text-[11px] font-semibold text-rose-500 block">{formErrors.payment}</span>
              )}
            </div>

            <div className="bg-[#F7F6F2] border border-stone-200 rounded-2xl p-4 space-y-2 text-xs font-semibold text-zinc-600">
              <div className="flex justify-between">
                <span>{t("checkoutModal.itemsSubtotal", { count: totalCartCount })}</span>
                <span className="font-bold text-zinc-900">{cartSubtotal.toLocaleString()} {t("common.egp")}</span>
              </div>
              <div className="flex justify-between">
                <span>{t("checkoutModal.shipping", { gov: language === "ar" ? selectedGov.nameAr : selectedGov.name })}</span>
                <span className="font-bold text-emerald-700">
                  {isFreeShipping || shippingFee === 0 ? t("checkoutModal.freeShipping") : `${shippingFee.toLocaleString()} ${t("common.egp")}`}
                </span>
              </div>
              <div className="border-t border-stone-200 pt-2 flex justify-between text-sm sm:text-base font-extrabold text-zinc-900">
                <span>{t("checkoutModal.totalToPay")}</span>
                <span className="text-orange-700 text-base sm:text-lg tabular-nums">{cartTotal.toLocaleString()} {t("common.egp")}</span>
              </div>
            </div>

            <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-3 text-[11px] text-amber-900 leading-relaxed flex items-center gap-2">
              <Shield className="w-4 h-4 text-amber-700 shrink-0" />
              <span>{t("checkoutModal.zeroRisk")}</span>
            </div>

            <button
              type="submit"
              disabled={submitting || totalCartCount === 0 || !isAuthenticated}
              className="w-full btn-gradient-primary font-extrabold h-12 rounded-xl text-sm sm:text-base transition-transform active:scale-[0.99] cursor-pointer disabled:opacity-50"
            >
              {submitting ? t("checkoutModal.reserving") : t("checkoutModal.confirmOrder", { amount: cartSubtotal.toLocaleString() })}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
