import type { CartItem } from "@/lib/cart-context";

/**
 * Maps a catalog product + size to the human-readable Stripe price id created
 * for this store. Everything is a one-time purchase.
 */
export function priceIdFor(slug: string, size: string): string | null {
  if (slug === "test-purchase") return "dummy_test_once";

  const base = slug.replace(/-/g, "_");

  if (size === "8 oz") return `${base}_8oz_once`;
  if (size === "16 oz") return `${base}_16oz_once`;

  // Systems (diffusers) — their size label is the model name.
  return `${base}_once`;
}

export interface CheckoutLine {
  priceId: string;
  quantity: number;
}

export function cartToLines(items: CartItem[]): CheckoutLine[] {
  const lines: CheckoutLine[] = [];
  for (const item of items) {
    const priceId = priceIdFor(item.product.slug, item.size);
    if (!priceId) continue;
    lines.push({ priceId, quantity: item.quantity });
  }
  return lines;
}

/** Bag entries with no purchasable price id — surfaced instead of failing at Stripe. */
export function unmappedItems(items: CartItem[]): CartItem[] {
  return items.filter((item) => !priceIdFor(item.product.slug, item.size));
}

