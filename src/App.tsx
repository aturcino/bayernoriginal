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
import Products from "./pages/Products";
import Brands from "./pages/Brands";
import BrandDetail from "./pages/BrandDetail";
import About from "./pages/About";
import ForBusiness from "./pages/ForBusiness";
import Apply from "./pages/Apply";
import BusinessContact from "./pages/BusinessContact";
import Gifts from "./pages/Gifts";
import Go from "./pages/Go";
import ProductDetail from "./pages/ProductDetail";
import CollectionPage from "./pages/CollectionPage";
import FAQ from "./pages/FAQ";
import BusinessGifts from "./pages/BusinessGifts";
import Contact from "./pages/Contact";
import ComingSoon from "./pages/ComingSoon";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import Journal from "./pages/Journal";
import JournalArticle from "./pages/JournalArticle";
import Imprint from "./pages/Imprint";
import Destinations from "./pages/Destinations";
import DestinationDetail from "./pages/DestinationDetail";
import DestinationCategory from "./pages/DestinationCategory";
import Regions from "./pages/Regions";
import SearchPage from "./pages/Search";
import SeasonalGuide from "./pages/SeasonalGuide";
import NotFound from "./pages/NotFound";
import Login from "./pages/auth/Login";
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
            <Route path="/products" element={<Products />} />
            <Route path="/products/:slug" element={<ProductDetail />} />
            <Route path="/collections/:slug" element={<CollectionPage />} />
            {/* /brands list is deprecated — /makers is canonical. Client-side redirect (Lovable hosting can't issue real 301s). */}
            <Route path="/brands" element={<Navigate to="/makers" replace />} />
            <Route path="/makers" element={<Brands />} />
            <Route path="/regions" element={<Regions />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/brands/:id" element={<BrandDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/for-brands" element={<Navigate to="/for-business" replace />} />
            <Route path="/partner" element={<Navigate to="/for-business" replace />} />
            <Route path="/become-a-maker" element={<Navigate to="/apply" replace />} />
            <Route path="/for-business" element={<ForBusiness />} />
            <Route path="/for-business/contact" element={<BusinessContact />} />
            <Route path="/apply" element={<Apply />} />
            <Route path="/gifts" element={<Gifts />} />
            <Route path="/go/:maker/:product?" element={<Go />} />
            <Route path="/firmenpraesente" element={<BusinessGifts />} />
            <Route path="/business-gifts" element={<Navigate to="/firmenpraesente" replace />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/blog" element={<Journal />} />
            <Route path="/blog/:slug" element={<JournalArticle />} />
            <Route path="/guides/:slug" element={<SeasonalGuide />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/imprint" element={<Imprint />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/destinations/category/:categorySlug" element={<DestinationCategory />} />
            <Route path="/destinations/:slug" element={<DestinationDetail />} />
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
