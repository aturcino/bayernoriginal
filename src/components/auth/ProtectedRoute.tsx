import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useAdmin } from '@/hooks/useAdmin';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAdmin?: boolean;
  requireBrandManager?: boolean;
}

export function ProtectedRoute({ 
  children, 
  requireAdmin = false,
  requireBrandManager = false,
}: ProtectedRouteProps) {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const { isAdmin, isBrandManager, isLoading: rolesLoading } = useAdmin();
  const location = useLocation();

  // Show loading state while checking auth
  if (authLoading || rolesLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Check admin requirement
  if (requireAdmin && !isAdmin) {
    return <Navigate to="/" replace />;
  }

  // Check brand manager requirement (admin also passes)
  if (requireBrandManager && !isAdmin && !isBrandManager) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}
