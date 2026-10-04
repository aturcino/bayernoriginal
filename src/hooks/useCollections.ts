import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import type { ProductWithRelations } from '@/hooks/useProducts';

export const MIN_COLLECTION_PRODUCTS = 4;

export interface CollectionRule { min_price?: number; max_price?: number; category?: string; tag?: string }
export interface Collection {
  id: string; slug: string; name_en: string; name_de: string;
  description_en: string | null; description_de: string | null; intro_en: string | null; intro_de: string | null;
  seo_title_en: string | null; seo_title_de: string | null; seo_description_en: string | null; seo_description_de: string | null;
  hero_image_url: string | null; rule: CollectionRule; is_featured: boolean; sort_order: number;
  collection_products: { product_id: string; sort_order: number }[];
}

export function useCollections() {
  return useQuery({
    queryKey: ['collections'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('collections')
        .select('*, collection_products(product_id, sort_order)')
        .eq('is_active', true)
        .order('sort_order');
      if (error) throw error;
      return (data || []) as unknown as Collection[];
    },
  });
}

/** Products in a collection: manual picks plus products matching its rule (all rule keys must match). */
export function collectionProducts(collection: Collection, products: ProductWithRelations[]) {
  const manual = new Set(collection.collection_products.map((cp) => cp.product_id));
  const r = collection.rule || {};
  const hasRule = Object.keys(r).length > 0;
  return products.filter((p) => {
    if (manual.has(p.id)) return true;
    if (!hasRule) return false;
    const tags = [...((p as { tags?: string[] }).tags || []), ...((p as { badges?: string[] }).badges || [])];
    if (r.min_price != null && !(p.price >= r.min_price)) return false;
    if (r.max_price != null && !(p.price > 0 && p.price < r.max_price)) return false;
    if (r.category && p.categories?.slug !== r.category) return false;
    if (r.tag && !tags.includes(r.tag)) return false;
    return true;
  });
}
