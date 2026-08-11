import { createFileRoute } from "@tanstack/react-router";
import { createStripeClient, getStripeErrorMessage } from "@/lib/stripe.server";

/** One-off maintenance endpoint: classifies every product as tangible goods. */
export const Route = createFileRoute("/api/public/tax-setup")({
  server: {
    handlers: {
      GET: async () => {
        try {
          const stripe = createStripeClient("sandbox");
          const products = await stripe.products.list({ limit: 100, active: true });
          const updated: string[] = [];
          for (const product of products.data) {
            await stripe.products.update(product.id, { tax_code: "txcd_99999999" });
            updated.push(product.name);
          }
          return Response.json({ updated });
        } catch (error) {
          return Response.json({ error: getStripeErrorMessage(error) }, { status: 500 });
        }
      },
    },
  },
});
