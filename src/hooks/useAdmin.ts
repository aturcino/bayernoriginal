import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';

export type AppRole = 'admin' | 'brand_manager' | 'viewer';

interface UserRole {
  id: string;
  user_id: string;
  role: AppRole;
  brand_id: string | null;
  created_at: string;
}

export function useAdmin() {
  const { user, isAuthenticated } = useAuth();

  const { data: roles, isLoading } = useQuery({
    queryKey: ['user-roles', user?.id],
    queryFn: async () => {
      if (!user?.id) return [];
      
      const { data, error } = await supabase
        .from('user_roles')
        .select('*')
        .eq('user_id', user.id);

      if (error) throw error;
      return data as UserRole[];
    },
    enabled: isAuthenticated && !!user?.id,
  });

  const isAdmin = roles?.some(role => role.role === 'admin') ?? false;
  const isBrandManager = roles?.some(role => role.role === 'brand_manager') ?? false;
  
  const getManagedBrandId = () => {
    const brandManagerRole = roles?.find(role => role.role === 'brand_manager');
    return brandManagerRole?.brand_id ?? null;
  };

  return {
    roles,
    isLoading,
    isAdmin,
    isBrandManager,
    isAdminOrBrandManager: isAdmin || isBrandManager,
    getManagedBrandId,
  };
}
