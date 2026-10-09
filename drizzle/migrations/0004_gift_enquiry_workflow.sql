ALTER TABLE public.business_gift_enquiries
  ADD COLUMN IF NOT EXISTS phone text,
  ADD COLUMN IF NOT EXISTS personalisation text[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS delivery_preference text,
  ADD COLUMN IF NOT EXISTS gift_concept text,
  ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'new',
  ADD COLUMN IF NOT EXISTS internal_notes text,
  ADD COLUMN IF NOT EXISTS confirmed_price text,
  ADD COLUMN IF NOT EXISTS updated_at timestamptz NOT NULL DEFAULT now();
ALTER TABLE public.business_gift_enquiries ALTER COLUMN company DROP NOT NULL;

CREATE OR REPLACE FUNCTION public.validate_gift_enquiry()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  IF NEW.status NOT IN ('new','supplier_pricing','preparing','quote_sent','approved','fulfilment','completed','declined') THEN
    RAISE EXCEPTION 'invalid status'; END IF;
  IF NEW.delivery_preference IS NOT NULL AND NEW.delivery_preference NOT IN ('one','multiple','undecided') THEN
    RAISE EXCEPTION 'invalid delivery preference'; END IF;
  IF TG_OP = 'INSERT' AND (current_setting('request.jwt.claim.role', true) IS DISTINCT FROM 'service_role')
     AND NOT public.has_role(auth.uid(), 'admin') THEN
    NEW.status := 'new'; NEW.internal_notes := NULL; NEW.confirmed_price := NULL;
  END IF;
  NEW.updated_at := now();
  RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS validate_gift_enquiry ON public.business_gift_enquiries;
CREATE TRIGGER validate_gift_enquiry BEFORE INSERT OR UPDATE ON public.business_gift_enquiries
FOR EACH ROW EXECUTE FUNCTION public.validate_gift_enquiry();

GRANT UPDATE ON public.business_gift_enquiries TO authenticated;
GRANT ALL ON public.business_gift_enquiries TO service_role;
DROP POLICY IF EXISTS "Admins update gift enquiries" ON public.business_gift_enquiries;
CREATE POLICY "Admins update gift enquiries" ON public.business_gift_enquiries
FOR UPDATE TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));