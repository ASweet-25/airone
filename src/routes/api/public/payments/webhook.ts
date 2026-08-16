import { createFileRoute } from "@tanstack/react-router";
import { createClient } from "@supabase/supabase-js";
import { type StripeEnv, verifyWebhook, createStripeClient } from "@/lib/stripe.server";

let _supabase: any = null;
function getSupabase(): any {
  if (!_supabase) {
    _supabase = createClient(
      process.env["SUPABASE_URL"]!,
      process.env["SUPABASE_SERVICE_ROLE_KEY"]!,
    );
  }
  return _supabase;
}

async function recordOrder(session: any, env: StripeEnv) {
  // Re-read the session from Stripe with line items so the order record is
  // self-contained: the dashboard and the customer lookup must not depend on
  // a live Stripe round-trip.
  let items: { description: string; quantity: number; amount: number }[] = [];
  let full = session;
  try {
    const stripe = createStripeClient(env);
    full = await stripe.checkout.sessions.retrieve(session.id, {
      expand: ["line_items", "total_details"],
    });
    items = (full.line_items?.data ?? []).map((li: any) => ({
      description: li.description ?? "",
      quantity: li.quantity ?? 1,
      amount: li.amount_total ?? 0,
    }));
  } catch (e) {
    console.error("Could not expand session line items:", e);
  }

  const shipping = full.collected_information?.shipping_details ?? full.shipping_details ?? null;
  const address = shipping?.address ?? full.customer_details?.address ?? {};

  const { data: saved } = await getSupabase()
    .from("guest_orders")
    .upsert(
      {
        email: full.customer_details?.email ?? full.customer_email ?? null,
        customer_name: shipping?.name ?? full.customer_details?.name ?? null,
        phone: full.customer_details?.phone ?? null,
        stripe_session_id: full.id,
        stripe_customer_id:
          typeof full.customer === "string" ? full.customer : (full.customer?.id ?? null),
        items,
        ship_line1: address.line1 ?? null,
        ship_line2: address.line2 ?? null,
        ship_city: address.city ?? null,
        ship_state: address.state ?? null,
        ship_postal_code: address.postal_code ?? null,
        ship_country: address.country ?? null,
        amount_subtotal: full.amount_subtotal ?? null,
        amount_shipping: full.total_details?.amount_shipping ?? null,
        amount_discount: full.total_details?.amount_discount ?? null,
        amount_tax: full.total_details?.amount_tax ?? null,
        amount_total: full.amount_total ?? null,
        currency: full.currency ?? null,
        status: full.payment_status === "unpaid" ? "pending" : "paid",
        environment: env,
      },
      { onConflict: "stripe_session_id" },
    )
    .select()
    .maybeSingle();

  // Seed a fulfillment row so every paid order appears in the admin queue
  // even before anyone touches it.
  await getSupabase()
    .from("order_fulfillment")
    .upsert({ session_id: full.id }, { onConflict: "session_id", ignoreDuplicates: true });

  // Internal order alert to the team inbox(es).
  try {
    const { notifyTeam } = await import("@/lib/email-templates/notify-team");
    await notifyTeam("order-notification", {
      templateData: {
        orderNumber: saved?.order_number ?? full.id,
        customerName: shipping?.name ?? full.customer_details?.name ?? null,
        email: full.customer_details?.email ?? full.customer_email ?? null,
        phone: full.customer_details?.phone ?? null,
        items,
        total: full.amount_total ?? null,
        currency: full.currency ?? "usd",
        address,
      },
      idempotencyKey: `order-${full.id}`,
    });
  } catch (e) {
    console.error("Order notification failed:", e);
  }

  // Customer-facing order confirmation.
  const customerEmail = full.customer_details?.email ?? full.customer_email ?? null;
  if (customerEmail) {
    try {
      const { sendTemplateEmail } = await import("@/lib/email-templates/send-email");
      await sendTemplateEmail("order-confirmation", customerEmail, {
        templateData: {
          orderNumber: saved?.order_number ?? full.id,
          customerName: shipping?.name ?? full.customer_details?.name ?? null,
          items,
          subtotal: full.amount_subtotal ?? null,
          shipping: full.total_details?.amount_shipping ?? null,
          discount: full.total_details?.amount_discount ?? null,
          tax: full.total_details?.amount_tax ?? null,
          total: full.amount_total ?? null,
          currency: full.currency ?? "usd",
          address,
        },
        idempotencyKey: `order-confirmation-${full.id}`,
        replyTo: "info@aironecollection.com",
      });
    } catch (e) {
      console.error("Order confirmation email failed:", e);
    }
  }
}


async function handleWebhook(req: Request, env: StripeEnv) {
  const event = await verifyWebhook(req, env);
  const object = event.data.object;

  switch (event.type) {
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
