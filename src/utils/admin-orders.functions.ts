import { createServerFn } from "@tanstack/react-start";
import {
  type StripeEnv,
  createStripeClient,
  getStripeErrorMessage,
} from "@/lib/stripe.server";
import {
  assertAdminSession,
  checkRateLimit,
  createAdminSession,
  noteFailedAttempt,
} from "@/lib/admin.server";

export const FULFILLMENT_STATUSES = [
  "new",
  "processing",
  "packed",
  "shipped",
  "delivered",
  "on_hold",
  "cancelled",
] as const;

export type FulfillmentStatus = (typeof FULFILLMENT_STATUSES)[number];

export interface AdminAddress {
  name: string | null;
  line1: string | null;
  line2: string | null;
  city: string | null;
  state: string | null;
  postalCode: string | null;
  country: string | null;
}

export interface Fulfillment {
  status: FulfillmentStatus;
  carrier: string | null;
  trackingNumber: string | null;
  trackingUrl: string | null;
  notes: string | null;
  priority: boolean;
  archived: boolean;
  shippedAt: string | null;
  deliveredAt: string | null;
  updatedAt: string | null;
}

export interface AdminOrderRow {
  id: string;
  created: string;
  email: string | null;
  name: string | null;
  phone: string | null;
  amountTotal: number | null;
  currency: string;
  paymentStatus: string;
  status: string;
  refunded: boolean;
  amountRefunded: number;
  itemCount: number;
  itemSummary: string;
  shippingCity: string | null;
  shippingState: string | null;
  shippingCountry: string | null;
  fulfillment: Fulfillment;
}

export interface AdminOrderDetail extends AdminOrderRow {
  shipping: AdminAddress | null;
  billing: AdminAddress | null;
  paymentMethod: string | null;
  paymentIntentId: string | null;
  receiptUrl: string | null;
  amountSubtotal: number | null;
  amountShipping: number | null;
  amountTax: number | null;
  discountTotal: number | null;
  discountLabels: string[];
  lineItems: { description: string; quantity: number; unitAmount: number | null; amount: number }[];
}

type ListResult =
  | {
      orders: AdminOrderRow[];
      hasMore: boolean;
      nextCursor: string | null;
      totals: { grossCents: number; paidCount: number; awaitingCount: number; currency: string };
    }
  | { error: string };
type DetailResult = { order: AdminOrderDetail } | { error: string };

const ID_RE = /^[a-zA-Z0-9_]+$/;

const DEFAULT_FULFILLMENT: Fulfillment = {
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
};

function toAddress(source: any): AdminAddress | null {
  if (!source) return null;
  const address = source.address ?? source;
  if (!address) return null;
  return {
    name: source.name ?? null,
    line1: address.line1 ?? null,
    line2: address.line2 ?? null,
    city: address.city ?? null,
    state: address.state ?? null,
    postalCode: address.postal_code ?? null,
    country: address.country ?? null,
  };
}

function shippingOf(session: any) {
  return (
    session.collected_information?.shipping_details ??
    session.shipping_details ??
    session.shipping ??
    null
  );
}

function chargeOf(session: any) {
  const intent = session.payment_intent;
  if (!intent || typeof intent === "string") return null;
  return intent.latest_charge && typeof intent.latest_charge !== "string"
    ? intent.latest_charge
    : null;
}

function rowFulfillment(record: any): Fulfillment {
  if (!record) return DEFAULT_FULFILLMENT;
  return {
    status: (record.status ?? "new") as FulfillmentStatus,
    carrier: record.carrier ?? null,
    trackingNumber: record.tracking_number ?? null,
    trackingUrl: record.tracking_url ?? null,
    notes: record.notes ?? null,
    priority: Boolean(record.priority),
    archived: Boolean(record.archived),
    shippedAt: record.shipped_at ?? null,
    deliveredAt: record.delivered_at ?? null,
    updatedAt: record.updated_at ?? null,
  };
}

function toRow(session: any, fulfillment: Fulfillment): AdminOrderRow {
  const shipping = toAddress(shippingOf(session));
  const charge = chargeOf(session);
  const items = session.line_items?.data ?? [];
  return {
    id: session.id,
    created: new Date(session.created * 1000).toISOString(),
    email: session.customer_details?.email ?? session.customer_email ?? null,
    name: session.customer_details?.name ?? shipping?.name ?? null,
    phone: session.customer_details?.phone ?? null,
    amountTotal: session.amount_total ?? null,
    currency: session.currency ?? "usd",
    paymentStatus: session.payment_status ?? "unknown",
    status: session.status ?? "unknown",
    refunded: Boolean(charge?.refunded) || (charge?.amount_refunded ?? 0) > 0,
    amountRefunded: charge?.amount_refunded ?? 0,
    itemCount: items.reduce((sum: number, item: any) => sum + (item.quantity ?? 1), 0),
    itemSummary: items
      .map((item: any) => `${item.quantity ?? 1} × ${item.description ?? "Item"}`)
      .join(", "),
    shippingCity: shipping?.city ?? null,
    shippingState: shipping?.state ?? null,
    shippingCountry: shipping?.country ?? null,
    fulfillment,
  };
}

/** Fulfillment records live in our own table, keyed by Stripe session id. */
async function loadFulfillment(sessionIds: string[]): Promise<Map<string, Fulfillment>> {
  const map = new Map<string, Fulfillment>();
  if (!sessionIds.length) return map;
  try {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data } = await supabaseAdmin
      .from("order_fulfillment")
      .select("*")
      .in("session_id", sessionIds);
    for (const record of data ?? []) map.set((record as any).session_id, rowFulfillment(record));
  } catch (error) {
    console.error("fulfillment lookup failed", error);
  }
  return map;
}

/** Exchange the passcode for a signed admin token. */
export const adminLogin = createServerFn({ method: "POST" })
  .inputValidator((data: { passcode: string }) => {
    if (typeof data.passcode !== "string" || data.passcode.length < 1 || data.passcode.length > 200) {
      throw new Error("Enter the passcode");
    }
    return data;
  })
  .handler(async ({ data }): Promise<{ token: string } | { error: string }> => {
    try {
      checkRateLimit();
      const token = await createAdminSession(data.passcode);
      if (!token) {
        noteFailedAttempt();
        return { error: "Incorrect passcode" };
      }
      return { token };
    } catch (error) {
      return { error: error instanceof Error ? error.message : "Unable to sign in" };
    }
  });

/** Live order list straight from Stripe, merged with our fulfillment records. */
export const listAdminOrders = createServerFn({ method: "POST" })
  .inputValidator(
    (data: {
      token: string;
      environment: StripeEnv;
      cursor?: string;
      limit?: number;
      status?: "all" | "paid" | "unpaid" | "refunded";
    }) => {
      if (data.cursor && !ID_RE.test(data.cursor)) throw new Error("Invalid cursor");
      if (data.limit != null && (!Number.isInteger(data.limit) || data.limit < 1 || data.limit > 100)) {
        throw new Error("Invalid limit");
      }
      return data;
    },
  )
  .handler(async ({ data }): Promise<ListResult> => {
    try {
      await assertAdminSession(data.token);
      const stripe = createStripeClient(data.environment);

      const list = await stripe.checkout.sessions.list({
        limit: data.limit ?? 50,
        ...(data.cursor ? { starting_after: data.cursor } : {}),
        expand: ["data.payment_intent.latest_charge", "data.line_items"],
      });

      const fulfillment = await loadFulfillment(list.data.map((session) => session.id));
      let orders = list.data.map((session) =>
        toRow(session, fulfillment.get(session.id) ?? DEFAULT_FULFILLMENT),
      );

      const totals = orders.reduce(
        (acc, order) => {
          if (order.paymentStatus === "paid") {
            acc.paidCount += 1;
            acc.grossCents += (order.amountTotal ?? 0) - order.amountRefunded;
          } else {
            acc.awaitingCount += 1;
          }
          return acc;
        },
        { grossCents: 0, paidCount: 0, awaitingCount: 0, currency: orders[0]?.currency ?? "usd" },
      );

      if (data.status === "paid") orders = orders.filter((o) => o.paymentStatus === "paid");
      if (data.status === "unpaid") orders = orders.filter((o) => o.paymentStatus !== "paid");
      if (data.status === "refunded") orders = orders.filter((o) => o.refunded);

      return {
        orders,
        hasMore: list.has_more,
        nextCursor: list.data.length ? (list.data[list.data.length - 1]?.id ?? null) : null,
        totals,
      };
    } catch (error) {
      if (error instanceof Error && /authoriz|expired|attempts/i.test(error.message)) {
        return { error: error.message };
      }
      return { error: getStripeErrorMessage(error) };
    }
  });

/** Full detail for a single order. */
export const getAdminOrder = createServerFn({ method: "POST" })
  .inputValidator((data: { token: string; sessionId: string; environment: StripeEnv }) => {
    if (!ID_RE.test(data.sessionId)) throw new Error("Invalid order id");
    return data;
  })
  .handler(async ({ data }): Promise<DetailResult> => {
    try {
      await assertAdminSession(data.token);
      const stripe = createStripeClient(data.environment);
      const session: any = await stripe.checkout.sessions.retrieve(data.sessionId, {
        expand: [
          "line_items",
          "payment_intent.latest_charge",
          "total_details.breakdown.discounts",
        ],
      });

      const charge = chargeOf(session);
      const card = charge?.payment_method_details?.card;
      const discounts = session.total_details?.breakdown?.discounts ?? [];
      const fulfillment = await loadFulfillment([session.id]);

      return {
        order: {
          ...toRow(session, fulfillment.get(session.id) ?? DEFAULT_FULFILLMENT),
          shipping: toAddress(shippingOf(session)),
          billing: toAddress(charge?.billing_details ?? session.customer_details),
          paymentMethod: card ? `${card.brand} ···· ${card.last4}` : null,
          paymentIntentId:
            typeof session.payment_intent === "string"
              ? session.payment_intent
              : (session.payment_intent?.id ?? null),
          receiptUrl: charge?.receipt_url ?? null,
          amountSubtotal: session.amount_subtotal ?? null,
          amountShipping: session.total_details?.amount_shipping ?? 0,
          amountTax: session.total_details?.amount_tax ?? 0,
          discountTotal: session.total_details?.amount_discount ?? 0,
          discountLabels: discounts
            .map((d: any) => d.discount?.coupon?.name ?? d.discount?.coupon?.id)
            .filter(Boolean),
          lineItems: (session.line_items?.data ?? []).map((item: any) => ({
            description: item.description ?? "Item",
            quantity: item.quantity ?? 1,
            unitAmount: item.price?.unit_amount ?? null,
            amount: item.amount_total ?? 0,
          })),
        },
      };
    } catch (error) {
      if (error instanceof Error && /authoriz|expired/i.test(error.message)) {
        return { error: error.message };
      }
      return { error: getStripeErrorMessage(error) };
    }
  });

/** Create or update the fulfillment record for an order. */
export const updateFulfillment = createServerFn({ method: "POST" })
  .inputValidator(
    (data: {
      token: string;
      sessionId: string;
      status?: FulfillmentStatus;
      carrier?: string | null;
      trackingNumber?: string | null;
      trackingUrl?: string | null;
      notes?: string | null;
      priority?: boolean;
      archived?: boolean;
    }) => {
      if (!ID_RE.test(data.sessionId)) throw new Error("Invalid order id");
      if (data.status && !FULFILLMENT_STATUSES.includes(data.status)) {
        throw new Error("Invalid status");
      }
      for (const field of ["carrier", "trackingNumber", "trackingUrl", "notes"] as const) {
        const value = data[field];
        if (value != null && (typeof value !== "string" || value.length > 2000)) {
          throw new Error(`Invalid ${field}`);
        }
      }
      if (data.trackingUrl && !/^https?:\/\//i.test(data.trackingUrl)) {
        throw new Error("Tracking link must start with http");
      }
      return data;
    },
  )
  .handler(async ({ data }): Promise<{ fulfillment: Fulfillment } | { error: string }> => {
    try {
      await assertAdminSession(data.token);
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

      const now = new Date().toISOString();
      const patch: Record<string, unknown> = { session_id: data.sessionId };
      if (data.status) {
        patch["status"] = data.status;
        if (data.status === "shipped") patch["shipped_at"] = now;
        if (data.status === "delivered") patch["delivered_at"] = now;
      }
      if (data.carrier !== undefined) patch["carrier"] = data.carrier || null;
      if (data.trackingNumber !== undefined) patch["tracking_number"] = data.trackingNumber || null;
      if (data.trackingUrl !== undefined) patch["tracking_url"] = data.trackingUrl || null;
      if (data.notes !== undefined) patch["notes"] = data.notes || null;
      if (data.priority !== undefined) patch["priority"] = data.priority;
      if (data.archived !== undefined) patch["archived"] = data.archived;

      const { data: saved, error } = await supabaseAdmin
        .from("order_fulfillment")
        .upsert(patch as any, { onConflict: "session_id" })
        .select("*")
        .single();
      if (error) return { error: error.message };

      // Notify the customer when the order transitions to shipped.
      if (data.status === "shipped") {
        try {
          const { data: order } = await supabaseAdmin
            .from("guest_orders")
            .select("email, customer_name, order_number")
            .eq("stripe_session_id", data.sessionId)
            .maybeSingle();
          if (order?.email) {
            const { sendTemplateEmail } = await import("@/lib/email-templates/send-email");
            await sendTemplateEmail("shipping-notification", order.email, {
              templateData: {
                orderNumber: order.order_number ?? data.sessionId,
                customerName: order.customer_name ?? null,
                carrier: saved?.carrier ?? null,
                trackingNumber: saved?.tracking_number ?? null,
                trackingUrl: saved?.tracking_url ?? null,
              },
              idempotencyKey: `shipped-${data.sessionId}`,
              replyTo: "info@aironecollection.com",
            });
          }
        } catch (e) {
          console.error("Shipping notification failed:", e);
        }
      }

      return { fulfillment: rowFulfillment(saved) };
    } catch (error) {
      return { error: error instanceof Error ? error.message : "Unable to save" };
    }
  });

/** Refund an order in full or in part. */
export const refundAdminOrder = createServerFn({ method: "POST" })
  .inputValidator(
    (data: {
      token: string;
      environment: StripeEnv;
      paymentIntentId: string;
      amountCents?: number;
    }) => {
      if (!ID_RE.test(data.paymentIntentId)) throw new Error("Invalid payment id");
      if (
        data.amountCents != null &&
        (!Number.isInteger(data.amountCents) || data.amountCents < 1)
      ) {
        throw new Error("Invalid refund amount");
      }
      return data;
    },
  )
  .handler(async ({ data }): Promise<{ ok: true } | { error: string }> => {
    try {
      await assertAdminSession(data.token);
      const stripe = createStripeClient(data.environment);
      await stripe.refunds.create({
        payment_intent: data.paymentIntentId,
        ...(data.amountCents ? { amount: data.amountCents } : {}),
      });
      return { ok: true };
    } catch (error) {
      if (error instanceof Error && /authoriz|expired/i.test(error.message)) {
        return { error: error.message };
      }
      return { error: getStripeErrorMessage(error) };
    }
  });

const MAX_BULK = 200;

function validateSessionIds(ids: unknown): string[] {
  if (!Array.isArray(ids) || ids.length === 0) throw new Error("Select at least one order");
  if (ids.length > MAX_BULK) throw new Error("Too many orders selected");
  return ids.map((id) => {
    if (typeof id !== "string" || !ID_RE.test(id)) throw new Error("Invalid order id");
    return id;
  });
}

/** Apply the same fulfillment changes to many orders at once. */
export const bulkUpdateFulfillment = createServerFn({ method: "POST" })
  .inputValidator(
    (data: {
      token: string;
      sessionIds: string[];
      status?: FulfillmentStatus;
      carrier?: string | null;
      trackingUrl?: string | null;
      notes?: string | null;
      priority?: boolean;
      archived?: boolean;
    }) => {
      validateSessionIds(data.sessionIds);
      if (data.status && !FULFILLMENT_STATUSES.includes(data.status)) {
        throw new Error("Invalid status");
      }
      for (const field of ["carrier", "trackingUrl", "notes"] as const) {
        const value = data[field];
        if (value != null && (typeof value !== "string" || value.length > 2000)) {
          throw new Error(`Invalid ${field}`);
        }
      }
      if (data.trackingUrl && !/^https?:\/\//i.test(data.trackingUrl)) {
        throw new Error("Tracking link must start with http");
      }
      return data;
    },
  )
  .handler(
    async ({ data }): Promise<{ fulfillments: Record<string, Fulfillment> } | { error: string }> => {
      try {
        await assertAdminSession(data.token);
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

        const now = new Date().toISOString();
        const base: Record<string, unknown> = {};
        if (data.status) {
          base["status"] = data.status;
          if (data.status === "shipped") base["shipped_at"] = now;
          if (data.status === "delivered") base["delivered_at"] = now;
        }
        if (data.carrier !== undefined) base["carrier"] = data.carrier || null;
        if (data.trackingUrl !== undefined) base["tracking_url"] = data.trackingUrl || null;
        if (data.notes !== undefined) base["notes"] = data.notes || null;
        if (data.priority !== undefined) base["priority"] = data.priority;
        if (data.archived !== undefined) base["archived"] = data.archived;
        if (!Object.keys(base).length) return { error: "Nothing to update" };

        const rows = data.sessionIds.map((sessionId) => ({ session_id: sessionId, ...base }));
        const { data: saved, error } = await supabaseAdmin
          .from("order_fulfillment")
          .upsert(rows as any, { onConflict: "session_id" })
          .select("*");
        if (error) return { error: error.message };

        const fulfillments: Record<string, Fulfillment> = {};
        for (const record of saved ?? []) {
          fulfillments[(record as any).session_id] = rowFulfillment(record);
        }
        return { fulfillments };
      } catch (error) {
        return { error: error instanceof Error ? error.message : "Unable to save" };
      }
    },
  );

/** Delete fulfillment records, resetting those orders back to new. */
export const deleteFulfillment = createServerFn({ method: "POST" })
  .inputValidator((data: { token: string; sessionIds: string[] }) => {
    validateSessionIds(data.sessionIds);
    return data;
  })
  .handler(async ({ data }): Promise<{ ok: true } | { error: string }> => {
    try {
      await assertAdminSession(data.token);
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { error } = await supabaseAdmin
        .from("order_fulfillment")
        .delete()
        .in("session_id", data.sessionIds);
      if (error) return { error: error.message };
      return { ok: true };
    } catch (error) {
      return { error: error instanceof Error ? error.message : "Unable to delete" };
    }
  });

export interface ManualOrder {
  id: string;
  email: string | null;
  name: string | null;
  phone: string | null;
  line1: string | null;
  line2: string | null;
  city: string | null;
  state: string | null;
  postalCode: string | null;
  country: string | null;
  items: string | null;
  amountTotal: number;
  currency: string;
  notes: string | null;
  createdAt: string;
}

export interface ManualOrderInput {
  email?: string | null;
  name?: string | null;
  phone?: string | null;
  line1?: string | null;
  line2?: string | null;
  city?: string | null;
  state?: string | null;
  postalCode?: string | null;
  country?: string | null;
  items?: string | null;
  amountTotal?: number;
  currency?: string;
  notes?: string | null;
}

const UUID_RE = /^[0-9a-fA-F-]{36}$/;

const MANUAL_TEXT_FIELDS = [
  "email",
  "name",
  "phone",
  "line1",
  "line2",
  "city",
  "state",
  "postalCode",
  "country",
  "items",
  "notes",
] as const;

const MANUAL_COLUMN: Record<string, string> = {
  email: "email",
  name: "name",
  phone: "phone",
  line1: "line1",
  line2: "line2",
  city: "city",
  state: "state",
  postalCode: "postal_code",
  country: "country",
  items: "items",
  notes: "notes",
};

function validateManualInput(input: ManualOrderInput) {
  for (const field of MANUAL_TEXT_FIELDS) {
    const value = input[field];
    if (value != null && (typeof value !== "string" || value.length > 2000)) {
      throw new Error(`Invalid ${field}`);
    }
  }
  if (
    input.amountTotal != null &&
    (!Number.isInteger(input.amountTotal) || input.amountTotal < 0 || input.amountTotal > 100000000)
  ) {
    throw new Error("Invalid amount");
  }
  if (input.currency != null && !/^[a-z]{3}$/i.test(input.currency)) throw new Error("Invalid currency");
  return input;
}

function manualPatch(input: ManualOrderInput): Record<string, unknown> {
  const patch: Record<string, unknown> = {};
  for (const field of MANUAL_TEXT_FIELDS) {
    if (input[field] !== undefined) patch[MANUAL_COLUMN[field]!] = input[field] || null;
  }
  if (input.amountTotal !== undefined) patch["amount_total"] = input.amountTotal;
  if (input.currency !== undefined) patch["currency"] = (input.currency ?? "usd").toLowerCase();
  return patch;
}

function toManualOrder(record: any): ManualOrder {
  return {
    id: record.id,
    email: record.email ?? null,
    name: record.name ?? null,
    phone: record.phone ?? null,
    line1: record.line1 ?? null,
    line2: record.line2 ?? null,
    city: record.city ?? null,
    state: record.state ?? null,
    postalCode: record.postal_code ?? null,
    country: record.country ?? null,
    items: record.items ?? null,
    amountTotal: record.amount_total ?? 0,
    currency: record.currency ?? "usd",
    notes: record.notes ?? null,
    createdAt: record.created_at,
  };
}

/** Manual orders taken by phone, wholesale, or in person. */
export const listManualOrders = createServerFn({ method: "POST" })
  .inputValidator((data: { token: string }) => data)
  .handler(async ({ data }): Promise<{ orders: ManualOrder[] } | { error: string }> => {
    try {
      await assertAdminSession(data.token);
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { data: rows, error } = await supabaseAdmin
        .from("manual_orders")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(200);
      if (error) return { error: error.message };
      return { orders: (rows ?? []).map(toManualOrder) };
    } catch (error) {
      return { error: error instanceof Error ? error.message : "Unable to load" };
    }
  });

export const createManualOrder = createServerFn({ method: "POST" })
  .inputValidator((data: { token: string; order: ManualOrderInput }) => {
    validateManualInput(data.order ?? {});
    return data;
  })
  .handler(async ({ data }): Promise<{ order: ManualOrder } | { error: string }> => {
    try {
      await assertAdminSession(data.token);
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { data: saved, error } = await supabaseAdmin
        .from("manual_orders")
        .insert(manualPatch(data.order) as any)
        .select("*")
        .single();
      if (error) return { error: error.message };
      return { order: toManualOrder(saved) };
    } catch (error) {
      return { error: error instanceof Error ? error.message : "Unable to create" };
    }
  });

export const updateManualOrder = createServerFn({ method: "POST" })
  .inputValidator((data: { token: string; id: string; order: ManualOrderInput }) => {
    if (!UUID_RE.test(data.id)) throw new Error("Invalid order id");
    validateManualInput(data.order ?? {});
    return data;
  })
  .handler(async ({ data }): Promise<{ order: ManualOrder } | { error: string }> => {
    try {
      await assertAdminSession(data.token);
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const patch = manualPatch(data.order);
      if (!Object.keys(patch).length) return { error: "Nothing to update" };
      const { data: saved, error } = await supabaseAdmin
        .from("manual_orders")
        .update(patch as any)
        .eq("id", data.id)
        .select("*")
        .single();
      if (error) return { error: error.message };
      return { order: toManualOrder(saved) };
    } catch (error) {
      return { error: error instanceof Error ? error.message : "Unable to save" };
    }
  });

export const deleteManualOrder = createServerFn({ method: "POST" })
  .inputValidator((data: { token: string; id: string }) => {
    if (!UUID_RE.test(data.id)) throw new Error("Invalid order id");
    return data;
  })
  .handler(async ({ data }): Promise<{ ok: true } | { error: string }> => {
    try {
      await assertAdminSession(data.token);
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { error } = await supabaseAdmin.from("manual_orders").delete().eq("id", data.id);
      if (error) return { error: error.message };
      return { ok: true };
    } catch (error) {
      return { error: error instanceof Error ? error.message : "Unable to delete" };
    }
  });
