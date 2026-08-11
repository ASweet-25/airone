/**
 * Shared commerce rules. Imported by both the cart UI and the checkout server
 * function so the numbers can never drift between what a customer is shown and
 * what Stripe actually charges.
 */

/** Flat standard shipping fee, in dollars. */
export const FLAT_SHIPPING = 9.95;

/** Orders at or above this payable amount ship free. */
export const FREE_SHIPPING_THRESHOLD = 150;

/** Shipping charged on a given payable (post-discount) order total. */
export function shippingFor(payable: number): number {
  return payable >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING;
}
