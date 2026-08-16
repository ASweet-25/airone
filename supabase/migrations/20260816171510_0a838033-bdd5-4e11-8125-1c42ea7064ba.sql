ALTER TABLE public.guest_orders
  ADD COLUMN IF NOT EXISTS order_number text,
  ADD COLUMN IF NOT EXISTS customer_name text,
  ADD COLUMN IF NOT EXISTS phone text,
  ADD COLUMN IF NOT EXISTS items jsonb NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS ship_line1 text,
  ADD COLUMN IF NOT EXISTS ship_line2 text,
  ADD COLUMN IF NOT EXISTS ship_city text,
  ADD COLUMN IF NOT EXISTS ship_state text,
  ADD COLUMN IF NOT EXISTS ship_postal_code text,
  ADD COLUMN IF NOT EXISTS ship_country text,
  ADD COLUMN IF NOT EXISTS amount_subtotal integer,
  ADD COLUMN IF NOT EXISTS amount_shipping integer,
  ADD COLUMN IF NOT EXISTS amount_discount integer,
  ADD COLUMN IF NOT EXISTS amount_tax integer;

CREATE SEQUENCE IF NOT EXISTS public.guest_order_number_seq START 1001;

CREATE OR REPLACE FUNCTION public.set_guest_order_number()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  IF NEW.order_number IS NULL THEN
    NEW.order_number := 'AIR-' || nextval('public.guest_order_number_seq')::text;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS set_guest_order_number_trigger ON public.guest_orders;
CREATE TRIGGER set_guest_order_number_trigger
  BEFORE INSERT ON public.guest_orders
  FOR EACH ROW EXECUTE FUNCTION public.set_guest_order_number();

CREATE UNIQUE INDEX IF NOT EXISTS guest_orders_order_number_key ON public.guest_orders(order_number);
CREATE INDEX IF NOT EXISTS guest_orders_email_idx ON public.guest_orders(lower(email));