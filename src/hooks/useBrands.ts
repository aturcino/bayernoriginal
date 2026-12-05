import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export interface Brand {
  id: string;
  slug: string;
  name: string;
  description_en: string | null;
  description_de: string | null;
  story_en: string | null;
  story_de: string | null;
  logo_url: string | null;
  cover_image_url: string | null;
  region: string | null;
  region_key?: string | null;
  website: string | null;
  instagram_url?: string | null;
  subscription_tier: 'free' | 'premium' | 'enterprise';
  subscription_expires_at: string | null;
  is_active: boolean;
  is_featured: boolean;
  featured_rank?: number | null;
  created_at: string;
  updated_at: string;
}

export interface BrandWithCategories extends Brand {
  brand_categories: {
    category_id: string;
    categories: {
      id: string;
      slug: string;
      name_en: string;
      name_de: string;
    };
  }[];
}

export function useBrands(options?: { includeInactive?: boolean; useAdminAccess?: boolean }) {
  return useQuery({
    queryKey: ['brands', options],
    queryFn: async () => {
      // For admin access (includeInactive), use the brands table directly
      // For public access, use brands_public view (excludes subscription data)
      if (options?.includeInactive || options?.useAdminAccess) {
        let query = supabase
          .from('brands')
          .select(`
            *,
            brand_categories (
              category_id,
              categories (
                id,
                slug,
                name_en,
                name_de
              )
            )
          `)
          .order('name', { ascending: true });

        if (!options?.includeInactive) {
          query = query.eq('is_active', true);
        }

        const { data, error } = await query;
        if (error) throw error;
        return data as BrandWithCategories[];
      } else {
        // Public access via secure view (cast to any since view isn't in generated types)
        const { data, error } = await (supabase as any)
          .from('brands_public')
          .select(`
            *,
            brand_categories (
              category_id,
              categories (
                id,
                slug,
                name_en,
                name_de
              )
            )
          `)
          .not('town', 'is', null)
          .eq('is_active', true)
          .order('name', { ascending: true });

        if (error) throw error;
        return data as BrandWithCategories[];
      }
    },
  });
}

export function useBrand(slug: string, useAdminAccess?: boolean) {
  return useQuery({
    queryKey: ['brand', slug, useAdminAccess],
    queryFn: async () => {
      // For admin access, use brands table directly
      // For public access, use brands_public view (excludes subscription data)
      if (useAdminAccess) {
        const { data, error } = await supabase
          .from('brands')
          .select(`
            *,
            brand_categories (
              category_id,
              categories (
                id,
                slug,
                name_en,
                name_de
              )
            )
          `)
          .eq('slug', slug)
          .maybeSingle();

        if (error) throw error;
        return data as BrandWithCategories | null;
      } else {
        // Use brands_public view (cast to any since view isn't in generated types)
        const { data, error } = await (supabase as any)
          .from('brands_public')
          .select(`
            *,
            brand_categories (
              category_id,
              categories (
                id,
                slug,
                name_en,
                name_de
              )
            )
          `)
          .not('town', 'is', null)
          .eq('slug', slug)
          .maybeSingle();

        if (error) throw error;
        return data as BrandWithCategories | null;
      }
    },
    enabled: !!slug,
  });
}

export function useFeaturedBrands() {
  return useQuery({
    queryKey: ['featured-brands'],
    queryFn: async () => {
      // Use public view for featured brands - filter by is_featured only
      // (subscription_tier is not exposed in public view for security)
      // Cast to any since view isn't in generated types
      const { data, error } = await (supabase as any)
        .from('brands_public')
        .select(`
          *,
          brand_categories (
            category_id,
            categories (
              id,
              slug,
              name_en,
              name_de
            )
          )
        `)
          .not('town', 'is', null)
        .eq('is_active', true)
        .eq('is_featured', true)
        .order('name', { ascending: true })
        .limit(7);

      if (error) throw error;
      return data as BrandWithCategories[];
    },
  });
}

export function useCreateBrand() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (brand: Omit<Brand, 'id' | 'created_at' | 'updated_at'>) => {
      const { data, error } = await supabase
        .from('brands')
        .insert(brand)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['brands'] });
    },
  });
}

export function useUpdateBrand() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...updates }: Partial<Brand> & { id: string }) => {
      const { data, error } = await supabase
        .from('brands')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['brands'] });
      queryClient.invalidateQueries({ queryKey: ['brand', variables.id] });
    },
  });
}

export function useDeleteBrand() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('brands')
        .delete()
        .eq('id', id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['brands'] });
    },
  });
}
