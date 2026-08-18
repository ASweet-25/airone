import { EmbeddedCheckoutProvider, EmbeddedCheckout } from "@stripe/react-stripe-js";
import { useCallback, useMemo, useState } from "react";
import { getStripe, getStripeEnvironment } from "@/lib/stripe";
import { createGuestCheckout } from "@/utils/payments.functions";
import type { CheckoutLine } from "@/lib/price-map";

interface Props {
  lines: CheckoutLine[];
  returnUrl: string;
  postalCode?: string;
}

export function GuestCheckout({ lines, returnUrl, postalCode }: Props) {
  const [error, setError] = useState<string | null>(null);
  const key = JSON.stringify(lines);

  const fetchClientSecret = useCallback(async (): Promise<string> => {
    const result = await createGuestCheckout({
      data: {
        lines: JSON.parse(key),
        postalCode,
        returnUrl,
        environment: getStripeEnvironment(),
      },
    });
    if ("error" in result) {
      setError(result.error);
      throw new Error(result.error);
    }
    if (!result.clientSecret) {
      setError("Checkout could not be started.");
      throw new Error("Checkout could not be started.");
    }
    return result.clientSecret;
  }, [key, returnUrl, postalCode]);

  const options = useMemo(() => ({ fetchClientSecret }), [fetchClientSecret]);

  if (error) {
    return (
      <div className="border border-ember/60 bg-ember/10 px-6 py-8">
        <p className="eyebrow mb-3">Checkout unavailable</p>
        <p className="text-ink" style={{ fontSize: 14, lineHeight: 1.7 }}>
          {error}
        </p>
      </div>
    );
  }

  return (
    <div id="checkout">
      <EmbeddedCheckoutProvider stripe={getStripe()} options={options}>
        <EmbeddedCheckout />
      </EmbeddedCheckoutProvider>
    </div>
  );
}
