import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { useEffect } from "react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { initAnalytics, trackPageview } from "@/lib/analytics";
import { ScrollToTop } from "@/components/ScrollToTop";
import Index from "./pages/Index";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import Imprint from "./pages/Imprint";
import NotFound from "./pages/NotFound";
import Login from "./pages/auth/Login";
import { useParams } from "react-router-dom";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";

// Lazy load admin pages
import { lazy, Suspense } from "react";
const AdminDashboard = lazy(() => import("./pages/admin/Dashboard"));
const AdminBrands = lazy(() => import("./pages/admin/BrandsManager"));
const AdminProducts = lazy(() => import("./pages/admin/ProductsManager"));
const AdminAnalytics = lazy(() => import("./pages/admin/Analytics"));
const AdminCommercial = lazy(() => import("./pages/admin/Commercial"));
const AdminGiftEnquiries = lazy(() => import("./pages/admin/GiftEnquiries"));
const AdminBusinessEnquiries = lazy(() => import("./pages/admin/BusinessEnquiries"));
const AdminMakerPipeline = lazy(() => import("./pages/admin/MakerPipeline"));

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1 } },
});

const AdminLoader = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
  </div>
);

const AnalyticsTracker = () => {
  const location = useLocation();
  useEffect(() => {
    trackPageview(location.pathname + location.search);
  }, [location.pathname, location.search]);
  return null;
};

const MakersRedirect = () => {
  const { search } = useLocation();
  return <Navigate to={`/${search}`} replace />;
};

const GoRedirect = () => {
  const { maker, id } = useParams();
  const slug = maker || id;
  const name = slug ? slug.replace(/-/g, " ") : "";
  return <Navigate to={name ? `/?q=${encodeURIComponent(name)}` : "/"} replace />;
};

if (typeof window !== 'undefined') initAnalytics();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <AnalyticsTracker />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/makers" element={<MakersRedirect />} />
            <Route path="/brands" element={<Navigate to="/" replace />} />
            <Route path="/brands/:id" element={<GoRedirect />} />
            <Route path="/go/:maker/:product?" element={<GoRedirect />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/imprint" element={<Imprint />} />
            {/* Removed sections redirect so old links keep working */}
            {['/products', '/products/:slug', '/collections/:slug', '/regions', '/search', '/gifts', '/destinations', '/destinations/*'].map((p) => (
              <Route key={p} path={p} element={<Navigate to="/" replace />} />
            ))}
            {['/about', '/for-brands', '/partner', '/become-a-maker', '/for-business', '/for-business/contact', '/apply', '/firmenpraesente', '/business-gifts', '/faq', '/contact', '/blog', '/blog/:slug', '/guides/:slug'].map((p) => (
              <Route key={p} path={p} element={<Navigate to="/" replace />} />
            ))}
            <Route path="/login" element={<Login />} />
            
            {/* Admin Routes */}
            <Route path="/admin" element={
              <ProtectedRoute requireAdmin>
                <Suspense fallback={<AdminLoader />}>
                  <AdminDashboard />
                </Suspense>
              </ProtectedRoute>
            } />
            <Route path="/admin/brands" element={
              <ProtectedRoute requireAdmin>
                <Suspense fallback={<AdminLoader />}>
                  <AdminBrands />
                </Suspense>
              </ProtectedRoute>
            } />
            <Route path="/admin/products" element={
              <ProtectedRoute requireAdmin>
                <Suspense fallback={<AdminLoader />}>
                  <AdminProducts />
                </Suspense>
              </ProtectedRoute>
            } />
            <Route path="/admin/analytics" element={
              <ProtectedRoute requireAdmin>
                <Suspense fallback={<AdminLoader />}>
                  <AdminAnalytics />
                </Suspense>
              </ProtectedRoute>
            } />
            
            <Route path="/admin/commercial" element={
              <ProtectedRoute requireAdmin>
                <Suspense fallback={<AdminLoader />}>
                  <AdminCommercial />
                </Suspense>
              </ProtectedRoute>
            } />

            <Route path="/admin/makers" element={
              <ProtectedRoute requireAdmin>
                <Suspense fallback={<AdminLoader />}>
                  <AdminMakerPipeline />
                </Suspense>
              </ProtectedRoute>
            } />

            <Route path="/admin/gifts" element={
              <ProtectedRoute requireAdmin>
                <Suspense fallback={<AdminLoader />}>
                  <AdminGiftEnquiries />
                </Suspense>
              </ProtectedRoute>
            } />

            <Route path="/admin/enquiries" element={
              <ProtectedRoute requireAdmin>
                <Suspense fallback={<AdminLoader />}>
                  <AdminBusinessEnquiries />
                </Suspense>
              </ProtectedRoute>
            } />

            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
