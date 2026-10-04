ALTER TABLE public.brands ADD COLUMN IF NOT EXISTS shop_url text, ADD COLUMN IF NOT EXISTS partner_plan text NOT NULL DEFAULT 'listed', ADD COLUMN IF NOT EXISTS editorial_status text NOT NULL DEFAULT 'approved', ADD COLUMN IF NOT EXISTS badges text[] NOT NULL DEFAULT '{}';
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS gift_eligible boolean NOT NULL DEFAULT true, ADD COLUMN IF NOT EXISTS badges text[] NOT NULL DEFAULT '{}';

CREATE OR REPLACE VIEW public.brands_public AS
SELECT id, slug, name, description_en, description_de, story_en, story_de, website, region, region_key, logo_url, cover_image_url, is_featured, is_active, subscription_tier, created_at, updated_at, shop_url, partner_plan, badges
FROM public.brands WHERE is_active = true;

CREATE TABLE public.outbound_clicks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  brand_id uuid REFERENCES public.brands(id) ON DELETE SET NULL,
  product_id uuid REFERENCES public.products(id) ON DELETE SET NULL,
  source_page text,
  campaign text,
  destination_url text NOT NULL
);
GRANT INSERT ON public.outbound_clicks TO anon, authenticated;
GRANT SELECT ON public.outbound_clicks TO authenticated;
GRANT ALL ON public.outbound_clicks TO service_role;
ALTER TABLE public.outbound_clicks ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can record outbound clicks" ON public.outbound_clicks FOR INSERT TO anon, authenticated WITH CHECK (brand_id IS NOT NULL AND char_length(destination_url) < 2000 AND coalesce(char_length(source_page),0) < 500 AND coalesce(char_length(campaign),0) < 200);
CREATE POLICY "Admins can read outbound clicks" ON public.outbound_clicks FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE TABLE public.maker_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  company text NOT NULL, website text, location text, region text, category text,
  what_you_make text, main_products text, price_range text, shop_url text,
  made_where text, bavaria_connection text, handmade text, independent text,
  opportunities text[] NOT NULL DEFAULT '{}',
  contact_name text NOT NULL, email text NOT NULL, phone text,
  language text NOT NULL DEFAULT 'en'
);
GRANT INSERT ON public.maker_applications TO anon, authenticated;
GRANT SELECT ON public.maker_applications TO authenticated;
GRANT ALL ON public.maker_applications TO service_role;
ALTER TABLE public.maker_applications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can apply" ON public.maker_applications FOR INSERT TO anon, authenticated WITH CHECK (char_length(company) BETWEEN 1 AND 200 AND char_length(email) BETWEEN 3 AND 255 AND char_length(contact_name) BETWEEN 1 AND 200);
CREATE POLICY "Admins can read applications" ON public.maker_applications FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE TABLE public.business_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  contact_name text NOT NULL, company text, email text NOT NULL, phone text, website text,
  interest text, quantity text, budget text, desired_date date, message text,
  language text NOT NULL DEFAULT 'en'
);
GRANT INSERT ON public.business_enquiries TO anon, authenticated;
GRANT SELECT ON public.business_enquiries TO authenticated;
GRANT ALL ON public.business_enquiries TO service_role;
ALTER TABLE public.business_enquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can send a business enquiry" ON public.business_enquiries FOR INSERT TO anon, authenticated WITH CHECK (char_length(email) BETWEEN 3 AND 255 AND char_length(contact_name) BETWEEN 1 AND 200 AND coalesce(char_length(message),0) < 5000);
CREATE POLICY "Admins can read business enquiries" ON public.business_enquiries FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));