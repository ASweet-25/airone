import { createServerFn } from "@tanstack/react-start";
import {
  type StripeEnv,
  createStripeClient,
  getStripeErrorMessage,
} from "@/lib/stripe.server";
import {
  FLAT_SHIPPING,
  FREE_SHIPPING_THRESHOLD,
  LOCAL_DELIVERY_COUNTY,
  isLocalDeliveryZip,
} from "@/lib/commerce";

interface CheckoutLineInput {
  priceId: string;
  quantity: number;
}

type CheckoutResult = { clientSecret: string } | { error: string };
type SummaryResult =
  | {
      email: string | null;
      amountTotal: number | null;
      currency: string | null;
      orderNumber: string | null;
      items: { description: string; quantity: number; amount: number }[];
    }
  | { error: string };



const ID_RE = /^[a-zA-Z0-9_-]+$/;

const BULK_MIN_ITEMS = 3;
const BULK_RATE = 0.15;
/** $10 off each scent bought alongside a system. */
const BUNDLE_DISCOUNT_CENTS = 1000;

const isScentPriceId = (id: string) => /_(8oz|16oz)_/.test(id);

const FLAT_SHIPPING_CENTS = Math.round(FLAT_SHIPPING * 100);
const FREE_SHIPPING_THRESHOLD_CENTS = Math.round(FREE_SHIPPING_THRESHOLD * 100);



/** Guest checkout — no account required. Stripe collects the email. */
export const createGuestCheckout = createServerFn({ method: "POST" })
  .inputValidator(
    (data: {
      lines: CheckoutLineInput[];
      email?: string;
      postalCode?: string;
      returnUrl: string;
      environment: StripeEnv;
    }) => {
      if (!Array.isArray(data.lines) || data.lines.length === 0) {
        throw new Error("Your bag is empty");
      }
      if (data.postalCode && !/^\d{5}(-\d{4})?$/.test(data.postalCode.trim())) {
        throw new Error("Enter a valid 5-digit ZIP code");
      }
      for (const line of data.lines) {
        if (!ID_RE.test(line.priceId)) throw new Error("Invalid priceId");
        if (!Number.isInteger(line.quantity) || line.quantity < 1 || line.quantity > 20) {
          throw new Error("Invalid quantity");
        }
      }
      return data;
    },
  )
  .handler(async ({ data }): Promise<CheckoutResult> => {
    try {
      const stripe = createStripeClient(data.environment);

      const resolved = await Promise.all(
        data.lines.map(async (line) => {
          const prices = await stripe.prices.list({ lookup_keys: [line.priceId] });
          if (!prices.data.length) throw new Error(`Price not found: ${line.priceId}`);
          return { price: prices.data[0], quantity: line.quantity, priceId: line.priceId };
        }),
      );

      const first = resolved[0].price;
      const productId =
        typeof first.product === "string" ? first.product : (first.product as any).id;
      const product = await stripe.products.retrieve(productId);
      const description =
        resolved.length > 1 ? `${product.name} + ${resolved.length - 1} more` : product.name;

      const totalQuantity = resolved.reduce((sum, r) => sum + r.quantity, 0);
      const subtotalCents = resolved.reduce(
        (sum, r) => sum + (r.price.unit_amount ?? 0) * r.quantity,
        0,
      );

      // $10 off each scent paired with a system.
      const scentQty = resolved
        .filter((r) => isScentPriceId(r.priceId))
        .reduce((s, r) => s + r.quantity, 0);
      const systemQty = totalQuantity - scentQty;
      const bundleCount = Math.min(scentQty, systemQty);
      const bundleCents = bundleCount * BUNDLE_DISCOUNT_CENTS;

      // 15% off the entire purchase when 3 or more items are bought.
      const bulkCents =
        totalQuantity >= BULK_MIN_ITEMS ? Math.round(subtotalCents * BULK_RATE) : 0;

      const discountCents = Math.min(bundleCents + bulkCents, Math.max(0, subtotalCents - 50));

      let discounts: { coupon: string }[] | undefined;
      if (discountCents > 0) {
        const labels = [
          bulkCents > 0 ? "15% bulk" : null,
          bundleCount > 0 ? `${bundleCount} bundle` : null,
        ].filter(Boolean);
        // Stripe caps coupon names at 40 characters.
        const couponName = `Savings: ${labels.join(" + ")}`.slice(0, 40);
        const coupon = await stripe.coupons.create({
          name: couponName,
          amount_off: discountCents,
          currency: first.currency,
          duration: "once",
          max_redemptions: 1,
        });
        discounts = [{ coupon: coupon.id }];
      }

      // Shipping: flat rate, free once the discounted order clears the threshold.
      const payableCents = Math.max(0, subtotalCents - discountCents);
      const standardShippingCents =
        payableCents >= FREE_SHIPPING_THRESHOLD_CENTS ? 0 : FLAT_SHIPPING_CENTS;

      // Free hand delivery is only offered when the shopper's ZIP is inside
      // Bell County, TX — otherwise the option never reaches Stripe, so it
      // cannot be selected by someone outside the zone.
      const isLocal = data.postalCode ? isLocalDeliveryZip(data.postalCode) : false;

      const standardOption = {
        shipping_rate_data: {
          type: "fixed_amount",
          display_name:
            standardShippingCents === 0 ? "Complimentary shipping" : "Standard shipping",
          fixed_amount: { amount: standardShippingCents, currency: first.currency },
          delivery_estimate: {
            minimum: { unit: "business_day", value: 3 },
            maximum: { unit: "business_day", value: 7 },
          },
          tax_behavior: "exclusive",
        },
      };

      const localOption = {
        shipping_rate_data: {
          type: "fixed_amount",
          display_name: `Free local delivery — ${LOCAL_DELIVERY_COUNTY}`,
          fixed_amount: { amount: 0, currency: first.currency },
          delivery_estimate: {
            minimum: { unit: "business_day", value: 1 },
            maximum: { unit: "business_day", value: 2 },
          },
          tax_behavior: "exclusive",
        },
      };

      const params: Record<string, unknown> = {
        line_items: resolved.map((r) => ({ price: r.price.id, quantity: r.quantity })),
        mode: "payment",
        ui_mode: "embedded_page",
        return_url: data.returnUrl,
        // Keep every order in USD. Adaptive pricing was converting totals to
        // the shopper's local currency (and surfacing EU-only payment methods)
        // even for US shipping addresses.
        adaptive_pricing: { enabled: false },
        billing_address_collection: "required",
        shipping_address_collection: {
          allowed_countries: isLocal
            ? ["US"]
            : ["US", "CA", "GB", "AU", "IE", "FR", "DE", "IT", "ES", "NL"],
        },
        shipping_options: isLocal ? [localOption, standardOption] : [standardOption],
        phone_number_collection: { enabled: true },
        automatic_tax: { enabled: true },
        ...(data.email ? { customer_email: data.email } : {}),
        ...(discounts ? { discounts } : {}),
        payment_intent_data: { description },
        metadata: {
          guest: "true",
          bulk_discount: bulkCents > 0 ? "true" : "false",
          bundle_scents: String(bundleCount),
          shipping_cents: String(standardShippingCents),
          local_delivery: isLocal ? "true" : "false",
          local_zip: isLocal ? data.postalCode!.trim().slice(0, 5) : "",
        },
      };

      let session;
      try {
        session = await stripe.checkout.sessions.create(params as any);
      } catch (taxError) {
        // Automatic tax needs an origin address and product tax codes in Stripe.
        // Never block a sale on that: fall back to a session without tax.
        const message = getStripeErrorMessage(taxError);
        if (!/tax/i.test(message)) throw taxError;
        console.error("automatic_tax unavailable, falling back:", message);
        delete params["automatic_tax"];
        session = await stripe.checkout.sessions.create(params as any);
      }

      return { clientSecret: session.client_secret ?? "" };

    } catch (error) {
      return { error: getStripeErrorMessage(error) };
    }
  });


/** Reads a completed checkout session for the confirmation page. */
export const getCheckoutSummary = createServerFn({ method: "POST" })
  .inputValidator((data: { sessionId: string; environment: StripeEnv }) => {
    if (!/^[a-zA-Z0-9_]+$/.test(data.sessionId)) throw new Error("Invalid session id");
    return data;
  })
  .handler(async ({ data }): Promise<SummaryResult> => {
    try {
      const stripe = createStripeClient(data.environment);
      const session = await stripe.checkout.sessions.retrieve(data.sessionId, {
        expand: ["line_items"],
      });
      const email =
        session.customer_details?.email ?? (session.customer_email as string | null) ?? null;

      const items = ((session as any).line_items?.data ?? []).map((li: any) => ({
        description: li.description ?? "",
        quantity: li.quantity ?? 1,
        amount: li.amount_total ?? 0,
      }));

      // The webhook writes the durable order record (and its human-readable
      // number). It may land a beat after the shopper returns, so a missing
      // number is normal, not an error.
      let orderNumber: string | null = null;
      try {
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { data: rows } = await supabaseAdmin
          .from("guest_orders")
          .select("order_number")
          .eq("stripe_session_id", data.sessionId)
          .limit(1);
        orderNumber = (rows?.[0] as any)?.order_number ?? null;
      } catch (e) {
        console.error("Order number lookup failed:", e);
      }

      return {
        email,
        amountTotal: session.amount_total ?? null,
        currency: session.currency ?? null,
        orderNumber,
        items,
      };

    } catch (error) {
      return { error: getStripeErrorMessage(error) };
    }
  });
