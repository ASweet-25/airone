# Local delivery vs. flat-rate shipping

Local (Bell County) shoppers should no longer see shipping quietly zeroed out as "complimentary". They pick between free local hand delivery and normal shipping, and the flat shipping fee becomes $10 for everyone.

## What changes

1. Flat standard shipping goes from $9.95 to $10.00 site-wide.
2. The free-shipping-over-$150 waiver stays as-is for all orders, local included.
3. On the checkout summary, a local ZIP no longer forces shipping to $0. It shows the standard shipping line (its real price: $10, or complimentary above $150) plus a note that free local delivery can be chosen at payment, so the total shown is the ship-it total and the customer can only lower it.
4. In Stripe checkout, local ZIPs continue to see two shipping options — "Free local delivery — Bell County, Texas" ($0, 1–2 business days) and standard shipping at its real rate — with the free option listed first so it is the default selection.
5. Non-local ZIPs are unchanged: standard shipping only, $10 (or complimentary above $150).

## Technical notes

- `src/lib/commerce.ts`: `FLAT_SHIPPING` 9.95 → 10.
- `src/routes/checkout.index.tsx`: drop `zipIsLocal ? 0 : shippingFor(total)`; always use `shippingFor(total)` for the displayed shipping/total, and change the local confirmation copy to say free local delivery is selectable at payment rather than already applied.
- `src/utils/payments.functions.ts`: keep both shipping options for local ZIPs but stop overriding `shippingCents` to 0 — the `standardOption` keeps the real `standardShippingCents`, and metadata records the offered rate rather than assuming free. Order of `shipping_options` stays `[localOption, standardOption]` so Stripe preselects free delivery.

## Testing

Sandbox with the $1 test product: ZIP 76502 should show a $10 shipping line with a free-local-delivery note, and Stripe should preselect free delivery with a $10 alternative. ZIP 10001 should show $10 standard only. A cart above $150 should show complimentary standard shipping in both cases.
