import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useCart } from "@/lib/cart-context";
import { cartToLines, unmappedItems } from "@/lib/price-map";
import {
  shippingFor,
  FREE_SHIPPING_THRESHOLD,
  LOCAL_DELIVERY_COUNTY,
  isLocalDeliveryZip,
} from "@/lib/commerce";
import { GuestCheckout } from "@/components/checkout/GuestCheckout";
import { PRE_ORDER_NOTE } from "@/lib/mock-data";

export const Route = createFileRoute("/checkout/")({
  head: () => ({
    meta: [
      { title: "Checkout — AIRONÉ" },
      { name: "description", content: "Complete your AIRONÉ order. No account required — buy once, or save 15% on orders of 3 or more." },
      { property: "og:title", content: "Checkout — AIRONÉ" },
      { property: "og:description", content: "Complete your AIRONÉ order. No account required." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const { items, subtotal, bulkEligible, discount, bundleDiscount, bundleCount, total, count } = useCart();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // ZIP is confirmed before Stripe loads so the free local-delivery rate is
  // only ever created for addresses inside the Bell County zone.
  const [zipInput, setZipInput] = useState("");
  const [confirmedZip, setConfirmedZip] = useState<string | null>(null);
  const [zipError, setZipError] = useState<string | null>(null);
  const zipIsLocal = confirmedZip ? isLocalDeliveryZip(confirmedZip) : false;

  const lines = cartToLines(items);
  const unavailable = unmappedItems(items);
  const shipping = shippingFor(total);

  const confirmZip = () => {
    const zip = zipInput.trim();
    if (!/^\d{5}(-\d{4})?$/.test(zip)) {
      setZipError("Enter a valid 5-digit ZIP code.");
      return;
    }
    setZipError(null);
    setConfirmedZip(zip);
  };



  return (
    <div className="bg-bone min-h-screen">
      <Header />
      <section className="mx-auto max-w-[900px] px-6 py-24 lg:py-32">
        <p className="eyebrow mb-6">Checkout</p>
        <h1 className="font-display text-ink mb-4" style={{ fontSize: "clamp(40px, 6vw, 64px)", lineHeight: 1.1 }}>
          Complete your order.
        </h1>
        <p className="text-smoke mb-12" style={{ fontSize: 14, lineHeight: 1.7 }}>
          No account needed. {bulkEligible
            ? "Your 15% bulk discount is applied to the entire purchase below."
            : `Add ${3 - count} more item${3 - count === 1 ? "" : "s"} to save 15% on your whole order.`}
        </p>

        {items.length === 0 ? (
          <p className="text-smoke" style={{ fontSize: 15 }}>
            Your bag is quiet.{" "}
            <Link to="/collections" className="link-champagne text-ink ml-1">
              Begin →
            </Link>
          </p>
        ) : (
          <>
            <ul className="border-t border-ash mb-10">
              {items.map((i) => (
                <li
                  key={i.product.slug + i.size}
                  className="flex justify-between gap-5 py-4 border-b border-ash"
                >
                  <span className="text-ink" style={{ fontSize: 14 }}>
                    {i.product.name} · {i.size} × {i.quantity}
                    {i.product.preOrder && (
                      <span className="ml-2 text-champagne uppercase" style={{ fontSize: 10, letterSpacing: "0.18em" }}>
                        Pre-order
                      </span>
                    )}
                  </span>
                  <span className="text-ink" style={{ fontSize: 14 }}>
                    ${(i.price * i.quantity).toFixed(2).replace(/\.00$/, "")}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mb-10 space-y-3">
              <div className="flex justify-between items-baseline">
                <span className="eyebrow">Subtotal</span>
                <span className="text-ink" style={{ fontSize: 14 }}>${subtotal.toFixed(2).replace(/\.00$/, "")}</span>
              </div>
              {bundleCount > 0 && (
                <div className="flex justify-between items-baseline text-champagne">
                  <span className="eyebrow">Scent + system · $10 off each</span>
                  <span style={{ fontSize: 14 }}>−${bundleDiscount.toFixed(2)}</span>
                </div>
              )}
              {bulkEligible && (
                <div className="flex justify-between items-baseline text-champagne">
                  <span className="eyebrow">Bulk discount · 15%</span>
                  <span style={{ fontSize: 14 }}>−${discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between items-baseline">
                <span className="eyebrow">Shipping</span>
                <span
                  className={shipping === 0 ? "text-champagne" : "text-ink"}
                  style={{ fontSize: 14 }}
                >
                  {shipping === 0 ? "Complimentary" : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between items-baseline pt-3 border-t border-ash">
                <span className="eyebrow">Total</span>
                <span className="font-display text-3xl text-ink">
                  ${(total + shipping).toFixed(2).replace(/\.00$/, "")}
                </span>
              </div>
              <p className="text-smoke" style={{ fontSize: 12, lineHeight: 1.7 }}>
                Sales tax is calculated from your shipping address at payment.
                {shipping > 0
                  ? ` Orders over $${FREE_SHIPPING_THRESHOLD} ship complimentary.`
                  : ""}{" "}
                Delivering to {LOCAL_DELIVERY_COUNTY}? Enter your ZIP below — you can
                choose free hand delivery in 1–2 business days at payment.
              </p>
            </div>

            {items.some((i) => i.product.preOrder) && (
              <div className="border border-champagne/60 bg-champagne/5 px-6 py-5 mb-8">
                <p className="eyebrow mb-2">Pre-order</p>
                <p className="text-ink" style={{ fontSize: 13, lineHeight: 1.7 }}>
                  {PRE_ORDER_NOTE} Everything else in your bag ships right away.
                </p>
              </div>
            )}

            {unavailable.length > 0 && (
              <div className="border border-ember/60 bg-ember/10 px-6 py-6 mb-8">
                <p className="eyebrow mb-3">Unavailable</p>
                <p className="text-ink" style={{ fontSize: 14, lineHeight: 1.7 }}>
                  {unavailable.map((i) => `${i.product.name} · ${i.size}`).join(", ")} cannot be
                  purchased right now. Please remove{" "}
                  {unavailable.length === 1 ? "it" : "them"} from your bag to continue.
                </p>
              </div>
            )}

            {mounted && unavailable.length === 0 && !confirmedZip && (
              <div className="border border-ash px-6 py-8 mb-8">
                <p className="eyebrow mb-3">Delivery ZIP code</p>
                <p className="text-smoke mb-5" style={{ fontSize: 13, lineHeight: 1.7 }}>
                  We use this to check whether your address qualifies for complimentary
                  local delivery in {LOCAL_DELIVERY_COUNTY}.
                </p>
                <div className="flex flex-wrap gap-3">
                  <input
                    value={zipInput}
                    onChange={(e) => setZipInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") confirmZip();
                    }}
                    inputMode="numeric"
                    maxLength={10}
                    placeholder="76502"
                    aria-label="Delivery ZIP code"
                    className="border border-ash bg-transparent px-4 py-3 text-ink outline-none focus:border-champagne"
                    style={{ fontSize: 14, width: 160 }}
                  />
                  <button
                    type="button"
                    onClick={confirmZip}
                    className="bg-noir text-bone px-8 py-3 tracking-[0.18em] uppercase"
                    style={{ fontSize: 11 }}
                  >
                    Continue
                  </button>
                </div>
                {zipError && (
                  <p className="text-ember mt-3" style={{ fontSize: 12 }}>
                    {zipError}
                  </p>
                )}
              </div>
            )}

            {mounted && unavailable.length === 0 && confirmedZip && (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3 border border-ash px-6 py-4 mb-6">
                  <p className="text-ink" style={{ fontSize: 13, lineHeight: 1.7 }}>
                    {zipIsLocal ? (
                      <>
                        <span className="text-champagne">Free local delivery</span> available for{" "}
                        {confirmedZip} — select it at payment for 1–2 business days, or ship{" "}
                        {shipping === 0
                          ? "complimentary standard"
                          : `standard for $${shipping.toFixed(2)}`}
                        , 3–7 business days.
                      </>
                    ) : (
                      <>
                        Shipping to {confirmedZip} ·{" "}
                        {shipping === 0
                          ? "complimentary standard shipping"
                          : `$${shipping.toFixed(2)} standard shipping`}
                        , 3–7 business days.
                      </>
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={() => setConfirmedZip(null)}
                    className="link-champagne text-smoke uppercase tracking-[0.18em]"
                    style={{ fontSize: 11 }}
                  >
                    Change ZIP
                  </button>
                </div>
                <GuestCheckout
                  key={confirmedZip}
                  lines={lines}
                  postalCode={confirmedZip}
                  returnUrl={`${window.location.origin}/checkout/return?session_id={CHECKOUT_SESSION_ID}`}
                />
              </>
            )}
          </>
        )}
      </section>
      <div className="pb-20 lg:pb-0" />
      <Footer />
    </div>
  );
}
