CREATE TABLE public.guest_subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  stripe_customer_id text NOT NULL,
  stripe_subscription_id text NOT NULL UNIQUE,
  price_id text,
  status text NOT NULL DEFAULT 'active',
  current_period_end timestamptz,
  cancel_at_period_end boolean NOT NULL DEFAULT false,
  environment text NOT NULL DEFAULT 'sandbox',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.guest_subscriptions TO service_role;
ALTER TABLE public.guest_subscriptions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "service_role manages guest subscriptions" ON public.guest_subscriptions FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE INDEX idx_guest_subscriptions_email ON public.guest_subscriptions (lower(email));

CREATE TABLE public.guest_orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text,
  stripe_session_id text NOT NULL UNIQUE,
  stripe_customer_id text,
  amount_total integer,
  currency text,
  status text NOT NULL DEFAULT 'paid',
  environment text NOT NULL DEFAULT 'sandbox',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.guest_orders TO service_role;
ALTER TABLE public.guest_orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "service_role manages guest orders" ON public.guest_orders FOR ALL TO service_role USING (true) WITH CHECK (true);

CREATE TABLE public.portal_tokens (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  token text NOT NULL UNIQUE,
  email text NOT NULL,
  stripe_customer_id text NOT NULL,
  expires_at timestamptz NOT NULL,
  used_at timestamptz,
  environment text NOT NULL DEFAULT 'sandbox',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.portal_tokens TO service_role;
ALTER TABLE public.portal_tokens ENABLE ROW LEVEL SECURITY;
CREATE POLICY "service_role manages portal tokens" ON public.portal_tokens FOR ALL TO service_role USING (true) WITH CHECK (true);