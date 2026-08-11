import { createFileRoute } from "@tanstack/react-router";
import { createClient } from "@supabase/supabase-js";
import { type StripeEnv, verifyWebhook } from "@/lib/stripe.server";

let _supabase: ReturnType<typeof createClient> | null = null;
function getSupabase() {
  if (!_supabase) {
    _supabase = createClient(
      process.env["SUPABASE_URL"]!,
      process.env["SUPABASE_SERVICE_ROLE_KEY"]!,
    );
  }
  return _supabase;
}

function iso(seconds: number | null | undefined): string | null {
  return seconds ? new Date(seconds * 1000).toISOString() : null;
}

async function upsertSubscription(subscription: any, env: StripeEnv, email?: string | null) {
  const item = subscription.items?.data?.[0];
  const priceId =
    item?.price?.lookup_key || item?.price?.metadata?.lovable_external_id || item?.price?.id;
  const periodEnd = item?.current_period_end ?? subscription.current_period_end;

  const customerId =
    typeof subscription.customer === "string" ? subscription.customer : subscription.customer?.id;

  let resolvedEmail = email ?? null;
  if (!resolvedEmail) {
    const { data: existing } = await getSupabase()
      .from("guest_subscriptions")
      .select("email")
      .eq("stripe_subscription_id", subscription.id)
      .maybeSingle();
    resolvedEmail = (existing?.email as string) ?? null;
  }

  await getSupabase()
    .from("guest_subscriptions")
    .upsert(
      {
        email: resolvedEmail ?? "unknown",
        stripe_customer_id: customerId,
        stripe_subscription_id: subscription.id,
        price_id: priceId,
        status: subscription.status,
        current_period_end: iso(periodEnd),
        cancel_at_period_end: subscription.cancel_at_period_end ?? false,
        environment: env,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "stripe_subscription_id" },
    );
}

async function recordOrder(session: any, env: StripeEnv) {
  await getSupabase()
    .from("guest_orders")
    .upsert(
      {
        email: session.customer_details?.email ?? session.customer_email ?? null,
        stripe_session_id: session.id,
        stripe_customer_id:
          typeof session.customer === "string" ? session.customer : (session.customer?.id ?? null),
        amount_total: session.amount_total ?? null,
        currency: session.currency ?? null,
        status: session.payment_status === "unpaid" ? "pending" : "paid",
        environment: env,
      },
      { onConflict: "stripe_session_id" },
    );
}

async function handleWebhook(req: Request, env: StripeEnv) {
  const event = await verifyWebhook(req, env);
  const object = event.data.object;

  switch (event.type) {
    case "customer.subscription.created":
    case "customer.subscription.updated":
      await upsertSubscription(object, env);
      break;
    case "customer.subscription.deleted":
      await getSupabase()
        .from("guest_subscriptions")
        .update({ status: "canceled", updated_at: new Date().toISOString() })
        .eq("stripe_subscription_id", object.id)
        .eq("environment", env);
      break;
    case "checkout.session.completed":
      if (object.payment_status !== "unpaid") {
        await recordOrder(object, env);
      }
      break;
    case "checkout.session.async_payment_succeeded":
      await recordOrder(object, env);
      break;
    default:
      console.log("Unhandled event:", event.type);
  }
}

export const Route = createFileRoute("/api/public/payments/webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const rawEnv = new URL(request.url).searchParams.get("env");
        if (rawEnv !== "sandbox" && rawEnv !== "live") {
          console.error("Webhook received with invalid env:", rawEnv);
          return Response.json({ received: true, ignored: "invalid env" });
        }
        try {
          await handleWebhook(request, rawEnv);
          return Response.json({ received: true });
        } catch (e) {
          console.error("Webhook error:", e);
          return new Response("Webhook error", { status: 400 });
        }
      },
    },
  },
});
