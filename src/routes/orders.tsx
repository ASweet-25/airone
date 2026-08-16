import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { lookupOrder, type OrderLookupResult } from "@/utils/orders.functions";

export const Route = createFileRoute("/orders")({
  head: () => ({
    meta: [
      { title: "Track your order — AIRONÉ" },
      {
        name: "description",
        content:
          "Look up an AIRONÉ order with your order number and email to see status and tracking. No account required.",
      },
      { property: "og:title", content: "Track your order — AIRONÉ" },
      { property: "og:description", content: "Check the status and tracking of your AIRONÉ order." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: OrderLookupPage,
});

const STATUS_LABEL: Record<string, string> = {
  new: "Received",
  processing: "In preparation",
  packed: "Packed",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
  refunded: "Refunded",
};

function OrderLookupPage() {
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");
  const [order, setOrder] = useState<OrderLookupResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setOrder(null);
    try {
      const result = await lookupOrder({ data: { orderNumber, email } });
      if ("error" in result) setError(result.error);
      else setOrder(result.order);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const money = (cents: number | null, currency: string | null) =>
    cents == null ? "—" : `$${(cents / 100).toFixed(2)}${currency && currency !== "usd" ? ` ${currency.toUpperCase()}` : ""}`;

  return (
    <div className="bg-bone min-h-screen">
      <Header />
      <section className="mx-auto max-w-[720px] px-6 py-24 lg:py-32">
        <p className="eyebrow mb-6">Order status</p>
        <h1
          className="font-display text-ink mb-4"
          style={{ fontSize: "clamp(36px, 5.5vw, 56px)", lineHeight: 1.1 }}
        >
          Track your order.
        </h1>
        <p className="text-smoke mb-10" style={{ fontSize: 14, lineHeight: 1.7 }}>
          Enter the order number from your confirmation along with the email used at checkout.
        </p>

        <form onSubmit={onSubmit} className="space-y-5 mb-12">
          <div>
            <label className="eyebrow block mb-2" htmlFor="orderNumber">
              Order number
            </label>
            <input
              id="orderNumber"
              value={orderNumber}
              onChange={(e) => setOrderNumber(e.target.value)}
              placeholder="AIR-1001"
              required
              className="w-full border border-ash bg-transparent px-4 py-3 text-ink outline-none focus:border-champagne"
              style={{ fontSize: 14 }}
            />
          </div>
          <div>
            <label className="eyebrow block mb-2" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              className="w-full border border-ash bg-transparent px-4 py-3 text-ink outline-none focus:border-champagne"
              style={{ fontSize: 14 }}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="border border-ink px-8 py-3 text-ink hover:bg-ink hover:text-bone transition-colors disabled:opacity-50"
            style={{ fontSize: 12, letterSpacing: "0.16em", textTransform: "uppercase" }}
          >
            {loading ? "Looking up…" : "Find order"}
          </button>
        </form>

        {error && (
          <div className="border border-ember/60 bg-ember/10 px-6 py-5">
            <p className="text-ink" style={{ fontSize: 14 }}>
              {error}
            </p>
          </div>
        )}

        {order && (
          <div className="border-t border-ash pt-8">
            <div className="flex flex-wrap justify-between gap-4 mb-8">
              <div>
                <p className="eyebrow mb-2">{order.orderNumber}</p>
                <p className="text-smoke" style={{ fontSize: 13 }}>
                  Placed {new Date(order.placedAt).toLocaleDateString()}
                </p>
              </div>
              <p className="font-display text-ink text-3xl">
                {STATUS_LABEL[order.status] ?? order.status}
              </p>
            </div>

            <ul className="border-t border-ash mb-6">
              {order.items.map((item, idx) => (
                <li key={idx} className="flex justify-between gap-5 py-3 border-b border-ash">
                  <span className="text-ink" style={{ fontSize: 14 }}>
                    {item.description} × {item.quantity}
                  </span>
                  <span className="text-ink" style={{ fontSize: 14 }}>
                    {money(item.amount, order.currency)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex justify-between items-baseline mb-8">
              <span className="eyebrow">Total</span>
              <span className="text-ink" style={{ fontSize: 15 }}>
                {money(order.amountTotal, order.currency)}
              </span>
            </div>

            {order.trackingNumber ? (
              <div className="border border-ash px-6 py-5">
                <p className="eyebrow mb-3">Tracking</p>
                <p className="text-ink" style={{ fontSize: 14, lineHeight: 1.7 }}>
                  {order.carrier ? `${order.carrier} · ` : ""}
                  {order.trackingUrl ? (
                    <a
                      href={order.trackingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-champagne"
                    >
                      {order.trackingNumber}
                    </a>
                  ) : (
                    order.trackingNumber
                  )}
                </p>
              </div>
            ) : (
              <p className="text-smoke" style={{ fontSize: 13, lineHeight: 1.7 }}>
                Tracking appears here as soon as your order leaves our studio
                {order.shipTo ? ` for ${order.shipTo}` : ""}.
              </p>
            )}
          </div>
        )}
      </section>
      <div className="pb-20 lg:pb-0" />
      <Footer />
    </div>
  );
}
