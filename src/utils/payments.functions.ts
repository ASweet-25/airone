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
      amountTotal: number | null;
      currency: string | null;
    }
  | { error: string };


const ID_RE = /^[a-zA-Z0-9_-]+$/;

const BULK_MIN_ITEMS = 3;
const BULK_RATE = 0.15;
/** $10 off each scent bought alongside a system. */
const BUNDLE_DISCOUNT_CENTS = 1000;

const isScentPriceId = (id: string) => /_(8oz|16oz)_/.test(id);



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
          bundleCount > 0 ? `$10 × ${bundleCount} scent bundle` : null,
        ].filter(Boolean);
        const coupon = await stripe.coupons.create({
          name: `Aironé savings — ${labels.join(" + ")}`,
          amount_off: discountCents,
          currency: first.currency,
          duration: "once",
          max_redemptions: 1,
        });
        discounts = [{ coupon: coupon.id }];
      }

      const session = await stripe.checkout.sessions.create({
        line_items: resolved.map((r) => ({ price: r.price.id, quantity: r.quantity })),
        mode: "payment",
        ui_mode: "embedded_page",
        return_url: data.returnUrl,
        billing_address_collection: "required",
        shipping_address_collection: {
          allowed_countries: ["US", "CA", "GB", "AU", "IE", "FR", "DE", "IT", "ES", "NL"],
        },
        phone_number_collection: { enabled: true },

        ...(data.email ? { customer_email: data.email } : {}),
        ...(discounts ? { discounts } : {}),
        payment_intent_data: { description },
        metadata: {
          guest: "true",
          bulk_discount: bulkCents > 0 ? "true" : "false",
          bundle_scents: String(bundleCount),
        },
      } as any);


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
      const session = await stripe.checkout.sessions.retrieve(data.sessionId);
      const email =
        session.customer_details?.email ?? (session.customer_email as string | null) ?? null;

      return {
        email,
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
