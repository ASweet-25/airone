import { useEffect, useState } from "react";
import { X } from "lucide-react";
import {
  type AdminOrderDetail,
  getAdminOrder,
} from "@/utils/admin-orders.functions";
import { getStripeEnvironment } from "@/lib/stripe";

function money(cents: number | null | undefined, currency: string) {
  if (cents == null) return "—";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency.toUpperCase(),
  }).format(cents / 100);
}

function AddressBlock({
  label,
  address,
}: {
  label: string;
  address: AdminOrderDetail["shipping"];
}) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-[0.2em] text-ash">{label}</p>
      {address ? (
        <address className="mt-2 not-italic text-sm leading-relaxed text-ink">
          {address.name && <>{address.name}<br /></>}
          {address.line1 && <>{address.line1}<br /></>}
          {address.line2 && <>{address.line2}<br /></>}
          {[address.city, address.state, address.postalCode].filter(Boolean).join(", ")}
          {address.country && <><br />{address.country}</>}
        </address>
      ) : (
        <p className="mt-2 text-sm text-smoke">Not collected</p>
      )}
    </div>
  );
}

export function OrderDetailDrawer({
  sessionId,
  token,
  onClose,
}: {
  sessionId: string;
  token: string;
  onClose: () => void;
}) {
  const [order, setOrder] = useState<AdminOrderDetail | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setOrder(null);
    setError(null);
    getAdminOrder({
      data: { token, sessionId, environment: getStripeEnvironment() },
    })
      .then((result) => {
        if (!active) return;
        if ("error" in result) setError(result.error);
        else setOrder(result.order);
      })
      .catch((e: unknown) => active && setError(e instanceof Error ? e.message : "Failed to load"));
    return () => {
      active = false;
    };
  }, [sessionId, token]);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        type="button"
        aria-label="Close order"
        className="absolute inset-0 bg-noir/60"
        onClick={onClose}
      />
      <div className="relative h-full w-full max-w-md overflow-y-auto bg-ivory p-6 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-ash">Order</p>
            <p className="mt-1 font-mono text-xs break-all text-smoke">{sessionId}</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="p-1 text-ink">
            <X className="h-5 w-5" />
          </button>
        </div>

        {error && <p className="mt-6 text-sm text-ember">{error}</p>}
        {!order && !error && <p className="mt-6 text-sm text-smoke">Loading…</p>}

        {order && (
          <div className="mt-6 space-y-7">
            <div className="space-y-1">
              <p className="text-lg text-ink">{order.email ?? "No email"}</p>
              {order.name && <p className="text-sm text-smoke">{order.name}</p>}
              <p className="text-sm text-smoke">
                {new Date(order.created).toLocaleString()} · {order.paymentStatus}
                {order.refunded ? " · refunded" : ""}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <AddressBlock label="Shipping" address={order.shipping} />
              <AddressBlock label="Billing" address={order.billing} />
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-ash">Items</p>
              <ul className="mt-3 space-y-2">
                {order.lineItems.map((item, i) => (
                  <li key={i} className="flex justify-between gap-4 text-sm text-ink">
                    <span>
                      {item.description}
                      <span className="text-smoke"> × {item.quantity}</span>
                    </span>
                    <span className="tabular-nums">{money(item.amount, order.currency)}</span>
                  </li>
                ))}
                {order.lineItems.length === 0 && (
                  <li className="text-sm text-smoke">No line items</li>
                )}
              </ul>
            </div>

            <div className="space-y-1 border-t border-ash/30 pt-4 text-sm">
              <div className="flex justify-between text-smoke">
                <span>Subtotal</span>
                <span className="tabular-nums">{money(order.amountSubtotal, order.currency)}</span>
              </div>
              {(order.discountTotal ?? 0) > 0 && (
                <div className="flex justify-between text-smoke">
                  <span>{order.discountLabels[0] ?? "Discount"}</span>
                  <span className="tabular-nums">
                    −{money(order.discountTotal, order.currency)}
                  </span>
                </div>
              )}
              <div className="flex justify-between pt-1 text-ink">
                <span>Total</span>
                <span className="tabular-nums">{money(order.amountTotal, order.currency)}</span>
              </div>
            </div>

            <div className="space-y-2 border-t border-ash/30 pt-4 text-xs text-smoke">
              {order.paymentMethod && <p>Paid with {order.paymentMethod}</p>}
              {order.paymentIntentId && (
                <p className="font-mono break-all">{order.paymentIntentId}</p>
              )}
              <a
                className="inline-block underline"
                href={`https://dashboard.stripe.com/payments/${order.paymentIntentId ?? ""}`}
                target="_blank"
                rel="noreferrer"
              >
                Open in Stripe
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
