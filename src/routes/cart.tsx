import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useCart } from "@/lib/cart-context";
import { PRE_ORDER_NOTE } from "@/lib/mock-data";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Bag — AIRONÉ" },
      { name: "description", content: "Review your AIRONÉ bag — signature fragrance refills and scent systems. Save 15% on three or more items." },
      { property: "og:title", content: "Your Bag — AIRONÉ" },
      { property: "og:description", content: "Review your AIRONÉ bag before checkout. Save 15% on three or more items." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => {
    const { items, subtotal, bulkEligible, discount, bundleDiscount, bundleCount, total, count } = useCart();

    return (
      <div className="bg-bone min-h-screen">
        <Header />
        <section className="mx-auto max-w-[840px] px-6 py-32">
          <p className="eyebrow mb-6">Your Bag</p>
          <h1 className="font-display text-ink mb-16" style={{ fontSize: 72, lineHeight: 1 }}>The bag.</h1>
          {items.length === 0 ? (
            <p className="text-smoke" style={{ fontSize: 16 }}>
              Your bag is quiet. <Link to="/collections" className="link-champagne text-ink ml-2">Begin →</Link>
            </p>
          ) : (
            <>
              <ul className="border-t border-ash">
                {items.map((i) => (
                  <li key={i.product.slug + i.size} className="flex justify-between gap-5 py-6 border-b border-ash">
                    <div className="flex gap-5">
                      <div className="w-20 h-20 bg-ivory flex items-center justify-center text-champagne shrink-0 overflow-hidden">
                        {i.product.image ? (
                          <img src={i.product.image} alt={i.product.name} className="w-full h-full object-contain p-1" loading="lazy" />
                        ) : (
                          <span className="font-display text-lg">{i.product.name.slice(0, 2).toUpperCase()}</span>
                        )}
                      </div>
                      <div>
                      <p className="font-display text-2xl">{i.product.name}</p>
                      <p className="text-smoke" style={{ fontSize: 13 }}>{i.size} × {i.quantity}</p>
                      {i.product.preOrder && (
                        <p className="text-champagne mt-1 uppercase" style={{ fontSize: 10, letterSpacing: "0.18em" }}>Pre-order</p>
                      )}
                      </div>
                    </div>
                    <p className="text-ink">${(i.price * i.quantity).toFixed(0)}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-12 space-y-3">
                <div className="flex justify-between items-baseline">
                  <span className="eyebrow">Subtotal</span>
                  <span className="text-ink">${subtotal.toFixed(2).replace(/\.00$/, "")}</span>
                </div>
                {bundleCount > 0 && (
                  <div className="flex justify-between items-baseline text-champagne">
                    <span className="eyebrow">Scent + system · $10 off each</span>
                    <span>−${bundleDiscount.toFixed(2)}</span>
                  </div>
                )}
                {bulkEligible && (
                  <div className="flex justify-between items-baseline text-champagne">
                    <span className="eyebrow">Bulk discount · 15%</span>
                    <span>−${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between items-baseline pt-3 border-t border-ash">
                  <span className="eyebrow">Total</span>
                  <span className="font-display text-4xl">${total.toFixed(2).replace(/\.00$/, "")}</span>
                </div>
              </div>
              <p className="mt-4 text-smoke" style={{ fontSize: 12, lineHeight: 1.7 }}>
                {bulkEligible
                  ? "15% off your entire purchase is applied at checkout."
                  : `Add ${3 - count} more item${3 - count === 1 ? "" : "s"} to save 15% on your entire purchase.`}
              </p>
              {items.some((i) => i.product.preOrder) && (
                <p className="mt-3 text-champagne" style={{ fontSize: 12, lineHeight: 1.7 }}>
                  {PRE_ORDER_NOTE}
                </p>
              )}
              <Link
                to="/checkout"
                className="mt-10 flex h-14 w-full items-center justify-center bg-ink uppercase text-bone transition-colors hover:bg-ember"
                style={{ fontSize: 12, letterSpacing: "0.18em" }}
              >
                Checkout
              </Link>
              <p className="mt-4 text-center text-smoke" style={{ fontSize: 12 }}>
                No account required — a receipt is emailed after checkout.
              </p>

            </>
          )}
        </section>
        <Footer />
      </div>
    );
  },
});
