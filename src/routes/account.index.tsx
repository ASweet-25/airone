import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { EditorialHeader } from "@/components/layout/EditorialHeader";
import { getStripeEnvironment } from "@/lib/stripe";
import { requestPortalLink, redeemPortalToken } from "@/utils/payments.functions";

export const Route = createFileRoute("/account/")({
  validateSearch: (search: Record<string, unknown>): { token?: string } => ({
    token: typeof search.token === "string" ? search.token : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Manage your subscription — AIRONÉ" },
      { name: "description", content: "Pause, skip, or cancel your AIRONÉ refill subscription. No account or password required." },
      { property: "og:title", content: "Manage your subscription — AIRONÉ" },
      { property: "og:description", content: "Pause, skip, or cancel your AIRONÉ refill subscription — no account required." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AccountPage,
});

function AccountPage() {
  const { token } = Route.useSearch();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return;
    (async () => {
      setBusy(true);
      try {
        const result = await redeemPortalToken({
          data: { token, returnUrl: window.location.origin + "/account", environment: getStripeEnvironment() },
        });
        if ("error" in result) setError(result.error);
        else window.location.href = result.url;
      } catch (e) {
        setError(e instanceof Error ? e.message : "This link could not be opened.");
      } finally {
        setBusy(false);
      }
    })();
  }, [token]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      await requestPortalLink({ data: { email, environment: getStripeEnvironment() } });
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="bg-bone min-h-screen">
      <Header />
      <EditorialHeader
        eyebrow="Subscriptions"
        title="No account. No password."
        description="Aironé subscriptions are tied to your email. Enter it below and we'll send a secure link to pause, skip, change your card, or cancel."
      />
      <section className="mx-auto max-w-[480px] px-6 py-24">
        {token && busy && <p className="text-smoke text-center">Opening your subscription…</p>}

        {!token && (
          sent ? (
            <div className="border border-ash bg-ivory px-6 py-8 text-center">
              <p className="eyebrow mb-3">Check your inbox</p>
              <p className="text-smoke" style={{ fontSize: 14, lineHeight: 1.8 }}>
                If {email} has an Aironé subscription, a secure management link is on its way. The
                link is valid for 7 days.
              </p>
            </div>
          ) : (
            <form className="space-y-8" onSubmit={submit}>
              <div>
                <label className="eyebrow block mb-2" htmlFor="sub-email">
                  Email
                </label>
                <input
                  id="sub-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent border-b border-ink/40 focus:border-champagne outline-none py-2 text-ink"
                />
              </div>
              <button
                type="submit"
                disabled={busy}
                className="w-full h-14 bg-ink text-bone hover:bg-ember uppercase transition-colors disabled:opacity-40"
                style={{ fontSize: 12, letterSpacing: "0.2em" }}
              >
                {busy ? "Sending…" : "Send management link"}
              </button>
            </form>
          )
        )}

        {error && (
          <p className="mt-8 text-center text-ember" style={{ fontSize: 13 }}>
            {error}
          </p>
        )}
      </section>
      <Footer />
    </div>
  );
}
