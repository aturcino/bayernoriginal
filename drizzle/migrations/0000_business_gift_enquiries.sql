CREATE TABLE public.business_gift_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  company text NOT NULL CHECK (char_length(company) BETWEEN 1 AND 200),
  contact_name text NOT NULL CHECK (char_length(contact_name) BETWEEN 1 AND 200),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 320),
  recipients integer CHECK (recipients IS NULL OR recipients BETWEEN 1 AND 100000),
  budget_per_person text CHECK (budget_per_person IS NULL OR char_length(budget_per_person) <= 50),
  delivery_date date,
  occasion text CHECK (occasion IS NULL OR char_length(occasion) <= 100),
  custom_branding boolean NOT NULL DEFAULT false,
  delivery_location text CHECK (delivery_location IS NULL OR char_length(delivery_location) <= 200),
  message text CHECK (message IS NULL OR char_length(message) <= 3000),
  language text NOT NULL DEFAULT 'en' CHECK (language IN ('en','de'))
);
GRANT INSERT ON public.business_gift_enquiries TO anon, authenticated;
GRANT SELECT ON public.business_gift_enquiries TO authenticated;
GRANT ALL ON public.business_gift_enquiries TO service_role;
ALTER TABLE public.business_gift_enquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit an enquiry" ON public.business_gift_enquiries FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Admins can read enquiries" ON public.business_gift_enquiries FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));