import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export interface Product {
  id: string;
  slug: string;
  name_en: string;
  name_de: string;
  description_en: string | null;
  description_de: string | null;
  price: number;
  currency: string;
  image_url: string | null;
  category_id: string | null;
  brand_id: string | null;
  region: string | null;
  affiliate_url: string | null;
  is_featured: boolean;
  is_active: boolean;
  short_description_en?: string | null;
  short_description_de?: string | null;
  why_we_like_en?: string | null;
  why_we_like_de?: string | null;
  tags?: string[];
  badges?: string[];
  gift_eligible?: boolean;
  destination_id?: string | null;
  town?: string | null;
  is_editors_pick?: boolean;
  commercial_disclosure?: string;
  link_status?: string;
  created_at: string;
  updated_at: string;
}

export interface ProductWithRelations extends Product {
  brands_public: {
    id: string;
    slug: string;
    name: string;
    logo_url: string | null;
    website?: string | null;
    shop_url?: string | null;
    region?: string | null;
    region_key?: string | null;
    description_en?: string | null;
    description_de?: string | null;
  } | null;
  categories: {
    id: string;
    slug: string;
    name_en: string;
    name_de: string;
  } | null;
}

interface UseProductsOptions {
  categorySlug?: string;
  brandSlug?: string;
  search?: string;
  featured?: boolean;
  limit?: number;
}

export function useProducts(options?: UseProductsOptions) {
  return useQuery({
    queryKey: ['products', options],
    queryFn: async () => {
      let query = supabase
        .from('products')
        .select(`
          *,
          brands_public (
            id,
            slug,
            name,
            logo_url,
            website,
            shop_url,
            region,
            region_key,
            description_en,
            description_de
          ),
          categories (
            id,
            slug,
            name_en,
            name_de
          )
        `)
        .eq('is_active', true)
        .order('created_at', { ascending: false });

      if (options?.featured) {
        query = query.eq('is_featured', true);
      }

      if (options?.limit) {
        query = query.limit(options.limit);
      }

      const { data, error } = await query;
      if (error) throw error;
      
      let products = data as ProductWithRelations[];

      // Filter by category slug if provided
      if (options?.categorySlug) {
        products = products.filter(p => p.categories?.slug === options.categorySlug);
      }

      // Filter by brand slug if provided
      if (options?.brandSlug) {
        products = products.filter(p => p.brands_public?.slug === options.brandSlug);
      }

      // Filter by search if provided
      if (options?.search) {
        const searchLower = options.search.toLowerCase();
        products = products.filter(p => 
          p.name_en.toLowerCase().includes(searchLower) ||
          p.name_de.toLowerCase().includes(searchLower) ||
          p.description_en?.toLowerCase().includes(searchLower) ||
          p.description_de?.toLowerCase().includes(searchLower)
        );
      }

      // Sort featured products first, then by created_at
      products.sort((a, b) => {
        if (a.is_featured && !b.is_featured) return -1;
        if (!a.is_featured && b.is_featured) return 1;
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      });

      return products;
    },
  });
}

export function useProduct(slug: string) {
  return useQuery({
    queryKey: ['product', slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('products')
        .select(`
          *,
          brands_public (
            id,
            slug,
            name,
            logo_url,
            website,
            shop_url,
            region,
            region_key,
            description_en,
            description_de
          ),
          categories (
            id,
            slug,
            name_en,
            name_de
          )
        `)
        .eq('slug', slug)
        .eq('is_active', true)
        .maybeSingle();

      if (error) throw error;
      return data as ProductWithRelations | null;
    },
    enabled: !!slug,
  });
}

export function useFeaturedProducts(limit = 8) {
  return useProducts({ featured: true, limit });
}

export function useBrandProducts(brandSlug: string) {
  return useProducts({ brandSlug });
}

export function useCreateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (product: Omit<Product, 'id' | 'created_at' | 'updated_at'>) => {
      const { data, error } = await supabase
        .from('products')
        .insert(product)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
}

export function useUpdateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...updates }: Partial<Product> & { id: string }) => {
      const { data, error } = await supabase
        .from('products')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['product', variables.id] });
    },
  });
}

export function useDeleteProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
}
