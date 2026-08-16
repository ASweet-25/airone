import { createServerFn } from "@tanstack/react-start";

export interface OrderLookupItem {
  description: string;
  quantity: number;
  amount: number;
}

export interface OrderLookupResult {
  orderNumber: string;
  placedAt: string;
  status: string;
  paymentStatus: string;
  items: OrderLookupItem[];
  amountTotal: number | null;
  currency: string | null;
  shipTo: string | null;
  carrier: string | null;
  trackingNumber: string | null;
  trackingUrl: string | null;
  shippedAt: string | null;
  deliveredAt: string | null;
}

type LookupResponse = { order: OrderLookupResult } | { error: string };

/**
 * Public, guest-safe order lookup. Requires BOTH the order number and the
 * email on the order, so knowing one alone reveals nothing.
 */
export const lookupOrder = createServerFn({ method: "POST" })
  .inputValidator((data: { orderNumber: string; email: string }) => {
    const orderNumber = data.orderNumber?.trim().toUpperCase();
    const email = data.email?.trim().toLowerCase();
    if (!orderNumber || !/^[A-Z0-9-]{3,32}$/.test(orderNumber)) {
      throw new Error("Enter a valid order number.");
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error("Enter a valid email address.");
    }
    return { orderNumber, email };
  })
  .handler(async ({ data }): Promise<LookupResponse> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { data: rows, error } = await supabaseAdmin
      .from("guest_orders")
      .select("*")
      .eq("order_number", data.orderNumber)
      .limit(1);

    if (error) {
      console.error("Order lookup failed:", error);
      return { error: "We could not look up that order right now." };
    }

    const order = rows?.[0] as any;
    const notFound = { error: "No order matches that number and email." };
    if (!order) return notFound;
    if ((order.email ?? "").toLowerCase() !== data.email) return notFound;

    const { data: fulfillment } = await supabaseAdmin
      .from("order_fulfillment")
      .select("*")
      .eq("session_id", order.stripe_session_id)
      .limit(1);

    const f = (fulfillment?.[0] ?? {}) as any;

    const shipTo = [order.ship_city, order.ship_state, order.ship_postal_code]
      .filter(Boolean)
      .join(", ");

    return {
      order: {
        orderNumber: order.order_number,
        placedAt: order.created_at,
        status: f.status ?? "new",
        paymentStatus: order.status,
        items: Array.isArray(order.items) ? order.items : [],
        amountTotal: order.amount_total,
        currency: order.currency,
        shipTo: shipTo || null,
        carrier: f.carrier ?? null,
        trackingNumber: f.tracking_number ?? null,
        trackingUrl: f.tracking_url ?? null,
        shippedAt: f.shipped_at ?? null,
        deliveredAt: f.delivered_at ?? null,
      },
    };
  });
