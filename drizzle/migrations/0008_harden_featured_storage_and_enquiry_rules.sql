-- 1. Only admins (or server-side jobs) may change editorial/promotional fields on brands and products
CREATE OR REPLACE FUNCTION public.protect_brand_editorial_fields()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  IF auth.uid() IS NULL OR public.has_role(auth.uid(), 'admin') THEN
    RETURN NEW;
  END IF;
  IF TG_OP = 'INSERT' THEN
    NEW.is_featured := false; NEW.is_editors_pick := false; NEW.editorial_selected := false;
  ELSE
    NEW.is_featured := OLD.is_featured;
    NEW.is_editors_pick := OLD.is_editors_pick;
    NEW.editorial_selected := OLD.editorial_selected;
    NEW.editorial_status := OLD.editorial_status;
    NEW.partner_plan := OLD.partner_plan;
    NEW.subscription_tier := OLD.subscription_tier;
    NEW.subscription_expires_at := OLD.subscription_expires_at;
    NEW.badges := OLD.badges;
    NEW.is_active := OLD.is_active;
  END IF;
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS protect_brand_editorial_fields ON public.brands;
CREATE TRIGGER protect_brand_editorial_fields BEFORE INSERT OR UPDATE ON public.brands
FOR EACH ROW EXECUTE FUNCTION public.protect_brand_editorial_fields();

CREATE OR REPLACE FUNCTION public.protect_product_editorial_fields()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  IF auth.uid() IS NULL OR public.has_role(auth.uid(), 'admin') THEN
    RETURN NEW;
  END IF;
  IF TG_OP = 'INSERT' THEN
    NEW.is_featured := false; NEW.is_editors_pick := false; NEW.badges := '{}';
  ELSE
    NEW.is_featured := OLD.is_featured;
    NEW.is_editors_pick := OLD.is_editors_pick;
    NEW.badges := OLD.badges;
  END IF;
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS protect_product_editorial_fields ON public.products;
CREATE TRIGGER protect_product_editorial_fields BEFORE INSERT OR UPDATE ON public.products
FOR EACH ROW EXECUTE FUNCTION public.protect_product_editorial_fields();

-- 2. Junction tables: expose only links belonging to public parents
DROP POLICY IF EXISTS "Public read" ON public.article_destinations;
CREATE POLICY "Public read published" ON public.article_destinations FOR SELECT
USING (EXISTS (SELECT 1 FROM public.journal_articles a WHERE a.id = article_id AND a.is_published = true));

DROP POLICY IF EXISTS "Public read" ON public.collection_products;
CREATE POLICY "Public read active" ON public.collection_products FOR SELECT
USING (EXISTS (SELECT 1 FROM public.collections c WHERE c.id = collection_id AND c.is_active = true));

-- 3. Gift enquiry submissions: validate content instead of accepting anything
DROP POLICY IF EXISTS "Anyone can submit an enquiry" ON public.business_gift_enquiries;
CREATE POLICY "Anyone can submit a valid enquiry" ON public.business_gift_enquiries FOR INSERT
TO anon, authenticated
WITH CHECK (
  status = 'new'
  AND internal_notes IS NULL
  AND confirmed_price IS NULL
  AND char_length(btrim(contact_name)) BETWEEN 1 AND 200
  AND char_length(email) BETWEEN 3 AND 320
  AND email LIKE '%_@_%'
  AND (company IS NULL OR char_length(company) <= 200)
  AND (message IS NULL OR char_length(message) <= 3000)
  AND language IN ('en','de')
);

-- 4. Storage: only admins may add, replace or delete files in the public buckets
DROP POLICY IF EXISTS "Authenticated users can upload brand assets" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can update brand assets" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete brand assets" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can upload product images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can update product images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete product images" ON storage.objects;

CREATE POLICY "Admins can upload site images" ON storage.objects FOR INSERT TO authenticated
WITH CHECK (bucket_id IN ('brand-assets','product-images') AND public.has_role((select auth.uid()), 'admin'));
CREATE POLICY "Admins can update site images" ON storage.objects FOR UPDATE TO authenticated
USING (bucket_id IN ('brand-assets','product-images') AND public.has_role((select auth.uid()), 'admin'))
WITH CHECK (bucket_id IN ('brand-assets','product-images') AND public.has_role((select auth.uid()), 'admin'));
CREATE POLICY "Admins can delete site images" ON storage.objects FOR DELETE TO authenticated
USING (bucket_id IN ('brand-assets','product-images') AND public.has_role((select auth.uid()), 'admin'));