import type { CartItem } from "@/lib/cart-context";

/**
 * Maps a catalog product + size (+ subscription flag) to the human-readable
 * Stripe price id created for this store.
 */
export function priceIdFor(slug: string, size: string, subscribe: boolean): string | null {
  const base = slug.replace(/-/g, "_");

  if (size === "8 oz") return `${base}_8oz_${subscribe ? "sub" : "once"}`;
  if (size === "16 oz") return `${base}_16oz_${subscribe ? "sub" : "once"}`;

  // Systems (diffusers) are one-time only; their size label is the model name.
  return `${base}_once`;
}

export interface CheckoutLine {
  priceId: string;
  quantity: number;
}

export function cartToLines(items: CartItem[]): CheckoutLine[] {
  const lines: CheckoutLine[] = [];
  for (const item of items) {
    const priceId = priceIdFor(item.product.slug, item.size, Boolean(item.subscribe));
    if (!priceId) continue;
    lines.push({ priceId, quantity: item.quantity });
  }
  return lines;
}
