import { useState, useEffect, useRef, type FormEvent } from "react";
import { Link, useNavigate, useSearchParams, useLocation } from "react-router-dom";
import {
  ShieldCheck,
  CheckCircle2,
  Lock,
  ArrowRight,
  MessageSquare,
  ShoppingBag,
  AlertCircle,
  LogIn,
  Tag,
} from "lucide-react";
import { useShop } from "../../context/ShopContext";
import { useLanguage } from "../../context/LanguageContext";
import { orderService, type CouponValidationResponse } from "../../services/orderService";
import { productService } from "../../services/productService";
import PaymentDetailsPanel, { type StripePaymentHandle } from "../../components/common/PaymentDetailsPanel";
import type { AddressDto } from "../../types/order";
import { toast } from "sonner";

export default function CheckoutPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const {
    cart,
    cartSubtotal,
    isFreeShipping,
    shippingZones,
    selectedGov,
    setSelectedGov,
    shippingFee,
    clearCart,
    syncCartToBackend,
    isAuthenticated,
    user,
  } = useShop();

  const { t, language, isRTL } = useLanguage();

  const [fullName, setFullName] = useState(user?.fullName || "");
  const [phone, setPhone] = useState(user?.phoneNumber || "");
  const [email, setEmail] = useState(user?.email || "");

  const [governorate, setGovernorate] = useState(selectedGov.name);
  const [city, setCity] = useState("");
  const [street, setStreet] = useState("");
  const [building, setBuilding] = useState("");
  const [notes, setNotes] = useState("");

  const [savedAddresses, setSavedAddresses] = useState<AddressDto[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<number | null>(null);
  const [useCustomAddress, setUseCustomAddress] = useState(false);

  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<CouponValidationResponse | null>(null);
  const [validatingCoupon, setValidatingCoupon] = useState(false);
  const [taxRatePercent, setTaxRatePercent] = useState(0);

  const [paymentGroup, setPaymentGroup] = useState<"CashOnDelivery" | "Digital" | "Stripe">("CashOnDelivery");
  const [digitalMethod, setDigitalMethod] = useState<"InstaPay" | "SmartWallet">("InstaPay");
  const paymentMethod = paymentGroup === "Digital" ? digitalMethod : paymentGroup;

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [stripeHandle, setStripeHandle] = useState<StripePaymentHandle | null>(null);
  const [formError, setFormError] = useState("");
  const idempotencyKeyRef = useRef<string>(crypto.randomUUID());

  useEffect(() => {
    if (searchParams.get("payment") === "cancelled") {
      setFormError(t("checkoutPage.stripeCancelled"));
    }
  }, [searchParams, t]);

  useEffect(() => {
    productService
      .getPublicSettings()
      .then((s) => {
        const rate = Number(s.TaxRatePercent || 0);
        if (!isNaN(rate) && rate >= 0) setTaxRatePercent(rate);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      orderService
        .getAddresses()
        .then((res) => {
          if (res && res.length > 0) {
            setSavedAddresses(res);
            const defaultAddr = res.find((a) => a.isDefault) || res[0];
            setSelectedAddressId(defaultAddr.id);
            setUseCustomAddress(false);
          } else {
            setUseCustomAddress(true);
          }
        })
        .catch(() => setUseCustomAddress(true));
    } else {
      setUseCustomAddress(true);
    }
  }, [isAuthenticated]);

  const effectiveShipping = appliedCoupon?.valid && appliedCoupon.freeShipping ? 0 : shippingFee;
  const discountAmount = appliedCoupon?.valid && !appliedCoupon.freeShipping ? appliedCoupon.discountAmount : 0;
  const taxableBase = Math.max(0, cartSubtotal - discountAmount);
  const estimatedTax = Math.round(taxableBase * (taxRatePercent / 100) * 100) / 100;
  const grandTotal = taxableBase + effectiveShipping + estimatedTax;

  const handleGovChange = (govName: string) => {
    setGovernorate(govName);
    const found = shippingZones.find((g) => g.name === govName);
    if (found) setSelectedGov(found);
  };

  const handleApplyCoupon = async () => {
    if (!couponInput.trim()) return;
    setValidatingCoupon(true);
    try {
      const res = await orderService.validateCoupon(couponInput.trim(), cartSubtotal, shippingFee);
      if (res.valid) {
        setAppliedCoupon(res);
        toast.success(res.message || t("checkoutPage.couponAppliedToast"));
      } else {
        setAppliedCoupon(null);
        toast.error(res.message || t("checkoutPage.couponInvalid"));
      }
    } catch {
      toast.error(t("checkoutPage.couponFailed"));
    } finally {
      setValidatingCoupon(false);
    }
  };

  const handleSubmitOrder = async (e: FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (cart.length === 0) {
      setFormError(t("cartPage.emptyTitle"));
      return;
    }

    if (!fullName.trim()) {
      setFormError(t("checkoutModal.errName"));
      return;
    }

    const phoneClean = phone.trim();
    const phoneRegex = /^\+?[0-9\s\-]{7,20}$/;
    if ((useCustomAddress || !selectedAddressId || !isAuthenticated) && !phoneRegex.test(phoneClean)) {
      setFormError(t("checkoutModal.errPhone"));
      return;
    }

    if ((useCustomAddress || !selectedAddressId || !isAuthenticated) && (!street.trim() || !city.trim())) {
      setFormError(t("checkoutModal.errAddress"));
      return;
    }

    if (!isAuthenticated) {
      if (!email.trim() || !email.includes("@")) {
        setFormError(t("checkoutPage.errGuestEmail"));
        return;
      }
      if (paymentMethod === "Stripe") {
        setFormError(t("checkoutPage.errStripeSignIn"));
        return;
      }
    }

    setIsSubmitting(true);

    try {
      let createdOrder;

      if (isAuthenticated) {
        let resolvedAddressId = selectedAddressId;
        if (useCustomAddress || !resolvedAddressId) {
          const newAddr = await orderService.createAddress({
            recipientName: fullName.trim(),
            phoneNumber: phoneClean,
            city: `${governorate} - ${city.trim()}`,
            street: street.trim(),
            buildingNumber: building.trim() || undefined,
            additionalDetails: notes.trim() || undefined,
            isDefault: savedAddresses.length === 0,
          });
          resolvedAddressId = newAddr.id;
        }

        const synced = await syncCartToBackend();
        if (!synced) {
          setFormError(t("checkoutPage.cartSyncFailed"));
          return;
        }

        createdOrder = await orderService.createOrder(
          {
            addressId: resolvedAddressId,
            paymentMethod,
            couponCode: appliedCoupon?.valid ? appliedCoupon.code : undefined,
            shippingZoneId: selectedGov.zoneId,
            note: notes.trim() || undefined,
          },
          idempotencyKeyRef.current
        );
      } else {
        createdOrder = await orderService.createGuestOrder(
          {
            guestEmail: email.trim(),
            recipientName: fullName.trim(),
            phoneNumber: phoneClean,
            governorate,
            city: city.trim(),
            street: street.trim(),
            buildingNumber: building.trim() || undefined,
            additionalDetails: notes.trim() || undefined,
            paymentMethod,
            couponCode: appliedCoupon?.valid ? appliedCoupon.code : undefined,
            shippingZoneId: selectedGov.zoneId,
            items: cart.map((i) => ({
              productId: i.productId,
              productVariantId: i.productVariantId ?? null,
              quantity: i.quantity,
            })),
          },
          idempotencyKeyRef.current
        );
      }

      idempotencyKeyRef.current = crypto.randomUUID();

      const completedOrderData = {
        orderId: createdOrder.id,
        orderNumber: createdOrder.orderNumber,
        guestAccessToken: createdOrder.guestAccessToken || null,
        createdAt: createdOrder.createdAt,
        customerName: fullName.trim() || createdOrder.address?.recipientName || user?.fullName || "",
        phone: phoneClean || createdOrder.address?.phoneNumber || "",
        email: email || user?.email || "",
        governorate,
        city: createdOrder.address?.city || city,
        street: createdOrder.address?.street || street,
        items: createdOrder.items.map((it) => ({
          id: it.productId,
          name: it.name,
          quantity: it.quantity,
          price: it.unitPrice,
        })),
        subtotal: createdOrder.subtotal,
        shippingFee: createdOrder.shippingCost,
        discountAmount: createdOrder.discountAmount,
        taxAmount: createdOrder.taxAmount ?? 0,
        totalAmount: createdOrder.totalAmount,
        paymentMethod,
        status: createdOrder.status,
      };

      localStorage.setItem("techxpress_last_order", JSON.stringify(completedOrderData));

      if (isAuthenticated && paymentMethod === "Stripe") {
        if (stripeHandle) {
          const intent = await orderService.createPaymentIntent(createdOrder.id);
          const confirmedIntentId = await stripeHandle.confirmPayment(intent.clientSecret, fullName.trim());
          await orderService.verifyPaymentIntent(confirmedIntentId);
          clearCart();
          navigate(`/order-confirmation/${createdOrder.orderNumber}`);
          return;
        } else {
          const origin = window.location.origin;
          const stripeSession = await orderService.createStripeCheckoutSession(
            createdOrder.id,
            `${origin}/order-confirmation/${createdOrder.orderNumber}?session_id={CHECKOUT_SESSION_ID}`,
            `${origin}/checkout?payment=cancelled&order=${createdOrder.orderNumber}`
          );
          window.location.href = stripeSession.url;
          return;
        }
      }

      clearCart();
      navigate(`/order-confirmation/${createdOrder.orderNumber}`);
    } catch (err: any) {
      setFormError(err?.response?.data?.message || err?.message || t("checkoutPage.orderSubmitFailed"));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-[#F7F6F2] py-16">
        <div className="max-w-xl mx-auto px-4 text-center">
          <div className="w-20 h-20 rounded-3xl bg-orange-50 border border-orange-200 text-orange-700 flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-10 h-10" />
          </div>
          <h1 className="text-2xl font-black mb-2">{t("cartPage.emptyTitle")}</h1>
          <p className="text-xs sm:text-sm text-zinc-500 mb-8">{t("checkoutPage.emptyDesc")}</p>
          <Link to="/products" className="inline-flex items-center gap-2 px-6 h-12 rounded-xl btn-gradient-primary text-sm font-bold">
            <span>{t("cartPage.exploreCatalog")}</span>
            <ArrowRight className={`w-4 h-4 ${isRTL ? "rotate-180" : ""}`} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F6F2] py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-2 text-xs text-zinc-500 mb-6">
          <Link to="/" className="hover:text-orange-700">{t("common.home")}</Link>
          <span>/</span>
          <Link to="/cart" className="hover:text-orange-700">{t("common.cart")}</Link>
          <span>/</span>
          <span className="text-zinc-900 font-semibold">{t("checkoutPage.secureCheckout")}</span>
        </nav>

        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold mb-2">
            <Lock className="w-3.5 h-3.5" />
            <span>{t("checkoutPage.sslBadge")}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black">{t("checkoutPage.title")}</h1>
        </div>

        {!isAuthenticated && (
          <div className="mb-6 p-4 rounded-2xl bg-orange-50/80 border border-orange-200 flex items-center justify-between gap-4 flex-wrap">
            <div className="text-xs font-semibold text-zinc-900">
              {t("checkoutPage.guestBanner")}
            </div>
            <Link to="/login" state={{ from: location }} className="inline-flex items-center gap-1.5 px-4 h-9 rounded-xl btn-gradient-primary text-xs font-bold">
              <LogIn className="w-3.5 h-3.5" /> {t("checkoutPage.signInInstead")}
            </Link>
          </div>
        )}

        {formError && (
          <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold flex items-center gap-3">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{formError}</span>
          </div>
        )}

        <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            {/* Step 1 */}
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-stone-200 shadow-xs space-y-4">
              <h2 className="text-base sm:text-lg font-black">1. {t("checkoutPage.contactInfo")}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="sm:col-span-2">
                  <label className="font-bold block mb-1">{t("checkoutPage.fullName")} *</label>
                  <input required value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full h-11 px-4 rounded-xl border border-stone-200 bg-white" />
                </div>
                <div>
                  <label className="font-bold block mb-1">{t("checkoutPage.phone")} *</label>
                  <input type="tel" required={useCustomAddress || !selectedAddressId} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="01012345678" className="w-full h-11 px-4 rounded-xl border border-stone-200 bg-white" />
                </div>
                <div>
                  <label className="font-bold block mb-1">{t("checkoutPage.email")} {!isAuthenticated ? "*" : ""}</label>
                  <input type="email" required={!isAuthenticated} value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t("checkoutPage.customerEmailPlaceholder")} className="w-full h-11 px-4 rounded-xl border border-stone-200 bg-white" />
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-stone-200 shadow-xs space-y-4">
              <h2 className="text-base sm:text-lg font-black">2. {t("checkoutPage.shippingDest")}</h2>
              {isAuthenticated && savedAddresses.length > 0 && (
                <div className="space-y-3 pb-4 border-b border-stone-100">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {savedAddresses.map((addr) => {
                      const isSel = !useCustomAddress && selectedAddressId === addr.id;
                      return (
                        <div
                          key={addr.id}
                          onClick={() => {
                            setSelectedAddressId(addr.id);
                            setUseCustomAddress(false);
                          }}
                          className={`p-3.5 rounded-2xl border cursor-pointer ${
                            isSel ? "border-orange-600 bg-orange-50/70" : "border-stone-200"
                          }`}
                        >
                          <div className="font-bold text-xs">{addr.recipientName}</div>
                          <div className="text-[11px] text-zinc-500">{addr.city}, {addr.street}</div>
                          <div className="text-[10px] text-zinc-400 mt-1">{addr.phoneNumber}</div>
                        </div>
                      );
                    })}
                  </div>
                  <button type="button" onClick={() => setUseCustomAddress(!useCustomAddress)} className="text-xs font-bold text-orange-700 cursor-pointer">
                    {useCustomAddress ? t("checkoutPage.chooseSaved") : t("checkoutPage.enterDifferent")}
                  </button>
                </div>
              )}

              {(useCustomAddress || savedAddresses.length === 0 || !isAuthenticated) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="font-bold block mb-1">{t("checkoutPage.governorate")} *</label>
                    <select value={governorate} onChange={(e) => handleGovChange(e.target.value)} className="w-full h-11 px-3 rounded-xl border border-stone-200 bg-white font-semibold">
                      {shippingZones.map((g) => (
                        <option key={g.name} value={g.name}>
                          {language === "ar" ? g.nameAr : g.name} — {isFreeShipping ? t("common.free") : `${g.shipping} EGP`} ({g.days})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="font-bold block mb-1">{t("checkoutPage.cityDistrict")} *</label>
                    <input required={useCustomAddress || !isAuthenticated} value={city} onChange={(e) => setCity(e.target.value)} className="w-full h-11 px-4 rounded-xl border border-stone-200 bg-white" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="font-bold block mb-1">{t("checkoutPage.streetAddress")} *</label>
                    <input required={useCustomAddress || !isAuthenticated} value={street} onChange={(e) => setStreet(e.target.value)} className="w-full h-11 px-4 rounded-xl border border-stone-200 bg-white" />
                  </div>
                  <div>
                    <label className="font-bold block mb-1">{t("checkoutPage.building")}</label>
                    <input value={building} onChange={(e) => setBuilding(e.target.value)} className="w-full h-11 px-4 rounded-xl border border-stone-200 bg-white" />
                  </div>
                  <div>
                    <label className="font-bold block mb-1">{t("checkoutPage.notes")}</label>
                    <input value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full h-11 px-4 rounded-xl border border-stone-200 bg-white" />
                  </div>
                </div>
              )}
            </div>

            {/* Step 3 */}
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-stone-200 shadow-xs space-y-4">
              <h2 className="text-base sm:text-lg font-black">3. {t("checkoutModal.paymentMethod")}</h2>
              <div className="space-y-3 text-xs">
                <label className={`flex items-start gap-3 p-4 rounded-2xl border cursor-pointer ${paymentGroup === "CashOnDelivery" ? "border-orange-600 bg-orange-50/60" : "border-stone-200"}`}>
                  <input type="radio" name="paymentGroup" checked={paymentGroup === "CashOnDelivery"} onChange={() => setPaymentGroup("CashOnDelivery")} className="mt-1" />
                  <div>
                    <div className="font-bold text-sm">{t("checkoutPage.codTitle")}</div>
                    <p className="text-zinc-500 mt-0.5">{t("checkoutPage.codDesc")}</p>
                  </div>
                </label>

                <div className={`rounded-2xl border p-4 space-y-3 ${paymentGroup === "Digital" ? "border-orange-600 bg-orange-50/60" : "border-stone-200"}`}>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input type="radio" name="paymentGroup" checked={paymentGroup === "Digital"} onChange={() => setPaymentGroup("Digital")} className="mt-1" />
                    <div>
                      <div className="font-bold text-sm">{t("checkoutPage.walletOrInstapayTitle")}</div>
                      <p className="text-zinc-500 mt-0.5">{t("checkoutPage.walletOrInstapayDesc")}</p>
                    </div>
                  </label>
                  {paymentGroup === "Digital" && (
                    <div className="grid grid-cols-2 gap-3 pt-2">
                      <label className="flex items-center gap-2 p-2.5 rounded-xl border bg-white cursor-pointer">
                        <input type="radio" checked={digitalMethod === "InstaPay"} onChange={() => setDigitalMethod("InstaPay")} />
                        <span className="font-bold">{t("checkoutPage.instapay")}</span>
                      </label>
                      <label className="flex items-center gap-2 p-2.5 rounded-xl border bg-white cursor-pointer">
                        <input type="radio" checked={digitalMethod === "SmartWallet"} onChange={() => setDigitalMethod("SmartWallet")} />
                        <span className="font-bold">{t("checkoutPage.vodafoneWallet")}</span>
                      </label>
                    </div>
                  )}
                </div>

                {isAuthenticated && (
                  <label className={`flex items-start gap-3 p-4 rounded-2xl border cursor-pointer ${paymentGroup === "Stripe" ? "border-orange-600 bg-orange-50/60" : "border-stone-200"}`}>
                    <input type="radio" name="paymentGroup" checked={paymentGroup === "Stripe"} onChange={() => setPaymentGroup("Stripe")} className="mt-1" />
                    <div>
                      <div className="font-bold text-sm">{t("checkoutPage.stripeTitle")}</div>
                      <p className="text-zinc-500 mt-0.5">{t("checkoutPage.stripeDesc")}</p>
                    </div>
                  </label>
                )}
              </div>

              <PaymentDetailsPanel effectivePaymentMethod={paymentMethod} amount={grandTotal} onStripeHandle={setStripeHandle} />

              <div className="pt-4 border-t border-stone-100 grid grid-cols-2 gap-4 text-xs text-zinc-600">
                <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-emerald-600" /> {t("quickView.warranty")}</div>
                <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-orange-700" /> {t("checkoutPage.freeReplacement")}</div>
              </div>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-5">
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-stone-200 shadow-xs sticky top-24 space-y-5">
              <h3 className="text-lg font-black pb-3 border-b border-stone-100">
                Order Summary ({cart.length})
              </h3>

              <div className="space-y-3 max-h-60 overflow-y-auto">
                {cart.map((item) => (
                  <div key={`${item.productId}-${item.productVariantId || ""}`} className="flex items-center gap-3 text-xs">
                    {item.imageUrl && <img src={item.imageUrl} alt={item.name} className="w-11 h-11 object-contain rounded-lg bg-[#F7F6F2] p-1" />}
                    <div className="flex-1 min-w-0">
                      <div className="font-bold truncate">{item.name}</div>
                      <div className="text-zinc-400">{item.variantName ? `${item.variantName} • ` : ""}{item.quantity} × {item.price.toLocaleString()} EGP</div>
                    </div>
                    <div className="font-black">{(item.price * item.quantity).toLocaleString()} EGP</div>
                  </div>
                ))}
              </div>

              {/* Coupon Box */}
              <div className="pt-3 border-t border-stone-100 space-y-2">
                <label className="text-xs font-bold flex items-center gap-1.5 text-zinc-600">
                  <Tag className="w-3.5 h-3.5 text-orange-700" /> Promo / Coupon Code
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                    placeholder={t("checkoutPage.couponExample")}
                    className="flex-1 h-9 px-3 rounded-xl border border-stone-200 text-xs font-mono uppercase bg-white"
                  />
                  {appliedCoupon?.valid ? (
                    <button
                      type="button"
                      onClick={() => {
                        setAppliedCoupon(null);
                        setCouponInput("");
                      }}
                      className="px-3 h-9 rounded-xl bg-rose-50 text-rose-600 text-xs font-bold cursor-pointer"
                    >
                      Remove
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={validatingCoupon || !couponInput.trim()}
                      onClick={handleApplyCoupon}
                      className="px-4 h-9 rounded-xl bg-zinc-900 text-white text-xs font-bold cursor-pointer disabled:opacity-40"
                    >
                      {validatingCoupon ? "..." : t("checkoutPage.apply")}
                    </button>
                  )}
                </div>
              </div>

              <div className="space-y-2 text-xs pt-3 border-t border-stone-100">
                <div className="flex justify-between">
                  <span>{t("checkoutPage.subtotal")}</span>
                  <span className="font-bold">{cartSubtotal.toLocaleString()} EGP</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-bold">
                    <span>Discount ({appliedCoupon?.code})</span>
                    <span>- {discountAmount.toLocaleString()} EGP</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping ({governorate})</span>
                  <span className="font-bold">
                    {effectiveShipping === 0 ? <span className="text-emerald-600">{t("checkoutPage.freeExpress")}</span> : `${effectiveShipping} EGP`}
                  </span>
                </div>
                {estimatedTax > 0 && (
                  <div className="flex justify-between">
                    <span>Estimated VAT ({taxRatePercent}%)</span>
                    <span className="font-bold">{estimatedTax.toLocaleString()} EGP</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-black pt-3 border-t border-stone-200">
                  <span>{t("checkoutPage.grandTotal")}</span>
                  <span className="text-orange-700">{grandTotal.toLocaleString()} EGP</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-12 rounded-2xl btn-gradient-primary font-extrabold text-sm shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <Lock className="w-4 h-4" />
                <span>{isSubmitting ? t("checkoutPage.securingOrder") : `Confirm Order (${grandTotal.toLocaleString()} EGP)`}</span>
              </button>

              <div className="pt-3 border-t border-stone-100 text-center">
                <a
                  href={`https://wa.me/201065712366?text=${encodeURIComponent(`Hello TechXpress, ordering: ${cart.map((i) => `${i.quantity}x ${i.name}`).join(", ")}. Total: ${grandTotal} EGP.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:underline"
                >
                  <MessageSquare className="w-3.5 h-3.5" /> {t("checkoutPage.preferWhatsapp")}
                </a>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
