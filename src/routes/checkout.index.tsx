import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useCart } from "@/lib/cart-context";
import { cartToLines } from "@/lib/price-map";
import { GuestCheckout } from "@/components/checkout/GuestCheckout";

export const Route = createFileRoute("/checkout/")({
  head: () => ({
    meta: [
      { title: "Checkout — AIRONÉ" },
      { name: "description", content: "Complete your AIRONÉ order. No account required — subscribe to refills or buy once." },
      { property: "og:title", content: "Checkout — AIRONÉ" },
      { property: "og:description", content: "Complete your AIRONÉ order. No account required." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const { items, subtotal } = useCart();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const lines = cartToLines(items);
  const hasSubscription = items.some((i) => i.subscribe);

  return (
    <div className="bg-bone min-h-screen">
      <Header />
      <section className="mx-auto max-w-[900px] px-6 py-24 lg:py-32">
        <p className="eyebrow mb-6">Checkout</p>
        <h1 className="font-display text-ink mb-4" style={{ fontSize: "clamp(40px, 6vw, 64px)", lineHeight: 1.1 }}>
          Complete your order.
        </h1>
        <p className="text-smoke mb-12" style={{ fontSize: 14, lineHeight: 1.7 }}>
          No account needed. {hasSubscription
            ? "Your refill subscription renews monthly and can be paused or cancelled anytime from the link on your confirmation."
            : "Enter your details below — we'll email your receipt."}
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
                  key={i.product.slug + i.size + String(i.subscribe)}
                  className="flex justify-between gap-5 py-4 border-b border-ash"
                >
                  <span className="text-ink" style={{ fontSize: 14 }}>
                    {i.product.name} · {i.size} × {i.quantity}
                    {i.subscribe && (
                      <span className="text-champagne ml-2" style={{ fontSize: 11, letterSpacing: "0.14em" }}>
                        SUBSCRIPTION
                      </span>
                    )}
                  </span>
                  <span className="text-ink" style={{ fontSize: 14 }}>
                    ${(i.price * i.quantity).toFixed(2).replace(/\.00$/, "")}
                  </span>
                </li>
              ))}
            </ul>
            <div className="flex justify-between items-baseline mb-10">
              <span className="eyebrow">Subtotal</span>
              <span className="font-display text-3xl text-ink">${subtotal.toFixed(2).replace(/\.00$/, "")}</span>
            </div>

            {mounted && (
              <GuestCheckout
                lines={lines}
                returnUrl={`${window.location.origin}/checkout/return?session_id={CHECKOUT_SESSION_ID}`}
              />
            )}
          </>
        )}
      </section>
      <div className="pb-20 lg:pb-0" />
      <Footer />
    </div>
  );
}
