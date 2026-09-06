# Sold out with pre-order — Aironé Essential & Aironé Home

Mark Aironé Essential and Aironé Home as sold out, while still letting customers buy them now as a pre-order. Payment is taken in full at checkout, and no ship-by date is promised.

## What customers will see

- **Product page:** a "Sold out — available for pre-order" badge near the name, and the button reads "Pre-order" instead of "Add to bag". A short line under the button explains: paid today, ships as soon as stock arrives.
- **Collection grid:** a small "Pre-order" tag on the two affected products so it's clear before clicking.
- **Bag and cart drawer:** the item line shows a "Pre-order" tag, plus a note that the order contains a pre-order item and ships when stock arrives.
- **Checkout:** same flow and same prices as today; the pre-order note stays visible above the payment form.
- **Confirmation page and receipt email:** a line stating the order includes a pre-order item that ships once back in stock.
- **Order dashboard:** pre-order items are labelled so those orders are easy to spot before fulfilling.

Everything else — bundle discount, bulk discount, shipping, local delivery — behaves exactly as it does now.

## Technical notes

- Add an optional `preOrder?: boolean` field to the `Product` type in `src/lib/mock-data.ts`; set it on `airone-essential` and `airone-home`. No other product data changes.
- Presentation only: `ProductCard`, `products.$slug.tsx` (badge, button label, helper copy, sticky mobile bar), `CartDrawer`, `cart.tsx`, `checkout.index.tsx`, `checkout.return.tsx`.
- Order confirmation email template gains a conditional pre-order line derived from the stored line items.
- Admin order views label lines whose product slug is a pre-order product.
- No schema changes, no new Stripe prices, no changes to checkout session creation or discount math.
