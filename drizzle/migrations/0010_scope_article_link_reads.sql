DROP POLICY "Public read" ON public.article_brands;
CREATE POLICY "Public read published" ON public.article_brands FOR SELECT USING (EXISTS (SELECT 1 FROM public.journal_articles a WHERE a.id = article_brands.article_id AND a.is_published = true));
DROP POLICY "Public read" ON public.article_products;
CREATE POLICY "Public read published" ON public.article_products FOR SELECT USING (EXISTS (SELECT 1 FROM public.journal_articles a WHERE a.id = article_products.article_id AND a.is_published = true));