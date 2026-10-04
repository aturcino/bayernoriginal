ALTER TABLE public.products
  ADD COLUMN IF NOT EXISTS short_description_en text, ADD COLUMN IF NOT EXISTS short_description_de text,
  ADD COLUMN IF NOT EXISTS why_we_like_en text, ADD COLUMN IF NOT EXISTS why_we_like_de text,
  ADD COLUMN IF NOT EXISTS tags text[] NOT NULL DEFAULT '{}', ADD COLUMN IF NOT EXISTS subcategory text,
  ADD COLUMN IF NOT EXISTS destination_id uuid REFERENCES public.destinations(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS town text, ADD COLUMN IF NOT EXISTS is_editors_pick boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS commercial_disclosure text NOT NULL DEFAULT 'none',
  ADD COLUMN IF NOT EXISTS link_status text NOT NULL DEFAULT 'unchecked';
ALTER TABLE public.brands
  ADD COLUMN IF NOT EXISTS town text,
  ADD COLUMN IF NOT EXISTS destination_id uuid REFERENCES public.destinations(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS is_editors_pick boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS availability text[] NOT NULL DEFAULT '{}';

CREATE OR REPLACE VIEW public.brands_public AS
SELECT id, slug, name, description_en, description_de, story_en, story_de, website, region, region_key, logo_url, cover_image_url, is_featured, is_active, subscription_tier, created_at, updated_at, shop_url, partner_plan, badges, town, destination_id, is_editors_pick, availability
FROM public.brands WHERE is_active = true;

CREATE TABLE public.article_brands (article_id uuid NOT NULL REFERENCES public.journal_articles(id) ON DELETE CASCADE, brand_id uuid NOT NULL REFERENCES public.brands(id) ON DELETE CASCADE, PRIMARY KEY (article_id, brand_id));
CREATE TABLE public.article_products (article_id uuid NOT NULL REFERENCES public.journal_articles(id) ON DELETE CASCADE, product_id uuid NOT NULL REFERENCES public.products(id) ON DELETE CASCADE, PRIMARY KEY (article_id, product_id));
CREATE TABLE public.article_destinations (article_id uuid NOT NULL REFERENCES public.journal_articles(id) ON DELETE CASCADE, destination_id uuid NOT NULL REFERENCES public.destinations(id) ON DELETE CASCADE, PRIMARY KEY (article_id, destination_id));
CREATE TABLE public.collections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), slug text NOT NULL UNIQUE,
  name_en text NOT NULL, name_de text NOT NULL, description_en text, description_de text,
  intro_en text, intro_de text, seo_title_en text, seo_title_de text, seo_description_en text, seo_description_de text,
  hero_image_url text, rule jsonb NOT NULL DEFAULT '{}', is_featured boolean NOT NULL DEFAULT false,
  is_active boolean NOT NULL DEFAULT true, sort_order integer NOT NULL DEFAULT 0, created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE public.collection_products (collection_id uuid NOT NULL REFERENCES public.collections(id) ON DELETE CASCADE, product_id uuid NOT NULL REFERENCES public.products(id) ON DELETE CASCADE, sort_order integer NOT NULL DEFAULT 0, PRIMARY KEY (collection_id, product_id));

GRANT SELECT ON public.article_brands, public.article_products, public.article_destinations, public.collections, public.collection_products TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.article_brands, public.article_products, public.article_destinations, public.collections, public.collection_products TO authenticated;
GRANT ALL ON public.article_brands, public.article_products, public.article_destinations, public.collections, public.collection_products TO service_role;
ALTER TABLE public.article_brands ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.article_products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.article_destinations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.collection_products ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read" ON public.article_brands FOR SELECT USING (true);
CREATE POLICY "Admins manage" ON public.article_brands FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Public read" ON public.article_products FOR SELECT USING (true);
CREATE POLICY "Admins manage" ON public.article_products FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Public read" ON public.article_destinations FOR SELECT USING (true);
CREATE POLICY "Admins manage" ON public.article_destinations FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Public read active" ON public.collections FOR SELECT USING (is_active = true OR public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins manage" ON public.collections FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Public read" ON public.collection_products FOR SELECT USING (true);
CREATE POLICY "Admins manage" ON public.collection_products FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));

CREATE TABLE public.content_views (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), created_at timestamptz NOT NULL DEFAULT now(),
  content_type text NOT NULL, content_id text NOT NULL, source_page text);
GRANT INSERT ON public.content_views TO anon, authenticated;
GRANT SELECT ON public.content_views TO authenticated;
GRANT ALL ON public.content_views TO service_role;
ALTER TABLE public.content_views ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can record views" ON public.content_views FOR INSERT TO anon, authenticated WITH CHECK (content_type IN ('product','maker','collection') AND char_length(content_id) < 100 AND coalesce(char_length(source_page),0) < 300);
CREATE POLICY "Admins read views" ON public.content_views FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin'));