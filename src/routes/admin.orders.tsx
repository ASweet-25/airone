import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Archive, ArchiveRestore, Download, Flag, RefreshCw, Trash2, X } from "lucide-react";
import { ManualOrders } from "@/components/admin/ManualOrders";
import { OrderDetailDrawer } from "@/components/admin/OrderDetailDrawer";
import {
  type AdminOrderRow,
  type FulfillmentStatus,
  adminLogin,
  bulkUpdateFulfillment,
  deleteFulfillment,
  listAdminOrders,
  updateFulfillment,
} from "@/utils/admin-orders.functions";

import {
  STATUS_CLASS,
  STATUS_LABEL,
  downloadCsv,
  money,
  ordersToCsv,
} from "@/components/admin/fulfillment";
import { type AdminStripeEnv, getAdminEnv, setAdminEnv } from "@/lib/admin-env";

export const Route = createFileRoute("/admin/orders")({
  head: () => ({
    meta: [
      { title: "Orders — Aironé Admin" },
      { name: "robots", content: "noindex, nofollow" },
      { name: "description", content: "Internal order dashboard for Aironé." },
      { property: "og:title", content: "Orders — Aironé Admin" },
      { property: "og:description", content: "Internal order dashboard for Aironé." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminOrdersPage,
});

const TOKEN_KEY = "airone_admin_token";

type Tab = "open" | "shipped" | "all" | "refunded" | "archived";

const TABS: { id: Tab; label: string }[] = [
  { id: "open", label: "To fulfill" },
  { id: "shipped", label: "Shipped" },
  { id: "refunded", label: "Refunded" },
  { id: "all", label: "All" },
  { id: "archived", label: "Archived" },
];

const OPEN_STATUSES: FulfillmentStatus[] = ["new", "processing", "packed", "on_hold"];

function Unlock({ onToken }: { onToken: (token: string) => void }) {
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  return (
    <form
      className="mx-auto mt-32 w-full max-w-sm px-6"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        setError(null);
        try {
          const result = await adminLogin({ data: { passcode } });
          if ("error" in result) setError(result.error);
          else {
            sessionStorage.setItem(TOKEN_KEY, result.token);
            onToken(result.token);
          }
        } catch (e2) {
          setError(e2 instanceof Error ? e2.message : "Unable to sign in");
        } finally {
          setBusy(false);
        }
      }}
    >
      <h1 className="font-serif text-2xl text-ink">Aironé Orders</h1>
      <p className="mt-2 text-sm text-smoke">Enter the admin passcode to continue.</p>
      <input
        type="password"
        autoFocus
        value={passcode}
        onChange={(e) => setPasscode(e.target.value)}
        className="mt-6 w-full border border-ash/50 bg-ivory px-4 py-3 text-ink outline-none focus:border-champagne"
        placeholder="Passcode"
      />
      {error && <p className="mt-3 text-sm text-ember">{error}</p>}
      <button
        type="submit"
        disabled={busy || !passcode}
        className="mt-4 w-full bg-noir px-6 py-3 text-xs uppercase tracking-[0.25em] text-champagne disabled:opacity-50"
      >
        {busy ? "Checking…" : "Unlock"}
      </button>
    </form>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-ash/40 bg-white px-4 py-3">
      <p className="text-[10px] uppercase tracking-[0.2em] text-ash">{label}</p>
      <p className="mt-1 font-serif text-xl text-ink">{value}</p>
    </div>
  );
}

function AdminOrdersPage() {
  const [token, setToken] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [orders, setOrders] = useState<AdminOrderRow[]>([]);
  const [totals, setTotals] = useState({
    grossCents: 0,
    paidCount: 0,
    awaitingCount: 0,
    currency: "usd",
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<Tab>("open");
  const [selected, setSelected] = useState<string | null>(null);
  const [checked, setChecked] = useState<string[]>([]);
  const [bulkStatus, setBulkStatus] = useState<FulfillmentStatus | "">("");
  const [bulkCarrier, setBulkCarrier] = useState("");
  const [bulkNotes, setBulkNotes] = useState("");
  const [bulkBusy, setBulkBusy] = useState(false);
  const [env, setEnvState] = useState<AdminStripeEnv>("live");

  useEffect(() => {
    setToken(sessionStorage.getItem(TOKEN_KEY));
    setEnvState(getAdminEnv());
    setReady(true);
  }, []);

  const load = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setError(null);
    try {
      const result = await listAdminOrders({
        data: { token, environment: env, limit: 100 },
      });
      if ("error" in result) {
        setError(result.error);
        if (/authoriz|expired/i.test(result.error)) {
          sessionStorage.removeItem(TOKEN_KEY);
          setToken(null);
        }
      } else {
        setOrders(result.orders);
        setTotals(result.totals);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load orders");
    } finally {
      setLoading(false);
    }
  }, [token, env]);

  useEffect(() => {
    void load();
  }, [load]);

  async function quickStatus(order: AdminOrderRow, status: FulfillmentStatus) {
    if (!token) return;
    setOrders((prev) =>
      prev.map((o) => (o.id === order.id ? { ...o, fulfillment: { ...o.fulfillment, status } } : o)),
    );
    const result = await updateFulfillment({ data: { token, sessionId: order.id, status } });
    if ("error" in result) setError(result.error);
  }

  async function togglePriority(order: AdminOrderRow) {
    if (!token) return;
    const priority = !order.fulfillment.priority;
    setOrders((prev) =>
      prev.map((o) =>
        o.id === order.id ? { ...o, fulfillment: { ...o.fulfillment, priority } } : o,
      ),
    );
    const result = await updateFulfillment({ data: { token, sessionId: order.id, priority } });
    if ("error" in result) setError(result.error);
  }

  function toggleChecked(id: string) {
    setChecked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  async function applyBulk(patch: {
    status?: FulfillmentStatus;
    carrier?: string | null;
    notes?: string | null;
    priority?: boolean;
    archived?: boolean;
  }) {
    if (!token || !checked.length) return;
    setBulkBusy(true);
    setError(null);
    const result = await bulkUpdateFulfillment({
      data: { token, sessionIds: checked, ...patch },
    });
    setBulkBusy(false);
    if ("error" in result) {
      setError(result.error);
      return;
    }
    const map = result.fulfillments;
    setOrders((prev) =>
      prev.map((o) => (map[o.id] ? { ...o, fulfillment: map[o.id]! } : o)),
    );
    setBulkStatus("");
    setBulkCarrier("");
    setBulkNotes("");
  }

  async function removeFulfillment() {
    if (!token || !checked.length) return;
    if (!confirm(`Reset fulfillment for ${checked.length} order(s)? This clears status, tracking and notes.`))
      return;
    setBulkBusy(true);
    setError(null);
    const result = await deleteFulfillment({ data: { token, sessionIds: checked } });
    setBulkBusy(false);
    if ("error" in result) {
      setError(result.error);
      return;
    }
    setOrders((prev) =>
      prev.map((o) =>
        checked.includes(o.id)
          ? {
              ...o,
              fulfillment: {
                status: "new",
                carrier: null,
                trackingNumber: null,
                trackingUrl: null,
                notes: null,
                priority: false,
                archived: false,
                shippedAt: null,
                deliveredAt: null,
                updatedAt: null,
              },
            }
          : o,
      ),
    );
    setChecked([]);
  }


  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    let rows = orders.filter((order) => {
      if (tab === "archived") return order.fulfillment.archived;
      if (order.fulfillment.archived) return false;
      if (tab === "refunded") return order.refunded;
      if (tab === "shipped")
        return ["shipped", "delivered"].includes(order.fulfillment.status);
      if (tab === "open")
        return (
          order.paymentStatus === "paid" &&
          !order.refunded &&
          OPEN_STATUSES.includes(order.fulfillment.status)
        );
      return true;
    });
    if (q) {
      rows = rows.filter((order) =>
        [
          order.email,
          order.name,
          order.id,
          order.phone,
          order.itemSummary,
          order.fulfillment.trackingNumber,
          order.shippingCity,
        ]
          .filter(Boolean)
          .some((value) => String(value).toLowerCase().includes(q)),
      );
    }
    return [...rows].sort((a, b) => {
      if (a.fulfillment.priority !== b.fulfillment.priority) return a.fulfillment.priority ? -1 : 1;
      return b.created.localeCompare(a.created);
    });
  }, [orders, query, tab]);

  const openCount = useMemo(
    () =>
      orders.filter(
        (o) =>
          o.paymentStatus === "paid" &&
          !o.refunded &&
          !o.fulfillment.archived &&
          OPEN_STATUSES.includes(o.fulfillment.status),
      ).length,
    [orders],
  );

  if (!ready) return null;
  if (!token) return <Unlock onToken={setToken} />;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl text-ink">Orders</h1>
          <p className="mt-1 text-xs uppercase tracking-[0.2em] text-ash">
            Live from Stripe · {env === "live" ? "Live payments" : "Test environment"}
          </p>
          <div className="mt-3 inline-flex border border-ash/50">
            {(["live", "sandbox"] as AdminStripeEnv[]).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => {
                  setAdminEnv(option);
                  setEnvState(option);
                }}
                className={`px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] ${
                  env === option ? "bg-noir text-bone" : "text-ash"
                }`}
              >
                {option === "live" ? "Live" : "Test"}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => downloadCsv(`airone-orders-${Date.now()}.csv`, ordersToCsv(visible))}
            disabled={!visible.length}
            className="flex items-center gap-2 border border-ash/50 px-4 py-2 text-xs uppercase tracking-[0.2em] text-ink disabled:opacity-40"
          >
            <Download className="h-3.5 w-3.5" /> Export
          </button>
          <button
            type="button"
            onClick={() => void load()}
            className="flex items-center gap-2 border border-ash/50 px-4 py-2 text-xs uppercase tracking-[0.2em] text-ink"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} /> Refresh
          </button>
          <button
            type="button"
            onClick={() => {
              sessionStorage.removeItem(TOKEN_KEY);
              setToken(null);
            }}
            className="text-xs uppercase tracking-[0.2em] text-smoke underline"
          >
            Lock
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label="Awaiting fulfillment" value={String(openCount)} />
        <Stat label="Paid orders" value={String(totals.paidCount)} />
        <Stat label="Net revenue" value={money(totals.grossCents, totals.currency)} />
        <Stat label="Incomplete checkouts" value={String(totals.awaitingCount)} />
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <div className="flex flex-wrap gap-1">
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-4 py-2 text-xs uppercase tracking-[0.2em] ${
                tab === item.id
                  ? "bg-noir text-champagne"
                  : "border border-ash/40 text-smoke hover:text-ink"
              }`}
            >
              {item.label}
              {item.id === "open" && openCount > 0 ? ` (${openCount})` : ""}
            </button>
          ))}
        </div>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search email, name, item, tracking, order id"
          className="min-w-[240px] flex-1 border border-ash/50 bg-ivory px-3 py-2 text-sm text-ink outline-none focus:border-champagne"
        />
      </div>

      {checked.length > 0 && (
        <div className="mt-6 flex flex-wrap items-center gap-3 border border-noir/20 bg-ink/5 px-4 py-3">
          <span className="text-xs uppercase tracking-[0.2em] text-ink">
            {checked.length} selected
          </span>
          <select
            value={bulkStatus}
            onChange={(e) => {
              const value = e.target.value as FulfillmentStatus | "";
              setBulkStatus(value);
              if (value) void applyBulk({ status: value });
            }}
            disabled={bulkBusy}
            className="border border-ash/50 bg-white px-2 py-1.5 text-xs uppercase tracking-[0.12em] text-ink"
          >
            <option value="">Set status…</option>
            {(Object.keys(STATUS_LABEL) as FulfillmentStatus[]).map((value) => (
              <option key={value} value={value}>
                {STATUS_LABEL[value]}
              </option>
            ))}
          </select>
          <div className="flex items-center gap-1">
            <input
              value={bulkCarrier}
              onChange={(e) => setBulkCarrier(e.target.value)}
              placeholder="Carrier"
              className="w-28 border border-ash/50 bg-white px-2 py-1.5 text-xs text-ink outline-none focus:border-champagne"
            />
            <button
              type="button"
              disabled={bulkBusy || !bulkCarrier.trim()}
              onClick={() => void applyBulk({ carrier: bulkCarrier.trim() })}
              className="border border-ash/50 px-3 py-1.5 text-xs uppercase tracking-[0.15em] text-ink disabled:opacity-40"
            >
              Apply
            </button>
          </div>
          <div className="flex items-center gap-1">
            <input
              value={bulkNotes}
              onChange={(e) => setBulkNotes(e.target.value)}
              placeholder="Internal note"
              className="w-44 border border-ash/50 bg-white px-2 py-1.5 text-xs text-ink outline-none focus:border-champagne"
            />
            <button
              type="button"
              disabled={bulkBusy || !bulkNotes.trim()}
              onClick={() => void applyBulk({ notes: bulkNotes.trim() })}
              className="border border-ash/50 px-3 py-1.5 text-xs uppercase tracking-[0.15em] text-ink disabled:opacity-40"
            >
              Apply
            </button>
          </div>
          <button
            type="button"
            disabled={bulkBusy}
            onClick={() => void applyBulk({ priority: true })}
            className="flex items-center gap-1.5 border border-ash/50 px-3 py-1.5 text-xs uppercase tracking-[0.15em] text-ink disabled:opacity-40"
          >
            <Flag className="h-3.5 w-3.5" /> Flag
          </button>
          <button
            type="button"
            disabled={bulkBusy}
            onClick={() => void applyBulk({ priority: false })}
            className="border border-ash/50 px-3 py-1.5 text-xs uppercase tracking-[0.15em] text-smoke disabled:opacity-40"
          >
            Unflag
          </button>
          <button
            type="button"
            onClick={() =>
              downloadCsv(
                `airone-orders-selected-${Date.now()}.csv`,
                ordersToCsv(visible.filter((o) => checked.includes(o.id))),
              )
            }
            className="flex items-center gap-1.5 border border-ash/50 px-3 py-1.5 text-xs uppercase tracking-[0.15em] text-ink"
          >
            <Download className="h-3.5 w-3.5" /> Export
          </button>
          <button
            type="button"
            disabled={bulkBusy}
            onClick={() => void applyBulk({ archived: true })}
            className="flex items-center gap-1.5 border border-ash/50 px-3 py-1.5 text-xs uppercase tracking-[0.15em] text-ink disabled:opacity-40"
          >
            <Archive className="h-3.5 w-3.5" /> Archive
          </button>
          <button
            type="button"
            disabled={bulkBusy}
            onClick={() => void applyBulk({ archived: false })}
            className="flex items-center gap-1.5 border border-ash/50 px-3 py-1.5 text-xs uppercase tracking-[0.15em] text-smoke disabled:opacity-40"
          >
            <ArchiveRestore className="h-3.5 w-3.5" /> Restore
          </button>
          <button
            type="button"
            disabled={bulkBusy}
            onClick={() => void removeFulfillment()}
            className="flex items-center gap-1.5 border border-ember/40 px-3 py-1.5 text-xs uppercase tracking-[0.15em] text-ember disabled:opacity-40"
          >
            <Trash2 className="h-3.5 w-3.5" /> Reset
          </button>
          <button
            type="button"
            onClick={() => setChecked([])}
            className="ml-auto flex items-center gap-1 text-xs uppercase tracking-[0.15em] text-smoke"
          >
            <X className="h-3.5 w-3.5" /> Clear
          </button>
        </div>
      )}

      {error && <p className="mt-6 text-sm text-ember">{error}</p>}
      {loading && !orders.length && <p className="mt-6 text-sm text-smoke">Loading orders…</p>}
      {!loading && !error && visible.length === 0 && (
        <p className="mt-6 text-sm text-smoke">No orders in this view.</p>
      )}

      {visible.length > 0 && (
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead>
              <tr className="border-b border-ash/40 text-[11px] uppercase tracking-[0.18em] text-ash">
                <th className="py-2 pr-3 font-normal">
                  <input
                    type="checkbox"
                    aria-label="Select all"
                    checked={visible.length > 0 && visible.every((o) => checked.includes(o.id))}
                    onChange={(e) =>
                      setChecked(e.target.checked ? visible.map((o) => o.id) : [])
                    }
                    className="h-4 w-4 accent-[var(--ink)]"
                  />
                </th>
                <th className="py-2 pr-3 font-normal"> </th>
                <th className="py-2 pr-4 font-normal">Date</th>
                <th className="py-2 pr-4 font-normal">Customer</th>
                <th className="py-2 pr-4 font-normal">Items</th>
                <th className="py-2 pr-4 font-normal">Ship to</th>
                <th className="py-2 pr-4 font-normal">Payment</th>
                <th className="py-2 pr-4 font-normal">Fulfillment</th>
                <th className="py-2 text-right font-normal">Total</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((order) => (
                <tr
                  key={order.id}
                  onClick={() => setSelected(order.id)}
                  className={`cursor-pointer border-b border-ash/20 align-top hover:bg-ash/10 ${
                    checked.includes(order.id) ? "bg-champagne/10" : ""
                  }`}
                >
                  <td className="py-3 pr-3" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      aria-label="Select order"
                      checked={checked.includes(order.id)}
                      onChange={() => toggleChecked(order.id)}
                      className="h-4 w-4 accent-[var(--ink)]"
                    />
                  </td>
                  <td className="py-3 pr-3">
                    <button

                      type="button"
                      aria-label="Toggle priority"
                      onClick={(e) => {
                        e.stopPropagation();
                        void togglePriority(order);
                      }}
                      className={order.fulfillment.priority ? "text-ember" : "text-ash/50"}
                    >
                      <Flag className="h-4 w-4" />
                    </button>
                  </td>
                  <td className="py-3 pr-4 text-smoke">
                    {new Date(order.created).toLocaleDateString()}
                    <span className="block text-xs text-ash">
                      {new Date(order.created).toLocaleTimeString([], {
                        hour: "numeric",
                        minute: "2-digit",
                      })}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-ink">
                    {order.email ?? "—"}
                    {order.name && <span className="block text-xs text-smoke">{order.name}</span>}
                    {order.phone && <span className="block text-xs text-ash">{order.phone}</span>}
                  </td>
                  <td className="max-w-[220px] py-3 pr-4 text-xs text-smoke">
                    {order.itemSummary || "—"}
                  </td>
                  <td className="py-3 pr-4 text-smoke">
                    {[order.shippingCity, order.shippingState, order.shippingCountry]
                      .filter(Boolean)
                      .join(", ") || "—"}
                  </td>
                  <td className="py-3 pr-4 text-smoke">
                    {order.refunded ? "refunded" : order.paymentStatus}
                  </td>
                  <td className="py-3 pr-4" onClick={(e) => e.stopPropagation()}>
                    <select
                      value={order.fulfillment.status}
                      onChange={(e) =>
                        void quickStatus(order, e.target.value as FulfillmentStatus)
                      }
                      className={`border px-2 py-1 text-[11px] uppercase tracking-[0.12em] ${STATUS_CLASS[order.fulfillment.status]}`}
                    >
                      {(Object.keys(STATUS_LABEL) as FulfillmentStatus[]).map((value) => (
                        <option key={value} value={value}>
                          {STATUS_LABEL[value]}
                        </option>
                      ))}
                    </select>
                    {order.fulfillment.trackingNumber && (
                      <span className="mt-1 block font-mono text-[11px] text-ash">
                        {order.fulfillment.trackingNumber}
                      </span>
                    )}
                  </td>
                  <td className="py-3 text-right tabular-nums text-ink">
                    {money(order.amountTotal, order.currency)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ManualOrders token={token} />

      {selected && (
        <OrderDetailDrawer
          sessionId={selected}
          token={token}
          onClose={() => setSelected(null)}
          onSaved={() => void load()}
        />
      )}
    </div>
  );
}
