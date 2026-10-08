import { Place } from '@/components/Place';
import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X, Loader2 } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { ProductCard } from '@/components/products/ProductCard';
import { ScrollToTopButton } from '@/components/ScrollToTopButton';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useProducts } from '@/hooks/useProducts';
import { useCategories } from '@/hooks/useCategories';
import { useBrands } from '@/hooks/useBrands';
import { cn } from '@/lib/utils';

const regions = [
  'Munich',
  'Allgäu',
  'Nuremberg',
  'Regensburg',
  'Schliersee',
  'Bavaria',
];

const Products = () => {
  const { t, language } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [searchExpanded, setSearchExpanded] = useState(false);

  const { data: products, isLoading: productsLoading } = useProducts();
  const { data: categories, isLoading: categoriesLoading } = useCategories();
  const { data: brands, isLoading: brandsLoading } = useBrands();

  const activeCategory = searchParams.get('category') || '';
  const activeRegion = searchParams.get('region') || '';
  const activeBrand = searchParams.get('brand') || '';

  const isLoading = productsLoading || categoriesLoading || brandsLoading;

  const filteredProducts = useMemo(() => {
    if (!products) return [];
    
    return products.filter(product => {
      const name = language === 'de' ? product.name_de : product.name_en;
      const description = language === 'de' ? product.description_de : product.description_en;
      
      const matchesSearch = searchQuery === '' || 
        name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (description?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false);
      
      const matchesCategory = activeCategory === '' || product.categories?.slug === activeCategory;
      const matchesRegion = activeRegion === '' || product.region === activeRegion;
      const matchesBrand = activeBrand === '' || product.brands_public?.slug === activeBrand;

      return matchesSearch && matchesCategory && matchesRegion && matchesBrand;
    });
  }, [products, searchQuery, activeCategory, activeRegion, activeBrand, language]);

  const updateFilter = (key: string, value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (value === '') {
      newParams.delete(key);
    } else {
      newParams.set(key, value);
    }
    setSearchParams(newParams);
  };

  const clearFilters = () => {
    setSearchParams({});
    setSearchQuery('');
    setSearchExpanded(false);
  };

  const hasActiveFilters = activeCategory || activeRegion || activeBrand || searchQuery;

  if (isLoading) {
    return (
      <Layout>
        <div className="container-wide py-16 flex justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <SEO 
        title={language === 'de' ? 'Produkte' : 'Products'}
        description={language === 'de' 
          ? 'Entdecken Sie unsere Auswahl an authentischen bayerischen Produkten. Von traditionellem Handwerk bis zu modernem Design.'
          : 'Explore our curated selection of authentic Bavarian products. From traditional craftsmanship to modern design.'
        }
        url="/products"
        locale={language === 'de' ? 'de_DE' : 'en_US'}
      />
      <BreadcrumbJsonLd
        items={[
          { name: language === 'de' ? 'Startseite' : 'Home', path: '/' },
          { name: language === 'de' ? 'Bayerische Produkte' : 'Bavarian Products', path: '/products' },
        ]}
      />
      <div className="container-wide py-4 md:py-12">
        {/* Active brand filter banner */}
        {activeBrand && brands && (() => {
          const b = brands.find((x) => x.slug === activeBrand);
          if (!b) return null;
          return (
            <div className="mb-4 md:mb-6 flex items-center gap-3 text-sm">
              <span className="text-muted-foreground">
                {language === 'de' ? 'Produkte von' : 'Showing products by'}
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-card border border-border rounded-full">
                <span className="font-medium">{b.name}</span>
                <button
                  onClick={() => updateFilter('brand', '')}
                  aria-label="Clear brand filter"
                  className="text-muted-foreground hover:text-foreground"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </span>
            </div>
          );
        })()}

        {/* Mobile Header - Compact */}
        <div className="flex items-center justify-between mb-4 md:mb-8">
          <div>
            <h1 className="font-display text-2xl md:text-4xl font-semibold">
              {t('nav.products')}
            </h1>
            <p className="text-sm text-muted-foreground">
              {filteredProducts.length} {language === 'de' ? 'Produkte' : t('common.products').toLowerCase()}
            </p>
          </div>
          
          {/* Mobile: Search & Filter Icons */}
          <div className="flex items-center gap-2 md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSearchExpanded(!searchExpanded)}
              aria-label={language === 'de' ? 'Produkte suchen' : 'Search products'}
              aria-expanded={searchExpanded}
              className={cn(searchExpanded && 'bg-card')}
            >
              <Search className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowFilters(!showFilters)}
              aria-label={language === 'de' ? 'Filter anzeigen' : 'Show filters'}
              aria-expanded={showFilters}
              className={cn('relative', showFilters && 'bg-card')}
            >
              <SlidersHorizontal className="h-5 w-5" />
              {hasActiveFilters && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-primary" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Expanded Search */}
        <div
          className={cn(
            'md:hidden overflow-hidden transition-all duration-200 ease-in-out',
            searchExpanded ? 'max-h-14 opacity-100 mb-4' : 'max-h-0 opacity-0'
          )}
        >
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              aria-label={language === 'de' ? 'Produkte suchen' : 'Search products'}
              placeholder={`${t('nav.search')}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-10 py-2.5 bg-card rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
              autoFocus={searchExpanded}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                  aria-label={language === 'de' ? 'Suche löschen' : 'Clear search'}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                <X className="h-4 w-4 text-muted-foreground" />
              </button>
            )}
          </div>
        </div>

        {/* Desktop Search and Filter Bar */}
        <div className="hidden md:flex gap-4 mb-8">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              aria-label={language === 'de' ? 'Produkte suchen' : 'Search products'}
              placeholder={`${t('nav.search')}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-card rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          {/* Filter Toggle */}
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            aria-expanded={showFilters}
            className={cn('gap-2', showFilters && 'bg-card')}
          >
            <SlidersHorizontal className="h-4 w-4" />
            {language === 'de' ? 'Filter' : 'Filters'}
            {hasActiveFilters && (
              <span className="w-2 h-2 rounded-full bg-primary" />
            )}
          </Button>
        </div>

        {/* Filters Panel */}
        <div
          className={cn(
            'overflow-hidden transition-all duration-300 ease-in-out',
            showFilters ? 'max-h-96 opacity-100 mb-4 md:mb-8' : 'max-h-0 opacity-0'
          )}
        >
          <div className="bg-card rounded-xl p-6 border border-border">
            <div className="flex flex-wrap gap-6">
              {/* Categories */}
              {categories && categories.length > 0 && (
                <div>
                  <h4 className="text-sm font-medium mb-3">Category</h4>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => {
                      const catName = language === 'de' ? cat.name_de : cat.name_en;
                      return (
                        <button
                          type="button"
                          aria-pressed={activeCategory === cat.slug}
                          key={cat.id}
                          onClick={() => updateFilter('category', activeCategory === cat.slug ? '' : cat.slug)}
                          className={cn(
                            'px-3 py-1.5 text-sm rounded-full transition-colors',
                            activeCategory === cat.slug
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted text-muted-foreground hover:bg-muted/80'
                          )}
                        >
                          {catName}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Regions */}
              <div>
                <h4 className="text-sm font-medium mb-3">{t('common.region')}</h4>
                <div className="flex flex-wrap gap-2">
                  {regions.slice(0, 5).map((region) => (
                    <button
                      type="button"
                      aria-pressed={activeRegion === region}
                      key={region}
                      onClick={() => updateFilter('region', activeRegion === region ? '' : region)}
                      className={cn(
                        'px-3 py-1.5 text-sm rounded-full transition-colors',
                        activeRegion === region
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted text-muted-foreground hover:bg-muted/80'
                      )}
                    >
                      <Place>{region}</Place>
                    </button>
                  ))}
                </div>
              </div>

              {/* Brands */}
              {brands && brands.length > 0 && (
                <div>
                  <h4 className="text-sm font-medium mb-3">{t('common.brand')}</h4>
                  <div className="flex flex-wrap gap-2">
                    {brands.slice(0, 4).map((brand) => (
                      <button
                        type="button"
                        aria-pressed={activeBrand === brand.slug}
                        key={brand.id}
                        onClick={() => updateFilter('brand', activeBrand === brand.slug ? '' : brand.slug)}
                        className={cn(
                          'px-3 py-1.5 text-sm rounded-full transition-colors',
                          activeBrand === brand.slug
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted text-muted-foreground hover:bg-muted/80'
                        )}
                      >
                        {brand.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {hasActiveFilters && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearFilters}
                className="mt-4 gap-1"
              >
                <X className="h-3 w-3" />
                Clear all filters
              </Button>
            )}
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-8">
            {filteredProducts.map((product, index) => (
              <div 
                key={product.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground">No products found matching your criteria.</p>
            <Button variant="outline" onClick={clearFilters} className="mt-4">
              Clear filters
            </Button>
          </div>
        )}

        <ScrollToTopButton />
      </div>
    </Layout>
  );
};

export default Products;
