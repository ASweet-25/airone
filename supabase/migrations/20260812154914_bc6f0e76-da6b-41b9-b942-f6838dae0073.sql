CREATE TABLE public.order_fulfillment (
  session_id TEXT PRIMARY KEY,
  status TEXT NOT NULL DEFAULT 'new',
  carrier TEXT,
  tracking_number TEXT,
  tracking_url TEXT,
  notes TEXT,
  priority BOOLEAN NOT NULL DEFAULT false,
  shipped_at TIMESTAMPTZ,
  delivered_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT order_fulfillment_status_check CHECK (status IN ('new','processing','packed','shipped','delivered','cancelled','on_hold'))
);

GRANT ALL ON public.order_fulfillment TO service_role;

ALTER TABLE public.order_fulfillment ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$ BEGIN NEW.updated_at = now(); RETURN NEW; END; $$
LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_order_fulfillment_updated_at
BEFORE UPDATE ON public.order_fulfillment
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();