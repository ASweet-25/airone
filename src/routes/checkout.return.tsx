import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useCart } from "@/lib/cart-context";
import { getStripeEnvironment } from "@/lib/stripe";
import { getCheckoutSummary } from "@/utils/payments.functions";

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
          <p className="text-smoke" style={{ fontSize: 15, lineHeight: 1.8 }}>
            Your order is confirmed{summary.email ? ` and a receipt is on its way to ${summary.email}` : ""}.
            <br />
            <span className="text-smoke" style={{ fontSize: 12 }}>
              Order reference {sessionId?.slice(-10).toUpperCase()}
            </span>
          </p>
        )}


        <div className="mt-12">
          <Link to="/collections" className="link-champagne text-ink" style={{ fontSize: 13 }}>
            Continue browsing →
          </Link>
        </div>
      </section>
      <Footer />
    </div>
  );
}
