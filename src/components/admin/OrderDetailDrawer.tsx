import { useEffect, useState } from "react";
import { Check, Copy, ExternalLink, Printer, X } from "lucide-react";
import {
  type AdminOrderDetail,
  type FulfillmentStatus,
  FULFILLMENT_STATUSES,
  getAdminOrder,
  refundAdminOrder,
  deleteFulfillment,
  updateFulfillment,
} from "@/utils/admin-orders.functions";
import { getAdminEnv } from "@/lib/admin-env";
import { CARRIERS, STATUS_LABEL, money, trackingLink } from "@/components/admin/fulfillment";
import { isPreOrderDescription } from "@/lib/mock-data";

function addressLines(address: AdminOrderDetail["shipping"]): string[] {
  if (!address) return [];
  return [
    address.name,
    address.line1,
    address.line2,
    [address.city, address.state, address.postalCode].filter(Boolean).join(", "),
    address.country,
  ].filter(Boolean) as string[];
}

function AddressBlock({
  label,
  address,
  copyable,
}: {
  label: string;
  address: AdminOrderDetail["shipping"];
  copyable?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const lines = addressLines(address);

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <p className="text-[11px] uppercase tracking-[0.2em] text-ash">{label}</p>
        {copyable && lines.length > 0 && (
          <button
            type="button"
            className="flex items-center gap-1 text-[11px] uppercase tracking-[0.15em] text-smoke hover:text-ink"
            onClick={() => {
              void navigator.clipboard.writeText(lines.join("\n"));
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            }}
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied" : "Copy"}
          </button>
        )}
      </div>
      {lines.length ? (
        <address className="mt-2 not-italic text-sm leading-relaxed text-ink">
          {lines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </address>
      ) : (
        <p className="mt-2 text-sm text-smoke">Not collected</p>
      )}
    </div>
  );
}

function printPackingSlip(order: AdminOrderDetail) {
  const rows = order.lineItems
    .map(
      (item) =>
        `<tr><td>${item.quantity} ×</td><td>${item.description}</td><td style="text-align:right">${money(item.amount, order.currency)}</td></tr>`,
    )
    .join("");
  const ship = addressLines(order.shipping).join("<br/>") || "Not collected";
  const html = `<!doctype html><html><head><title>Packing slip ${order.id}</title>
<style>body{font-family:Georgia,serif;color:#111;padding:40px;max-width:640px}
h1{letter-spacing:.3em;font-size:18px;text-transform:uppercase}
table{width:100%;border-collapse:collapse;margin-top:16px;font-size:14px}
td{padding:6px 0;border-bottom:1px solid #eee}
.meta{font-size:12px;color:#666;line-height:1.7}</style></head>
<body onload="window.print()">
<h1>Aironé</h1>
<p class="meta">Order ${order.id}<br/>${new Date(order.created).toLocaleString()}</p>
<h3>Ship to</h3><p class="meta">${ship}${order.phone ? `<br/>${order.phone}` : ""}${order.email ? `<br/>${order.email}` : ""}</p>
<table>${rows}</table>
<p class="meta" style="margin-top:16px">Subtotal ${money(order.amountSubtotal, order.currency)} ·
Shipping ${money(order.amountShipping, order.currency)} · Tax ${money(order.amountTax, order.currency)}<br/>
<strong>Total ${money(order.amountTotal, order.currency)}</strong></p>
<p class="meta">Thank you for choosing Aironé.</p>
</body></html>`;
  const win = window.open("", "_blank", "width=720,height=900");
  if (win) {
    win.document.write(html);
    win.document.close();
  }
}

export function OrderDetailDrawer({
  sessionId,
  token,
  onClose,
  onSaved,
}: {
  sessionId: string;
  token: string;
  onClose: () => void;
  onSaved?: () => void;
}) {
  const [order, setOrder] = useState<AdminOrderDetail | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<string | null>(null);

  const [status, setStatus] = useState<FulfillmentStatus>("new");
  const [carrier, setCarrier] = useState("");
  const [tracking, setTracking] = useState("");
  const [trackingUrl, setTrackingUrl] = useState("");
  const [notes, setNotes] = useState("");
  const [priority, setPriority] = useState(false);

  useEffect(() => {
    let active = true;
    setOrder(null);
    setError(null);
    getAdminOrder({ data: { token, sessionId, environment: getAdminEnv() } })
      .then((result) => {
        if (!active) return;
        if ("error" in result) {
          setError(result.error);
          return;
        }
        setOrder(result.order);
        const f = result.order.fulfillment;
        setStatus(f.status);
        setCarrier(f.carrier ?? "");
        setTracking(f.trackingNumber ?? "");
        setTrackingUrl(f.trackingUrl ?? "");
        setNotes(f.notes ?? "");
        setPriority(f.priority);
      })
      .catch((e: unknown) => active && setError(e instanceof Error ? e.message : "Failed to load"));
    return () => {
      active = false;
    };
  }, [sessionId, token]);

  async function save() {
    setSaving(true);
    setError(null);
    try {
      const result = await updateFulfillment({
        data: {
          token,
          sessionId,
          status,
          carrier,
          trackingNumber: tracking,
          trackingUrl,
          notes,
          priority,
        },
      });
      if ("error" in result) setError(result.error);
      else {
        setSavedAt(new Date().toLocaleTimeString());
        onSaved?.();
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to save");
    } finally {
      setSaving(false);
    }
  }

  async function refund() {
    if (!order?.paymentIntentId) return;
    if (!window.confirm("Refund this order in full? This cannot be undone.")) return;
    setSaving(true);
    const result = await refundAdminOrder({
      data: {
        token,
        environment: getAdminEnv(),
        paymentIntentId: order.paymentIntentId,
      },
    });
    setSaving(false);
    if ("error" in result) setError(result.error);
    else {
      setOrder({ ...order, refunded: true });
      onSaved?.();
    }
  }

  async function resetFulfillment() {
    if (!window.confirm("Reset fulfillment for this order? Status, tracking and notes are cleared."))
      return;
    setSaving(true);
    setError(null);
    const result = await deleteFulfillment({ data: { token, sessionIds: [sessionId] } });
    setSaving(false);
    if ("error" in result) {
      setError(result.error);
      return;
    }
    setStatus("new");
    setCarrier("");
    setTracking("");
    setTrackingUrl("");
    setNotes("");
    setPriority(false);
    setSavedAt(new Date().toLocaleTimeString());
    onSaved?.();
  }


  const link = order ? trackingLink(order) : null;
  const inputClass =
    "mt-1 w-full border border-ash/50 bg-ivory px-3 py-2 text-sm text-ink outline-none focus:border-champagne";

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        type="button"
        aria-label="Close order"
        className="absolute inset-0 bg-noir/60"
        onClick={onClose}
      />
      <div className="relative h-full w-full max-w-lg overflow-y-auto bg-ivory p-6 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4">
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
          <div className="mt-6 space-y-8">
            {/* Fulfillment control */}
            <section className="border border-ash/40 bg-white p-4">
              <div className="flex items-center justify-between">
                <p className="text-[11px] uppercase tracking-[0.2em] text-ash">Fulfillment</p>
                <label className="flex items-center gap-2 text-xs text-smoke">
                  <input
                    type="checkbox"
                    checked={priority}
                    onChange={(e) => setPriority(e.target.checked)}
                  />
                  Priority
                </label>
              </div>

              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <label className="block text-xs uppercase tracking-[0.15em] text-smoke">
                  Status
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as FulfillmentStatus)}
                    className={inputClass}
                  >
                    {FULFILLMENT_STATUSES.map((value) => (
                      <option key={value} value={value}>
                        {STATUS_LABEL[value]}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block text-xs uppercase tracking-[0.15em] text-smoke">
                  Carrier
                  <select
                    value={carrier}
                    onChange={(e) => setCarrier(e.target.value)}
                    className={inputClass}
                  >
                    <option value="">—</option>
                    {CARRIERS.map((value) => (
                      <option key={value} value={value}>
                        {value}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block text-xs uppercase tracking-[0.15em] text-smoke">
                  Tracking number
                  <input
                    value={tracking}
                    onChange={(e) => setTracking(e.target.value)}
                    className={inputClass}
                    placeholder="1Z…"
                  />
                </label>
                <label className="block text-xs uppercase tracking-[0.15em] text-smoke">
                  Tracking link (optional)
                  <input
                    value={trackingUrl}
                    onChange={(e) => setTrackingUrl(e.target.value)}
                    className={inputClass}
                    placeholder="https://"
                  />
                </label>
              </div>

              <label className="mt-3 block text-xs uppercase tracking-[0.15em] text-smoke">
                Internal notes
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  className={inputClass}
                  placeholder="Packing, gift note, customer requests…"
                />
              </label>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => void save()}
                  disabled={saving}
                  className="bg-noir px-5 py-2 text-xs uppercase tracking-[0.2em] text-champagne disabled:opacity-50"
                >
                  {saving ? "Saving…" : "Save"}
                </button>
                <button
                  type="button"
                  onClick={() => printPackingSlip(order)}
                  className="flex items-center gap-2 border border-ash/50 px-4 py-2 text-xs uppercase tracking-[0.2em] text-ink"
                >
                  <Printer className="h-3.5 w-3.5" /> Packing slip
                </button>
                {link && (
                  <a
                    href={link}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-xs uppercase tracking-[0.15em] text-smoke underline"
                  >
                    Track <ExternalLink className="h-3 w-3" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => void resetFulfillment()}
                  disabled={saving}
                  className="border border-ember/40 px-4 py-2 text-xs uppercase tracking-[0.2em] text-ember disabled:opacity-40"
                >
                  Reset
                </button>
                {savedAt && <span className="text-xs text-smoke">Saved {savedAt}</span>}

              </div>
            </section>

            {/* Customer */}
            <section className="space-y-2">
              <p className="text-[11px] uppercase tracking-[0.2em] text-ash">Customer</p>
              <p className="text-sm text-ink">{order.name ?? "—"}</p>
              {order.email && (
                <a href={`mailto:${order.email}`} className="block text-sm text-smoke underline">
                  {order.email}
                </a>
              )}
              {order.phone && (
                <a href={`tel:${order.phone}`} className="block text-sm text-smoke underline">
                  {order.phone}
                </a>
              )}
              <p className="text-xs text-smoke">
                Placed {new Date(order.created).toLocaleString()}
              </p>
            </section>

            <div className="grid gap-6 sm:grid-cols-2">
              <AddressBlock label="Ship to" address={order.shipping} copyable />
              <AddressBlock label="Bill to" address={order.billing} />
            </div>

            {/* Items */}
            <section>
              <p className="text-[11px] uppercase tracking-[0.2em] text-ash">Items</p>
              <ul className="mt-2 space-y-2 text-sm">
                {order.lineItems.map((item, index) => (
                  <li key={`${item.description}-${index}`} className="flex justify-between gap-4">
                    <span className="text-ink">
                      {item.quantity} × {item.description}
                      {isPreOrderDescription(item.description ?? "") && (
                        <span className="ml-2 text-[10px] uppercase tracking-[0.18em] text-champagne">
                          Pre-order
                        </span>
                      )}
                    </span>
                    <span className="tabular-nums text-smoke">
                      {money(item.amount, order.currency)}
                    </span>
                  </li>
                ))}
              </ul>
              <dl className="mt-4 space-y-1 border-t border-ash/30 pt-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-smoke">Subtotal</dt>
                  <dd className="tabular-nums text-ink">
                    {money(order.amountSubtotal, order.currency)}
                  </dd>
                </div>
                {order.discountTotal ? (
                  <div className="flex justify-between">
                    <dt className="text-smoke">
                      Discount {order.discountLabels.length ? `· ${order.discountLabels.join(", ")}` : ""}
                    </dt>
                    <dd className="tabular-nums text-ink">
                      −{money(order.discountTotal, order.currency)}
                    </dd>
                  </div>
                ) : null}
                <div className="flex justify-between">
                  <dt className="text-smoke">Shipping</dt>
                  <dd className="tabular-nums text-ink">
                    {money(order.amountShipping, order.currency)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-smoke">Tax</dt>
                  <dd className="tabular-nums text-ink">{money(order.amountTax, order.currency)}</dd>
                </div>
                <div className="flex justify-between border-t border-ash/30 pt-2">
                  <dt className="text-ink">Total</dt>
                  <dd className="tabular-nums text-ink">
                    {money(order.amountTotal, order.currency)}
                  </dd>
                </div>
              </dl>
            </section>

            {/* Payment */}
            <section className="space-y-1 text-sm">
              <p className="text-[11px] uppercase tracking-[0.2em] text-ash">Payment</p>
              <p className="text-ink">
                {order.refunded ? "Refunded" : order.paymentStatus}
                {order.paymentMethod ? ` · ${order.paymentMethod}` : ""}
              </p>
              {order.receiptUrl && (
                <a
                  href={order.receiptUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-smoke underline"
                >
                  Stripe receipt <ExternalLink className="h-3 w-3" />
                </a>
              )}
              {!order.refunded && order.paymentIntentId && order.paymentStatus === "paid" && (
                <button
                  type="button"
                  onClick={() => void refund()}
                  disabled={saving}
                  className="mt-3 block border border-ember/50 px-4 py-2 text-xs uppercase tracking-[0.2em] text-ember disabled:opacity-50"
                >
                  Refund order
                </button>
              )}
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
