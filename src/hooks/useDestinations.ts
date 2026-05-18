import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export interface DestinationCategory {
  id: string;
  slug: string;
  name_en: string;
  name_de: string;
  description_en: string | null;
  description_de: string | null;
  icon: string | null;
  image_url: string | null;
  sort_order: number;
}

export interface Destination {
  id: string;
  category_id: string | null;
  slug: string;
  name_en: string;
  name_de: string;
  teaser_en: string | null;
  teaser_de: string | null;
  content_en: string | null;
  content_de: string | null;
  region: string | null;
  region_key: string | null;
  image_url: string | null;
  latitude: number | null;
  longitude: number | null;
  population: number | null;
  highlights_en: string[] | null;
  highlights_de: string[] | null;
  is_featured: boolean;
  is_published: boolean;
  sort_order: number;
}

export function useDestinationCategories() {
  return useQuery({
    queryKey: ['destination-categories'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('destination_categories')
        .select('*')
        .order('sort_order', { ascending: true });
      if (error) throw error;
      return data as DestinationCategory[];
    },
  });
}

export function useDestinations(categorySlug?: string) {
  return useQuery({
    queryKey: ['destinations', categorySlug],
    queryFn: async () => {
      let query = supabase
        .from('destinations')
        .select('*, destination_categories(slug, name_en, name_de)')
        .eq('is_published', true)
        .order('is_featured', { ascending: false })
        .order('name_en', { ascending: true });

      if (categorySlug) {
        // First get the category ID
        const { data: cat } = await supabase
          .from('destination_categories')
          .select('id')
          .eq('slug', categorySlug)
          .maybeSingle();
        if (cat) {
          query = query.eq('category_id', cat.id);
        }
      }

      const { data, error } = await query;
      if (error) throw error;
      return data as (Destination & { destination_categories: { slug: string; name_en: string; name_de: string } | null })[];
    },
  });
}

export function useDestination(slug: string) {
  return useQuery({
    queryKey: ['destination', slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('destinations')
        .select('*, destination_categories(slug, name_en, name_de)')
        .eq('slug', slug)
        .eq('is_published', true)
        .maybeSingle();
      if (error) throw error;
      return data as (Destination & { destination_categories: { slug: string; name_en: string; name_de: string } | null }) | null;
    },
    enabled: !!slug,
  });
}
