import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { getStripeEnvironment } from "@/lib/stripe";
import { getCheckoutSummary, redeemPortalToken } from "@/utils/payments.functions";

export const Route = createFileRoute("/checkout/return")({
  validateSearch: (search: Record<string, unknown>): { session_id?: string } => ({
    session_id: typeof search.session_id === "string" ? search.session_id : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Order confirmed — AIRONÉ" },
      { name: "description", content: "Your AIRONÉ order is confirmed. Manage your refill subscription anytime — no account required." },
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
  isSubscription: boolean;
  manageToken: string | null;
}

function ReturnPage() {
  const { session_id: sessionId } = Route.useSearch();
  const [summary, setSummary] = useState<Summary | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [opening, setOpening] = useState(false);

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
        else setSummary(result);
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : "Something went wrong.");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [sessionId]);

  const openPortal = async () => {
    if (!summary?.manageToken) return;
    setOpening(true);
    try {
      const result = await redeemPortalToken({
        data: {
          token: summary.manageToken,
          returnUrl: window.location.origin + "/account",
          environment: getStripeEnvironment(),
        },
      });
      if ("error" in result) setError(result.error);
      else window.open(result.url, "_blank", "noopener");
    } finally {
      setOpening(false);
    }
  };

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
            <p className="text-smoke" style={{ fontSize: 15, lineHeight: 1.8 }}>
              Your order is confirmed{summary.email ? ` and a receipt is on its way to ${summary.email}` : ""}.
            </p>

            {summary.isSubscription && (
              <div className="mt-12 border border-ash bg-ivory px-6 py-8 text-left">
                <p className="eyebrow mb-3">Your subscription</p>
                <p className="text-smoke" style={{ fontSize: 14, lineHeight: 1.8 }}>
                  Refills renew monthly at 15% off. There is no account to create — use the button
                  below to pause, skip, change your card, or cancel. You can always request a fresh
                  link from the manage page using your email.
                </p>
                <button
                  onClick={openPortal}
                  disabled={opening || !summary.manageToken}
                  className="mt-6 h-13 w-full bg-ink px-8 py-4 uppercase text-bone transition-colors hover:bg-ember disabled:opacity-40"
                  style={{ fontSize: 12, letterSpacing: "0.2em" }}
                >
                  {opening ? "Opening…" : "Manage subscription"}
                </button>
              </div>
            )}
          </>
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
