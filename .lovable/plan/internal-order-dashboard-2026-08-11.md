# Internal Order Dashboard

A private admin page inside AIRONÉ where you can see every order — customer email, shipping and billing address, items purchased, amount, and payment status — pulled live from Stripe.

## Access

- New route `/admin/orders`, not linked anywhere in the site navigation.
- Protected by a single admin passcode stored as a backend secret.
- The passcode is entered on a simple unlock screen. It is verified on the server (never compared in the browser), and a short-lived signed session cookie keeps you logged in so you don't retype it on every visit.
- Wrong passcode attempts are rate-limited and return a generic error.

## What the dashboard shows

Order list (most recent first, paginated):

- Date and time
- Customer email and name
- Order total and currency
- Payment status (paid, pending, refunded, failed)
- Fulfillment note: whether the order has been marked shipped in Stripe

Order detail (expand a row or open a drawer):

- Full shipping address
- Billing address and payment method summary (brand + last 4)
- Line items: product name, size, quantity, unit price
- Discounts applied (bulk 15%, $10 scent bundle)
- Stripe session / payment intent ID for reference
- Link to open the same order in Stripe

Controls:

- Search by email or order ID
- Filter by payment status
- Sandbox / live environment toggle
- Refresh button (data is always fetched live, never cached across users)

## Notes

- Nothing new is stored in the database — every load reads from Stripe, so what you see always matches Stripe exactly.
- Marking orders as shipped/fulfilled is not included here since that state lives in Stripe. If you want fulfillment tracking managed inside the site later, that would need a stored orders table.

## Technical detail

- `src/lib/admin.server.ts`: passcode check against a new `ADMIN_DASHBOARD_PASSCODE` secret, HMAC-signed session cookie mint/verify (constant-time compare).
- `src/utils/admin-orders.functions.ts`: server functions `adminLogin`, `adminLogout`, `listAdminOrders`, `getAdminOrder`. Each order function verifies the admin cookie first, then uses `createStripeClient(env)` from `@/lib/stripe.server` and returns `{ error }` on Stripe failures.
- Stripe reads: `checkout.sessions.list` with `expand` for `line_items`, `customer_details`, `payment_intent`, plus `paymentIntents.retrieve` for the charge's billing details and card brand/last4. Pagination via `starting_after`.
- Routes: `src/routes/admin.orders.tsx` (list + unlock gate) and a detail drawer component under `src/components/admin/`.
- Responses set `Cache-Control: no-store`; no PII is logged.
- Styled with the existing AIRONÉ tokens (noir/champagne), but kept utilitarian and dense for scanning.
