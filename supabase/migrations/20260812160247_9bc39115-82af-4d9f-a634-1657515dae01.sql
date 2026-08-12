ALTER TABLE public.order_fulfillment ADD COLUMN IF NOT EXISTS archived boolean NOT NULL DEFAULT false;

CREATE TABLE public.manual_orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text,
  name text,
  phone text,
  line1 text,
  line2 text,
  city text,
  state text,
  postal_code text,
  country text,
  items text,
  amount_total integer NOT NULL DEFAULT 0,
  currency text NOT NULL DEFAULT 'usd',
  notes text,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

GRANT ALL ON public.manual_orders TO service_role;

ALTER TABLE public.manual_orders ENABLE ROW LEVEL SECURITY;

CREATE TRIGGER update_manual_orders_updated_at
BEFORE UPDATE ON public.manual_orders
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();