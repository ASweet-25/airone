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

/** Local free-delivery zone: Bell County, Texas. */
export const LOCAL_DELIVERY_COUNTY = "Bell County, Texas";

/** ZIP codes served by complimentary local delivery (Bell County, TX). */
export const LOCAL_DELIVERY_ZIPS = [
  "76501", "76502", "76503", "76504", "76505", "76508", "76513", "76518",
  "76519", "76522", "76526", "76533", "76534", "76539", "76540", "76541",
  "76542", "76543", "76544", "76547", "76548", "76549", "76554", "76559",
  "76564", "76569", "76571", "76579", "76596", "76597", "76598", "76599",
  "76853",
];

/** True when a US ZIP (5-digit or ZIP+4) falls inside the local delivery zone. */
export function isLocalDeliveryZip(zip: string): boolean {
  return LOCAL_DELIVERY_ZIPS.includes(zip.trim().slice(0, 5));
}
