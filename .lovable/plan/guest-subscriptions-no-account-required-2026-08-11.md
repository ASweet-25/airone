# Guest Subscriptions (No Account Required)

Customers can subscribe to fragrance refills with just an email and card — no password, no login. Managing or cancelling happens through a secure link emailed to them.

## How it works

```text
PDP "Subscribe & save 15%" → Add to bag → Checkout
   → Stripe Checkout (email + card only)
   → Stripe creates the customer + recurring subscription
   → Confirmation page + receipt email with "Manage subscription" link

Later:
   /account → enter email → emailed one-time link → Stripe billing portal
   (skip, pause, change address, cancel)
```

The subscription lives in Stripe, not in a user table. Email is the identity. Nobody can view another person's subscription without receiving the link in their inbox.

## Scope

Signature fragrance refills only (Aironé No. 1–4, 8 oz and 16 oz). Diffuser systems stay one-time purchase, as today. Every refill gets two prices in Stripe: one-time and a 15%-off recurring price billed every 6 weeks.

## What gets built

1. **Enable Stripe payments** (Lovable's built-in Stripe — no Stripe account setup needed). Starts in test mode so we can run real checkouts with test cards.
2. **Create products in Stripe**: 8 refill SKUs (4 scents x 2 sizes), each with a one-time price and a recurring 6-week price at 15% off.
3. **Checkout flow**: the cart already tracks whether an item was chosen as subscribe or one-time. Checkout sends the matching Stripe price. Mixed carts (a refill subscription plus a one-time system) are split so the subscription bills recurring and the rest bills once.
4. **Confirmation page** at `/checkout/success` that thanks the customer and explains when the next refill ships.
5. **Manage page** at `/account`, replacing the current sign-in form: a single email field, "Email me a manage link". It always shows the same neutral confirmation whether or not the email has a subscription (so the page can't be used to probe for customers).
6. **Portal link endpoint**: looks up the Stripe customer by email and emails a short-lived Stripe billing portal link. Rate-limited per email.
7. **Copy updates**: PDP subscribe option and cart explain "no account needed — manage anytime by email".

## Trade-offs worth knowing

- No order history page in the app; the Stripe portal is the customer's self-serve surface.
- If a customer mistypes their email at checkout, they lose the management path until they contact you — the confirmation page will show their email prominently so mistakes get caught early.
- Physical goods mean you handle shipping and tax registration; Stripe will calculate and collect tax at checkout, you file it.

## Technical notes

- Stripe Checkout in `subscription` mode with `customer_creation` and `customer_email`; no Supabase auth involved.
- Checkout session creation and portal-link generation run in `createServerFn` handlers; the Stripe secret is never exposed client-side.
- A `/api/public/webhooks/stripe` server route verifies the Stripe signature and records subscription events. This needs Lovable Cloud enabled for a small `subscriptions` table (email, Stripe IDs, status) to power the emailed-link lookup and for order records — I'll enable it as part of this work.
- Transactional email for the portal link goes through Stripe's built-in emails where possible; if a custom send is needed, that's a separate step and I'll flag it.
- Existing `cart-context` gains a `subscribe` flag per line item so the correct Stripe price is used at checkout.
