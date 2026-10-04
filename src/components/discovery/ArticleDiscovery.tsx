import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useLanguage } from '@/contexts/LanguageContext';
import { useProducts } from '@/hooks/useProducts';
import { useBrands } from '@/hooks/useBrands';
import { useDestinations } from '@/hooks/useDestinations';
import { RelatedMakers, ShopTheStory, ExploreTheRegion } from './index';

/** End-of-article modules built only from explicit article ↔ maker/product/destination links. */
export function ArticleDiscovery({ articleId, path }: { articleId: string; path: string }) {
  const { language } = useLanguage();
  const { data: links } = useQuery({
    queryKey: ['article-links', articleId],
    queryFn: async () => {
      const [b, p, d] = await Promise.all([
        supabase.from('article_brands').select('brand_id').eq('article_id', articleId),
        supabase.from('article_products').select('product_id').eq('article_id', articleId),
        supabase.from('article_destinations').select('destination_id').eq('article_id', articleId),
      ]);
      return {
        brands: new Set((b.data || []).map((r) => r.brand_id)),
        products: new Set((p.data || []).map((r) => r.product_id)),
        destinations: new Set((d.data || []).map((r) => r.destination_id)),
      };
    },
  });
  const hasAny = !!links && (links.brands.size + links.products.size + links.destinations.size) > 0;
  const { data: brands } = useBrands();
  const { data: products } = useProducts();
  const { data: destinations } = useDestinations();
  if (!hasAny || !links) return null;

  return (
    <>
      <RelatedMakers
        title={language === 'de' ? 'Die Macher entdecken' : 'Discover the Makers'}
        makers={(brands || []).filter((b) => links.brands.has(b.id))}
        source={path}
        sourceType="journal"
        event="journal_maker_click"
      />
      <ShopTheStory products={(products || []).filter((p) => links.products.has(p.id))} source={path} />
      <ExploreTheRegion destinations={(destinations || []).filter((d) => links.destinations.has(d.id))} />
    </>
  );
}
