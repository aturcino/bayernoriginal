ALTER TABLE public.brands
  ADD COLUMN IF NOT EXISTS origin_label text,
  ADD COLUMN IF NOT EXISTS origin_note text,
  ADD COLUMN IF NOT EXISTS why_selected_en text,
  ADD COLUMN IF NOT EXISTS why_selected_de text,
  ADD COLUMN IF NOT EXISTS editorial_selected boolean NOT NULL DEFAULT false;
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS origin_label text;

CREATE OR REPLACE FUNCTION public.validate_origin_label()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  IF NEW.origin_label IS NOT NULL AND NEW.origin_label NOT IN ('made_in_bavaria','designed_in_bavaria','bavarian_origin') THEN
    RAISE EXCEPTION 'Invalid origin_label: %', NEW.origin_label;
  END IF;
  RETURN NEW;
END; $$;
CREATE TRIGGER validate_brands_origin BEFORE INSERT OR UPDATE ON public.brands FOR EACH ROW EXECUTE FUNCTION public.validate_origin_label();
CREATE TRIGGER validate_products_origin BEFORE INSERT OR UPDATE ON public.products FOR EACH ROW EXECUTE FUNCTION public.validate_origin_label();

CREATE OR REPLACE VIEW public.brands_public AS
SELECT id, slug, name, description_en, description_de, story_en, story_de, website, region, region_key, logo_url, cover_image_url,
  is_featured, is_active, subscription_tier, created_at, updated_at, shop_url, partner_plan, badges, town, destination_id,
  is_editors_pick, availability,
  CASE WHEN origin_note IS NOT NULL AND origin_note <> '' THEN origin_label END AS origin_label,
  CASE WHEN editorial_selected THEN why_selected_en END AS why_selected_en,
  CASE WHEN editorial_selected THEN why_selected_de END AS why_selected_de,
  editorial_selected
FROM public.brands WHERE is_active = true;

CREATE TABLE public.maker_candidates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  source text NOT NULL DEFAULT 'manual',
  status text NOT NULL DEFAULT 'candidate',
  brand_id uuid REFERENCES public.brands(id) ON DELETE SET NULL,
  application_id uuid REFERENCES public.maker_applications(id) ON DELETE SET NULL,
  name text NOT NULL,
  website text, shop_url text, location text, municipality text, region_key text, regierungsbezirk text,
  area_type text, category text, subcategory text, founder_info text, short_description text, products text,
  production_location text, origin_label text, bavarian_connection text, quality_notes text, craftsmanship_notes text,
  sustainability_notes text, story_potential text, source_urls text[] NOT NULL DEFAULT '{}', verification_notes text,
  why_selected text, contact_email text, recommender_reason text,
  score_connection smallint, score_quality smallint, score_local smallint, score_authenticity smallint,
  score_identity smallint, score_distinctiveness smallint, score_commercial smallint, score_sustainability smallint,
  exclusions text[] NOT NULL DEFAULT '{}', override_reason text,
  qc_checks text[] NOT NULL DEFAULT '{}',
  opportunity_flags text[] NOT NULL DEFAULT '{}'
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.maker_candidates TO authenticated;
GRANT INSERT ON public.maker_candidates TO anon;
GRANT ALL ON public.maker_candidates TO service_role;
ALTER TABLE public.maker_candidates ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins manage candidates" ON public.maker_candidates FOR ALL TO authenticated
  USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Public can recommend makers" ON public.maker_candidates FOR INSERT TO anon, authenticated
  WITH CHECK (source = 'recommendation' AND status = 'candidate' AND brand_id IS NULL AND application_id IS NULL
    AND char_length(name) BETWEEN 1 AND 200 AND coalesce(char_length(recommender_reason),0) <= 2000
    AND score_connection IS NULL AND score_quality IS NULL AND cardinality(qc_checks) = 0 AND why_selected IS NULL);

CREATE OR REPLACE FUNCTION public.validate_maker_candidate()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  IF NEW.status NOT IN ('candidate','researching','needs_verification','reviewed','selected','contacted','interested','onboarded','rejected','watchlist') THEN
    RAISE EXCEPTION 'Invalid status'; END IF;
  IF NEW.source NOT IN ('manual','application','recommendation','existing') THEN RAISE EXCEPTION 'Invalid source'; END IF;
  IF NEW.origin_label IS NOT NULL AND NEW.origin_label NOT IN ('made_in_bavaria','designed_in_bavaria','bavarian_origin') THEN
    RAISE EXCEPTION 'Invalid origin_label'; END IF;
  NEW.updated_at = now();
  RETURN NEW;
END; $$;
CREATE TRIGGER validate_maker_candidates BEFORE INSERT OR UPDATE ON public.maker_candidates FOR EACH ROW EXECUTE FUNCTION public.validate_maker_candidate();

ALTER TABLE public.maker_applications
  ADD COLUMN IF NOT EXISTS product_categories text[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS why_fit text;

CREATE OR REPLACE FUNCTION public.application_to_candidate()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.maker_candidates (source, application_id, name, website, shop_url, location, region_key, category,
    short_description, products, production_location, bavarian_connection, story_potential, contact_email)
  VALUES ('application', NEW.id, NEW.company, NEW.website, NEW.shop_url, NEW.location, NEW.region,
    coalesce(NEW.product_categories[1], NEW.category), NEW.what_you_make, NEW.main_products, NEW.made_where,
    NEW.bavaria_connection, NEW.why_fit, NEW.email);
  RETURN NEW;
END; $$;
REVOKE EXECUTE ON FUNCTION public.application_to_candidate() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER maker_application_candidate AFTER INSERT ON public.maker_applications FOR EACH ROW EXECUTE FUNCTION public.application_to_candidate();