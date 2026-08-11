import { createFileRoute } from "@tanstack/react-router";
import { EmbeddedCheckoutProvider, EmbeddedCheckout } from "@stripe/react-stripe-js";
import { useCallback, useMemo } from "react";
import { getStripe, getStripeEnvironment } from "@/lib/stripe";
import { createGuestCheckout } from "@/utils/payments.functions";
import type { CheckoutLine } from "@/lib/price-map";

interface Props {
  lines: CheckoutLine[];
  returnUrl: string;
}

export function GuestCheckout({ lines, returnUrl }: Props) {
  const fetchClientSecret = useCallback(async (): Promise<string> => {
    const result = await createGuestCheckout({
      data: { lines, returnUrl, environment: getStripeEnvironment() },
    });
    if ("error" in result) throw new Error(result.error);
    if (!result.clientSecret) throw new Error("Checkout could not be started.");
    return result.clientSecret;
  }, [lines, returnUrl]);

  const options = useMemo(() => ({ fetchClientSecret }), [fetchClientSecret]);

  return (
    <div id="checkout">
      <EmbeddedCheckoutProvider stripe={getStripe()} options={options}>
        <EmbeddedCheckout />
      </EmbeddedCheckoutProvider>
    </div>
  );
}

export const Route = createFileRoute as never;
