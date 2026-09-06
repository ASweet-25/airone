import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useCart } from "@/lib/cart-context";
import { getStripeEnvironment } from "@/lib/stripe";
import { getCheckoutSummary } from "@/utils/payments.functions";
import { isPreOrderDescription, PRE_ORDER_NOTE } from "@/lib/mock-data";

export const Route = createFileRoute("/checkout/return")({
  validateSearch: (search: Record<string, unknown>): { session_id?: string } => ({
    session_id: typeof search.session_id === "string" ? search.session_id : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Order confirmed — AIRONÉ" },
      { name: "description", content: "Your AIRONÉ order is confirmed. A receipt is emailed after checkout — no account required." },
      { property: "og:title", content: "Order confirmed — AIRONÉ" },
      { property: "og:description", content: "Your AIRONÉ order is confirmed." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ReturnPage,
});

interface Summary {
  email: string | null;
  orderNumber: string | null;
  amountTotal: number | null;
  currency: string | null;
  items: { description: string; quantity: number; amount: number }[];
}


function ReturnPage() {
  const { session_id: sessionId } = Route.useSearch();
  const [summary, setSummary] = useState<Summary | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { clear } = useCart();

  useEffect(() => {
    if (!sessionId) return;
    let cancelled = false;
    (async () => {
      try {
        const result = await getCheckoutSummary({
          data: { sessionId, environment: getStripeEnvironment() },
        });
        if (cancelled) return;
        if ("error" in result) setError(result.error);
        else {
          setSummary(result);
          // The order is paid — the bag has served its purpose.
          clear();
        }
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : "Something went wrong.");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [sessionId, clear]);



  return (
    <div className="bg-bone min-h-screen">
      <Header />
      <section className="mx-auto max-w-[620px] px-6 py-32 text-center">
        <p className="eyebrow mb-6">Confirmed</p>
        <h1 className="font-display text-ink mb-6" style={{ fontSize: "clamp(40px, 6vw, 64px)", lineHeight: 1.1 }}>
          Thank you.
        </h1>

        {!sessionId && <p className="text-smoke">No order information found.</p>}
        {error && <p className="text-ember" style={{ fontSize: 14 }}>{error}</p>}

        {summary && (
          <>
            <p className="text-smoke mb-10" style={{ fontSize: 15, lineHeight: 1.8 }}>
              Your order is confirmed{summary.email ? ` and a receipt is on its way to ${summary.email}` : ""}.
              <br />
              <span className="text-ink" style={{ fontSize: 13 }}>
                Order {summary.orderNumber ?? sessionId?.slice(-10).toUpperCase()}
              </span>
            </p>

            {summary.items.length > 0 && (
              <ul className="border-t border-ash mb-8 text-left">
                {summary.items.map((item, idx) => (
                  <li key={idx} className="flex justify-between gap-5 py-3 border-b border-ash">
                    <span className="text-ink" style={{ fontSize: 14 }}>
                      {item.description} × {item.quantity}
                      {isPreOrderDescription(item.description) && (
                        <span className="ml-2 text-champagne uppercase" style={{ fontSize: 10, letterSpacing: "0.18em" }}>
                          Pre-order
                        </span>
                      )}
                    </span>
                    <span className="text-ink" style={{ fontSize: 14 }}>
                      ${(item.amount / 100).toFixed(2)}
                    </span>
                  </li>
                ))}
                <li className="flex justify-between gap-5 py-3">
                  <span className="eyebrow">Total paid</span>
                  <span className="text-ink" style={{ fontSize: 14 }}>
                    ${((summary.amountTotal ?? 0) / 100).toFixed(2)}
                  </span>
                </li>
              </ul>
            )}
            {summary.items.some((i) => isPreOrderDescription(i.description)) && (
              <p className="text-champagne text-left" style={{ fontSize: 13, lineHeight: 1.7 }}>
                {PRE_ORDER_NOTE}
              </p>
            )}
          </>
        )}


        <div className="mt-12 flex flex-wrap justify-center gap-6">
          <Link to="/orders" className="link-champagne text-ink" style={{ fontSize: 13 }}>
            Track this order →
          </Link>
          <Link to="/collections" className="link-champagne text-ink" style={{ fontSize: 13 }}>
            Continue browsing →
          </Link>
        </div>

      </section>
      <Footer />
    </div>
  );
}
