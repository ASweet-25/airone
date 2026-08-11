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

export interface AdminAddress {
  name: string | null;
  line1: string | null;
  line2: string | null;
  city: string | null;
  state: string | null;
  postalCode: string | null;
  country: string | null;
}

export interface AdminOrderRow {
  id: string;
  created: string;
  email: string | null;
  name: string | null;
  amountTotal: number | null;
  currency: string;
  paymentStatus: string;
  status: string;
  refunded: boolean;
  shippingCity: string | null;
  shippingCountry: string | null;
}

export interface AdminOrderDetail extends AdminOrderRow {
  shipping: AdminAddress | null;
  billing: AdminAddress | null;
  paymentMethod: string | null;
  paymentIntentId: string | null;
  amountSubtotal: number | null;
  discountTotal: number | null;
  discountLabels: string[];
  lineItems: { description: string; quantity: number; unitAmount: number | null; amount: number }[];
}

type ListResult =
  | { orders: AdminOrderRow[]; hasMore: boolean; nextCursor: string | null }
  | { error: string };
type DetailResult = { order: AdminOrderDetail } | { error: string };

const ID_RE = /^[a-zA-Z0-9_]+$/;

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

function toRow(session: any): AdminOrderRow {
  const shipping = toAddress(shippingOf(session));
  const charge = chargeOf(session);
  return {
    id: session.id,
    created: new Date(session.created * 1000).toISOString(),
    email: session.customer_details?.email ?? session.customer_email ?? null,
    name: session.customer_details?.name ?? shipping?.name ?? null,
    amountTotal: session.amount_total ?? null,
    currency: session.currency ?? "usd",
    paymentStatus: session.payment_status ?? "unknown",
    status: session.status ?? "unknown",
    refunded: Boolean(charge?.refunded) || (charge?.amount_refunded ?? 0) > 0,
    shippingCity: shipping?.city ?? null,
    shippingCountry: shipping?.country ?? null,
  };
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

/** Live order list straight from Stripe. */
export const listAdminOrders = createServerFn({ method: "POST" })
  .inputValidator(
    (data: {
      token: string;
      environment: StripeEnv;
      email?: string;
      cursor?: string;
      status?: "all" | "paid" | "unpaid";
    }) => {
      if (data.cursor && !ID_RE.test(data.cursor)) throw new Error("Invalid cursor");
      return data;
    },
  )
  .handler(async ({ data }): Promise<ListResult> => {
    try {
      await assertAdminSession(data.token);
      const stripe = createStripeClient(data.environment);

      const email = data.email?.trim().toLowerCase();
      if (email && ID_RE.test(email.replace(/[@.\-+]/g, "_")) === false) {
        return { orders: [], hasMore: false, nextCursor: null };
      }

      const list = await stripe.checkout.sessions.list({
        limit: 25,
        ...(data.cursor ? { starting_after: data.cursor } : {}),
        ...(email ? ({ customer_details: { email } } as any) : {}),
        expand: ["data.payment_intent.latest_charge"],
      });

      let orders = list.data.map(toRow);
      if (data.status === "paid") orders = orders.filter((o) => o.paymentStatus === "paid");
      if (data.status === "unpaid") orders = orders.filter((o) => o.paymentStatus !== "paid");

      return {
        orders,
        hasMore: list.has_more,
        nextCursor: list.data.length ? (list.data[list.data.length - 1]?.id ?? null) : null,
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

      return {
        order: {
          ...toRow(session),
          shipping: toAddress(shippingOf(session)),
          billing: toAddress(charge?.billing_details ?? session.customer_details),
          paymentMethod: card ? `${card.brand} ···· ${card.last4}` : null,
          paymentIntentId:
            typeof session.payment_intent === "string"
              ? session.payment_intent
              : (session.payment_intent?.id ?? null),
          amountSubtotal: session.amount_subtotal ?? null,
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
