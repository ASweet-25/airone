import { useEffect, useState } from "react";
import { Plus, Save, Trash2, X } from "lucide-react";
import {
  type ManualOrder,
  type ManualOrderInput,
  createManualOrder,
  deleteManualOrder,
  listManualOrders,
  updateManualOrder,
} from "@/utils/admin-orders.functions";
import { money } from "@/components/admin/fulfillment";

const EMPTY: ManualOrderInput & { amountDollars: string } = {
  email: "",
  name: "",
  phone: "",
  line1: "",
  line2: "",
  city: "",
  state: "",
  postalCode: "",
  country: "",
  items: "",
  notes: "",
  amountDollars: "",
};

const inputClass =
  "w-full border border-ash/50 bg-ivory px-3 py-2 text-sm text-ink outline-none focus:border-champagne";

function toCents(value: string): number {
  const parsed = Number.parseFloat(value.replace(/[^0-9.]/g, ""));
  return Number.isFinite(parsed) ? Math.round(parsed * 100) : 0;
}

function OrderForm({
  initial,
  busy,
  submitLabel,
  onSubmit,
  onCancel,
}: {
  initial: typeof EMPTY;
  busy: boolean;
  submitLabel: string;
  onSubmit: (input: ManualOrderInput) => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState(initial);
  const set = (key: keyof typeof EMPTY) => (value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  return (
    <form
      className="mt-4 border border-ash/40 bg-white p-4"
      onSubmit={(e) => {
        e.preventDefault();
        const { amountDollars, ...rest } = form;
        onSubmit({ ...rest, amountTotal: toCents(amountDollars), currency: "usd" });
      }}
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <input className={inputClass} placeholder="Customer name" value={form.name ?? ""} onChange={(e) => set("name")(e.target.value)} />
        <input className={inputClass} placeholder="Email" value={form.email ?? ""} onChange={(e) => set("email")(e.target.value)} />
        <input className={inputClass} placeholder="Phone" value={form.phone ?? ""} onChange={(e) => set("phone")(e.target.value)} />
        <input className={inputClass} placeholder="Address line 1" value={form.line1 ?? ""} onChange={(e) => set("line1")(e.target.value)} />
        <input className={inputClass} placeholder="Address line 2" value={form.line2 ?? ""} onChange={(e) => set("line2")(e.target.value)} />
        <input className={inputClass} placeholder="City" value={form.city ?? ""} onChange={(e) => set("city")(e.target.value)} />
        <input className={inputClass} placeholder="State" value={form.state ?? ""} onChange={(e) => set("state")(e.target.value)} />
        <input className={inputClass} placeholder="Postal code" value={form.postalCode ?? ""} onChange={(e) => set("postalCode")(e.target.value)} />
        <input className={inputClass} placeholder="Country" value={form.country ?? ""} onChange={(e) => set("country")(e.target.value)} />
        <input className={inputClass} placeholder="Items (e.g. 2 × Aironé No. 1 16 oz)" value={form.items ?? ""} onChange={(e) => set("items")(e.target.value)} />
        <input className={inputClass} placeholder="Order total (USD)" inputMode="decimal" value={form.amountDollars} onChange={(e) => set("amountDollars")(e.target.value)} />
        <input className={inputClass} placeholder="Internal note" value={form.notes ?? ""} onChange={(e) => set("notes")(e.target.value)} />
      </div>
      <div className="mt-4 flex items-center gap-3">
        <button
          type="submit"
          disabled={busy}
          className="flex items-center gap-2 bg-noir px-5 py-2 text-xs uppercase tracking-[0.2em] text-champagne disabled:opacity-50"
        >
          <Save className="h-3.5 w-3.5" /> {busy ? "Saving…" : submitLabel}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex items-center gap-1 text-xs uppercase tracking-[0.2em] text-smoke"
        >
          <X className="h-3.5 w-3.5" /> Cancel
        </button>
      </div>
    </form>
  );
}

export function ManualOrders({ token }: { token: string }) {
  const [orders, setOrders] = useState<ManualOrder[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<ManualOrder | null>(null);

  useEffect(() => {
    let active = true;
    listManualOrders({ data: { token } })
      .then((result) => {
        if (!active) return;
        if ("error" in result) setError(result.error);
        else setOrders(result.orders);
      })
      .catch((e: unknown) => active && setError(e instanceof Error ? e.message : "Failed to load"));
    return () => {
      active = false;
    };
  }, [token]);

  async function add(input: ManualOrderInput) {
    setBusy(true);
    setError(null);
    const result = await createManualOrder({ data: { token, order: input } });
    setBusy(false);
    if ("error" in result) return setError(result.error);
    setOrders((prev) => [result.order, ...prev]);
    setAdding(false);
  }

  async function edit(id: string, input: ManualOrderInput) {
    setBusy(true);
    setError(null);
    const result = await updateManualOrder({ data: { token, id, order: input } });
    setBusy(false);
    if ("error" in result) return setError(result.error);
    setOrders((prev) => prev.map((o) => (o.id === id ? result.order : o)));
    setEditing(null);
  }

  async function remove(order: ManualOrder) {
    if (!window.confirm(`Delete this manual order${order.name ? ` for ${order.name}` : ""}?`)) return;
    setBusy(true);
    setError(null);
    const result = await deleteManualOrder({ data: { token, id: order.id } });
    setBusy(false);
    if ("error" in result) return setError(result.error);
    setOrders((prev) => prev.filter((o) => o.id !== order.id));
  }

  return (
    <section className="mt-14">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-serif text-xl text-ink">Manual orders</h2>
          <p className="mt-1 text-xs uppercase tracking-[0.2em] text-ash">
            Phone, wholesale, and in-person orders
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setAdding((prev) => !prev);
          }}
          className="flex items-center gap-2 border border-ash/50 px-4 py-2 text-xs uppercase tracking-[0.2em] text-ink"
        >
          <Plus className="h-3.5 w-3.5" /> Add order
        </button>
      </div>

      {error && <p className="mt-4 text-sm text-ember">{error}</p>}

      {adding && (
        <OrderForm
          initial={EMPTY}
          busy={busy}
          submitLabel="Create order"
          onSubmit={(input) => void add(input)}
          onCancel={() => setAdding(false)}
        />
      )}

      {editing && (
        <OrderForm
          initial={{
            ...EMPTY,
            ...editing,
            amountDollars: (editing.amountTotal / 100).toFixed(2),
          }}
          busy={busy}
          submitLabel="Save changes"
          onSubmit={(input) => void edit(editing.id, input)}
          onCancel={() => setEditing(null)}
        />
      )}

      {orders.length === 0 ? (
        <p className="mt-4 text-sm text-smoke">No manual orders yet.</p>
      ) : (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="border-b border-ash/40 text-[11px] uppercase tracking-[0.18em] text-ash">
                <th className="py-2 pr-4 font-normal">Date</th>
                <th className="py-2 pr-4 font-normal">Customer</th>
                <th className="py-2 pr-4 font-normal">Items</th>
                <th className="py-2 pr-4 font-normal">Ship to</th>
                <th className="py-2 pr-4 font-normal">Total</th>
                <th className="py-2 text-right font-normal">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b border-ash/20 align-top">
                  <td className="py-3 pr-4 text-smoke">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                  <td className="py-3 pr-4 text-ink">
                    {order.name ?? "—"}
                    {order.email && <span className="block text-xs text-smoke">{order.email}</span>}
                    {order.phone && <span className="block text-xs text-ash">{order.phone}</span>}
                  </td>
                  <td className="max-w-[220px] py-3 pr-4 text-xs text-smoke">{order.items || "—"}</td>
                  <td className="py-3 pr-4 text-smoke">
                    {[order.city, order.state, order.country].filter(Boolean).join(", ") || "—"}
                  </td>
                  <td className="py-3 pr-4 tabular-nums text-ink">
                    {money(order.amountTotal, order.currency)}
                  </td>
                  <td className="py-3 text-right">
                    <div className="flex justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setAdding(false);
                          setEditing(order);
                        }}
                        className="text-xs uppercase tracking-[0.15em] text-smoke underline"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => void remove(order)}
                        className="flex items-center gap-1 text-xs uppercase tracking-[0.15em] text-ember"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
