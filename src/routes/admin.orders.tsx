import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { OrderDetailDrawer } from "@/components/admin/OrderDetailDrawer";
import {
  type AdminOrderRow,
  adminLogin,
  listAdminOrders,
} from "@/utils/admin-orders.functions";
import { getStripeEnvironment } from "@/lib/stripe";

export const Route = createFileRoute("/admin/orders")({
  head: () => ({
    meta: [
      { title: "Orders — Aironé Admin" },
      { name: "robots", content: "noindex, nofollow" },
      { name: "description", content: "Internal order dashboard for Aironé." },
    ],
  }),
  component: AdminOrdersPage,
});

const TOKEN_KEY = "airone_admin_token";

function money(cents: number | null, currency: string) {
  if (cents == null) return "—";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency.toUpperCase(),
  }).format(cents / 100);
}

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

function AdminOrdersPage() {
  const [token, setToken] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [orders, setOrders] = useState<AdminOrderRow[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<"all" | "paid" | "unpaid">("all");
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    setToken(sessionStorage.getItem(TOKEN_KEY));
    setReady(true);
  }, []);

  const load = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setError(null);
    try {
      const result = await listAdminOrders({
        data: {
          token,
          environment: getStripeEnvironment(),
          status,
          ...(search ? { email: search } : {}),
        },
      });
      if ("error" in result) {
        setError(result.error);
        if (/authoriz|expired/i.test(result.error)) {
          sessionStorage.removeItem(TOKEN_KEY);
          setToken(null);
        }
      } else {
        setOrders(result.orders);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load orders");
    } finally {
      setLoading(false);
    }
  }, [token, status, search]);

  useEffect(() => {
    void load();
  }, [load]);

  if (!ready) return null;
  if (!token) return <Unlock onToken={setToken} />;

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl text-ink">Orders</h1>
          <p className="mt-1 text-xs uppercase tracking-[0.2em] text-ash">
            Live from Stripe · {getStripeEnvironment()}
          </p>
        </div>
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

      <form
        className="mt-6 flex flex-wrap gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          setSearch(email.trim().toLowerCase());
        }}
      >
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Search by customer email"
          className="min-w-[220px] flex-1 border border-ash/50 bg-ivory px-3 py-2 text-sm text-ink outline-none focus:border-champagne"
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as typeof status)}
          className="border border-ash/50 bg-ivory px-3 py-2 text-sm text-ink"
        >
          <option value="all">All payments</option>
          <option value="paid">Paid</option>
          <option value="unpaid">Unpaid</option>
        </select>
        <button
          type="submit"
          className="bg-noir px-5 py-2 text-xs uppercase tracking-[0.2em] text-champagne"
        >
          Search
        </button>
        <button
          type="button"
          onClick={() => void load()}
          className="border border-ash/50 px-5 py-2 text-xs uppercase tracking-[0.2em] text-ink"
        >
          Refresh
        </button>
      </form>

      {error && <p className="mt-6 text-sm text-ember">{error}</p>}
      {loading && <p className="mt-6 text-sm text-smoke">Loading orders…</p>}
      {!loading && !error && orders.length === 0 && (
        <p className="mt-6 text-sm text-smoke">No orders found.</p>
      )}

      {orders.length > 0 && (
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-ash/40 text-[11px] uppercase tracking-[0.18em] text-ash">
                <th className="py-2 pr-4 font-normal">Date</th>
                <th className="py-2 pr-4 font-normal">Customer</th>
                <th className="py-2 pr-4 font-normal">Ship to</th>
                <th className="py-2 pr-4 font-normal">Status</th>
                <th className="py-2 text-right font-normal">Total</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr
                  key={order.id}
                  onClick={() => setSelected(order.id)}
                  className="cursor-pointer border-b border-ash/20 hover:bg-ash/10"
                >
                  <td className="py-3 pr-4 text-smoke">
                    {new Date(order.created).toLocaleDateString()}
                  </td>
                  <td className="py-3 pr-4 text-ink">
                    {order.email ?? "—"}
                    {order.name && <span className="block text-xs text-smoke">{order.name}</span>}
                  </td>
                  <td className="py-3 pr-4 text-smoke">
                    {[order.shippingCity, order.shippingCountry].filter(Boolean).join(", ") || "—"}
                  </td>
                  <td className="py-3 pr-4 text-smoke">
                    {order.refunded ? "refunded" : order.paymentStatus}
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

      {selected && (
        <OrderDetailDrawer
          sessionId={selected}
          token={token}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}
