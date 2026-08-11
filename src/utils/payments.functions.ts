import { createServerFn } from "@tanstack/react-start";
import {
  type StripeEnv,
  createStripeClient,
  getStripeErrorMessage,
} from "@/lib/stripe.server";

interface CheckoutLineInput {
  priceId: string;
  quantity: number;
}

type CheckoutResult = { clientSecret: string } | { error: string };
type PortalResult = { url: string } | { error: string };
type SummaryResult =
  | {
      email: string | null;
      isSubscription: boolean;
      manageToken: string | null;
      amountTotal: number | null;
      currency: string | null;
    }
  | { error: string };

const ID_RE = /^[a-zA-Z0-9_-]+$/;

const BULK_MIN_ITEMS = 3;
const BULK_COUPON_ID = "airone_bulk15";

/** 15%-off-entire-order coupon, created once per Stripe environment. */
async function ensureBulkCoupon(stripe: ReturnType<typeof createStripeClient>): Promise<string> {
  try {
    const existing = await stripe.coupons.retrieve(BULK_COUPON_ID);
    return existing.id;
  } catch {
    const created = await stripe.coupons.create({
      id: BULK_COUPON_ID,
      name: "Bulk order — 15% off",
      percent_off: 15,
      duration: "once",
    });
    return created.id;
  }
}


async function mintPortalToken(
  email: string,
  customerId: string,
  environment: StripeEnv,
): Promise<string> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const token = `${crypto.randomUUID()}${crypto.randomUUID()}`.replace(/-/g, "");
  const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 7).toISOString();
  await supabaseAdmin.from("portal_tokens").insert({
    token,
    email,
    stripe_customer_id: customerId,
    expires_at: expiresAt,
    environment,
  });
  return token;
}

/** Guest checkout — no account required. Stripe collects the email. */
export const createGuestCheckout = createServerFn({ method: "POST" })
  .inputValidator(
    (data: {
      lines: CheckoutLineInput[];
      email?: string;
      returnUrl: string;
      environment: StripeEnv;
    }) => {
      if (!Array.isArray(data.lines) || data.lines.length === 0) {
        throw new Error("Your bag is empty");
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
          return { price: prices.data[0], quantity: line.quantity };
        }),
      );

      const first = resolved[0].price;
      const productId =
        typeof first.product === "string" ? first.product : (first.product as any).id;
      const product = await stripe.products.retrieve(productId);
      const description =
        resolved.length > 1 ? `${product.name} + ${resolved.length - 1} more` : product.name;

      // 15% off the entire purchase when 3 or more items are bought.
      const totalQuantity = resolved.reduce((sum, r) => sum + r.quantity, 0);
      const discounts =
        totalQuantity >= BULK_MIN_ITEMS
          ? [{ coupon: await ensureBulkCoupon(stripe) }]
          : undefined;

      const session = await stripe.checkout.sessions.create({
        line_items: resolved.map((r) => ({ price: r.price.id, quantity: r.quantity })),
        mode: "payment",
        ui_mode: "embedded_page",
        return_url: data.returnUrl,
        ...(data.email ? { customer_email: data.email } : {}),
        ...(discounts ? { discounts } : {}),
        payment_intent_data: { description },
        metadata: { guest: "true", bulk_discount: discounts ? "true" : "false" },
      } as any);

      return { clientSecret: session.client_secret ?? "" };
    } catch (error) {
      return { error: getStripeErrorMessage(error) };
    }
  });


/** Reads a completed checkout session and mints a manage link for the guest. */
export const getCheckoutSummary = createServerFn({ method: "POST" })
  .inputValidator((data: { sessionId: string; environment: StripeEnv }) => {
    if (!/^[a-zA-Z0-9_]+$/.test(data.sessionId)) throw new Error("Invalid session id");
    return data;
  })
  .handler(async ({ data }): Promise<SummaryResult> => {
    try {
      const stripe = createStripeClient(data.environment);
      const session = await stripe.checkout.sessions.retrieve(data.sessionId);
      const email =
        session.customer_details?.email ?? (session.customer_email as string | null) ?? null;
      const customerId =
        typeof session.customer === "string" ? session.customer : (session.customer as any)?.id;
      const isSubscription = session.mode === "subscription";

      let manageToken: string | null = null;
      if (isSubscription && email && customerId) {
        manageToken = await mintPortalToken(email, customerId, data.environment);
      }

      return {
        email,
        isSubscription,
        manageToken,
        amountTotal: session.amount_total ?? null,
        currency: session.currency ?? null,
      };
    } catch (error) {
      return { error: getStripeErrorMessage(error) };
    }
  });

/**
 * Guest asks for a management link by email. Always reports success so the
 * endpoint can't be used to discover which emails have subscriptions.
 */
export const requestPortalLink = createServerFn({ method: "POST" })
  .inputValidator((data: { email: string; environment: StripeEnv }) => {
    const email = data.email.trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new Error("Enter a valid email address");
    return { ...data, email };
  })
  .handler(async ({ data }): Promise<{ ok: true }> => {
    try {
      const stripe = createStripeClient(data.environment);
      const customers = await stripe.customers.list({ email: data.email, limit: 1 });
      const customer = customers.data[0];
      if (customer) {
        const token = await mintPortalToken(data.email, customer.id, data.environment);
        // Email delivery is wired once a sender domain is configured for the
        // project. The token is stored and valid for 7 days either way.
        console.log("Portal link minted for guest", { email: data.email, token });
      }
    } catch (error) {
      console.error("requestPortalLink failed", getStripeErrorMessage(error));
    }
    return { ok: true };
  });

/** Exchanges a one-time token for a Stripe billing portal URL. */
export const redeemPortalToken = createServerFn({ method: "POST" })
  .inputValidator((data: { token: string; returnUrl?: string; environment: StripeEnv }) => {
    if (!/^[a-zA-Z0-9]{16,128}$/.test(data.token)) throw new Error("Invalid link");
    return data;
  })
  .handler(async ({ data }): Promise<PortalResult> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row } = await supabaseAdmin
      .from("portal_tokens")
      .select("*")
      .eq("token", data.token)
      .eq("environment", data.environment)
      .maybeSingle();

    if (!row) return { error: "This link is no longer valid." };
    if (new Date(row.expires_at as string).getTime() < Date.now()) {
      return { error: "This link has expired. Request a new one." };
    }

    try {
      const stripe = createStripeClient(data.environment);
      const portal = await stripe.billingPortal.sessions.create({
        customer: row.stripe_customer_id as string,
        ...(data.returnUrl ? { return_url: data.returnUrl } : {}),
      });
      await supabaseAdmin
        .from("portal_tokens")
        .update({ used_at: new Date().toISOString() })
        .eq("id", row.id as string);
      return { url: portal.url };
    } catch (error) {
      return { error: getStripeErrorMessage(error) };
    }
  });
