import { Place, localizePlace } from '@/components/Place';
import { Link, useSearchParams } from 'react-router-dom';
import { RecommendMaker } from '@/components/RecommendMaker';
import { MapPin, Search, Loader2, SlidersHorizontal, X } from 'lucide-react';
import { useState, useMemo, useEffect } from 'react';
import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useBrands } from '@/hooks/useBrands';
import { useCategories } from '@/hooks/useCategories';
import { useProducts } from '@/hooks/useProducts';
import { REGIONS } from '@/data/regions';
import { cn } from '@/lib/utils';

const Brands = () => {
  const { t, language } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('');
  const [activeRegionKey, setActiveRegionKey] = useState(searchParams.get('region') || '');
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [showFilters, setShowFilters] = useState(true);
  const [sortBy, setSortBy] = useState<'featured' | 'newest' | 'az'>('featured');
  const [activeTrait, setActiveTrait] = useState('');

  useEffect(() => {
    setActiveRegionKey(searchParams.get('region') || '');
  }, [searchParams]);

  const setRegion = (key: string) => {
    if (key) {
      setSearchParams({ region: key });
    } else {
      setSearchParams({});
    }
  };

  const { data: brands, isLoading: brandsLoading } = useBrands();
  const { data: categories, isLoading: categoriesLoading } = useCategories();
  const { data: products } = useProducts();

  const isLoading = brandsLoading || categoriesLoading;

  const filteredBrands = useMemo(() => {
    if (!brands) return [];
    
    const filtered = brands.filter(brand => {
      const description = language === 'de' ? brand.description_de : brand.description_en;
      
      const matchesSearch = searchQuery === '' || 
        brand.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (description?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false);
      
      const matchesCategory = activeCategory === '' || 
        brand.brand_categories?.some(bc => bc.categories?.slug === activeCategory);
      const matchesRegion = activeRegionKey === '' || (brand as any).region_key === activeRegionKey;

      const b = brand as { badges?: string[]; availability?: string[] };
      const matchesTrait = activeTrait === '' || (b.badges || []).includes(activeTrait) || (b.availability || []).includes(activeTrait);
      return matchesSearch && matchesCategory && matchesRegion && matchesTrait;
    });

    // Sort: brands with real logos first, then those with placeholder or no logo
    const hasRealLogo = (logoUrl: string | null) => {
      if (!logoUrl) return false;
      return !logoUrl.includes('bo-placeholder');
    };

    if (sortBy === 'az') return filtered.sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === 'newest') return filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    return filtered.sort((a, b) => {
      const aHasLogo = hasRealLogo(a.logo_url);
      const bHasLogo = hasRealLogo(b.logo_url);
      
      if (aHasLogo && !bHasLogo) return -1;
      if (!aHasLogo && bHasLogo) return 1;
      
      // Secondary sort: featured brands first
      if (a.is_featured && !b.is_featured) return -1;
      if (!a.is_featured && b.is_featured) return 1;
      
      // Tertiary sort: alphabetical
      return a.name.localeCompare(b.name);
    });
  }, [brands, searchQuery, activeCategory, activeRegionKey, language, sortBy, activeTrait]);

  const TRAIT_LABELS: Record<string, [string, string]> = {
    handmade: ['Handmade', 'Handgemacht'], 'made-in-bavaria': ['Made in Bavaria', 'Made in Bayern'], 'family-business': ['Family Business', 'Familienbetrieb'],
    sustainable: ['Sustainable', 'Nachhaltig'], heritage: ['Heritage', 'Tradition'], independent: ['Independent Maker', 'Unabhängiger Macher'], 'bavarian-brand': ['Bavarian Brand', 'Bayerische Marke'],
    'online-shop': ['Online Shop', 'Onlineshop'], 'physical-store': ['Physical Store', 'Ladengeschäft'], workshop: ['Workshop', 'Werkstatt'], 'corporate-gifting': ['Corporate Gifting', 'Firmengeschenke'],
  };
  // Only offer traits that at least two makers actually have.
  const availableTraits = Object.keys(TRAIT_LABELS).filter((k) => (brands || []).filter((b) => ((b as { badges?: string[] }).badges || []).includes(k) || ((b as { availability?: string[] }).availability || []).includes(k)).length >= 2);
  const regionKeysInData = new Set((brands || []).map((b) => (b as { region_key?: string }).region_key).filter(Boolean));

  const getBrandProductCount = (brandId: string) => {
    return products?.filter(p => p.brand_id === brandId).length || 0;
  };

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
        title={language === 'de' ? 'Bayerische Macher & Manufakturen' : 'Bavarian Makers & Artisans'}
        description={language === 'de' 
          ? 'Entdecken Sie bayerische Macher, Manufakturen, Produzenten und Marken nach Region und Kategorie.'
          : 'Discover Bavarian makers, producers and brands by region and category.'
        }
        url="/makers"
        locale={language === 'de' ? 'de_DE' : 'en_US'}
      />
      <BreadcrumbJsonLd
        items={[
          { name: language === 'de' ? 'Startseite' : 'Home', path: '/' },
          { name: language === 'de' ? 'Macher' : 'Makers', path: '/makers' },
        ]}
      />
      <div className="container-wide py-4 md:py-12">
        {/* Mobile Header - Compact */}
        <div className="flex items-center justify-between mb-4 md:mb-8">
          <div>
            <h1 className="font-display text-2xl md:text-4xl font-semibold">
              {t('nav.brands')}
            </h1>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <span>{filteredBrands.length} {t('nav.brands').toLowerCase()}</span>
              <label className="sr-only" htmlFor="maker-sort">{language === 'de' ? 'Sortieren' : 'Sort'}</label>
              <select id="maker-sort" value={sortBy} onChange={(e) => setSortBy(e.target.value as typeof sortBy)} className="bg-transparent border border-border rounded-sm px-2 py-1 text-sm text-foreground">
                <option value="featured">{language === 'de' ? 'Empfohlen' : 'Featured'}</option>
                <option value="newest">{language === 'de' ? 'Neueste' : 'Newest'}</option>
                <option value="az">A–Z</option>
              </select>
            </div>
          </div>
          
          {/* Mobile: Search & Filter Icons */}
          <div className="flex items-center gap-2 md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSearchExpanded(!searchExpanded)}
              aria-label={language === 'de' ? 'Macher suchen' : 'Search makers'}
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
              {activeCategory && (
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
              aria-label={language === 'de' ? 'Macher suchen' : 'Search makers'}
              placeholder={`${t('nav.search')} brands...`}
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

        {/* Desktop Search */}
        <div className="hidden md:block relative max-w-md mb-8">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            aria-label={language === 'de' ? 'Macher suchen' : 'Search makers'}
            placeholder={`${t('nav.search')} brands...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-card rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>

        {/* Region pills (always visible) */}
        <div className="mb-4 md:mb-6">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              aria-pressed={activeRegionKey === ''}
              onClick={() => setRegion('')}
              className={cn(
                'px-3 py-1.5 text-sm rounded-full transition-colors',
                activeRegionKey === ''
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              )}
            >
              {language === 'de' ? 'Alle Regionen' : 'All regions'}
            </button>
            {REGIONS.filter((r) => regionKeysInData.has(r.key)).map((r) => (
              <button
                type="button"
                aria-pressed={activeRegionKey === r.key}
                key={r.key}
                onClick={() => setRegion(activeRegionKey === r.key ? '' : r.key)}
                className={cn(
                  'px-3 py-1.5 text-sm rounded-full transition-colors',
                  activeRegionKey === r.key
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                )}
              >
                {language === 'de' ? r.nameDe : r.nameEn}
              </button>
            ))}
          </div>
        </div>

        {availableTraits.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-2">
            {availableTraits.map((k) => (
              <button key={k} type="button" aria-pressed={activeTrait === k} onClick={() => setActiveTrait(activeTrait === k ? '' : k)}
                className={cn('px-3 py-1.5 text-sm rounded-sm border transition-colors', activeTrait === k ? 'bg-primary text-primary-foreground border-primary' : 'border-border hover:border-primary')}>
                {language === 'de' ? TRAIT_LABELS[k][1] : TRAIT_LABELS[k][0]}
              </button>
            ))}
          </div>
        )}

        {/* Category filters */}
        <div
          className={cn(
            'overflow-hidden transition-all duration-300 ease-in-out',
            showFilters ? 'max-h-96 opacity-100 mb-4 md:mb-8' : 'md:max-h-96 md:opacity-100 max-h-0 opacity-0 md:mb-8'
          )}
        >
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              aria-pressed={activeCategory === ''}
              onClick={() => setActiveCategory('')}
              className={cn(
                'px-3 py-1.5 text-sm rounded-full transition-colors',
                activeCategory === ''
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              )}
            >
              {language === 'de' ? 'Alle Kategorien' : 'All categories'}
            </button>
            {categories?.slice(0, 4).map((cat) => {
              const catName = language === 'de' ? cat.name_de : cat.name_en;
              return (
                <button
                  type="button"
                  aria-pressed={activeCategory === cat.slug}
                  key={cat.id}
                  onClick={() => setActiveCategory(activeCategory === cat.slug ? '' : cat.slug)}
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

        {/* Brands Grid */}
        {filteredBrands.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
            {filteredBrands.map((brand, index) => {
              const description = language === 'de' ? brand.description_de : brand.description_en;
              const isFeatured = brand.is_featured || brand.subscription_tier === 'premium' || brand.subscription_tier === 'enterprise';
              
              return (
                <Link
                  key={brand.id}
                  to={`/brands/${brand.slug}`}
                  className="group relative overflow-hidden rounded-lg md:rounded-2xl bg-card card-hover animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  {/* Cover Image */}
                  <div className="relative aspect-[4/5] md:aspect-auto md:h-48 overflow-hidden">
                    {brand.cover_image_url && (
                      <img
                        src={brand.cover_image_url}
                        alt={brand.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />
                    
                    {isFeatured && (
                      <span className="absolute top-2 right-2 md:top-3 md:right-3 px-1.5 md:px-2 py-0.5 md:py-1 text-[10px] md:text-xs font-medium bg-gold text-charcoal rounded-md">
                        {language === 'de' ? 'Empfohlen' : 'Featured'}
                      </span>
                    )}

                    {/* Mobile: Content overlay on image */}
                    <div className="absolute bottom-0 left-0 right-0 p-3 md:hidden">
                      {/* Logo */}
                      <div className="w-10 h-10 rounded-lg bg-background shadow-elevated overflow-hidden mb-2">
                        {brand.logo_url && (
                          <img
                            src={brand.logo_url}
                            alt={`${brand.name} logo`}
                            className="w-full h-full object-contain p-1"
                          />
                        )}
                      </div>

                      <h3 className="font-display text-sm font-semibold text-white mb-0.5 line-clamp-1">
                        {brand.name}
                      </h3>
                      
                      {brand.region && (
                        <div className="flex items-center gap-1 text-[10px] text-white/80">
                          <MapPin className="h-3 w-3" />
                          <Place>{brand.region}</Place>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Desktop: Content below image */}
                  <div className="hidden md:block relative p-6 -mt-12">
                    {/* Logo */}
                    <div className="w-16 h-16 rounded-xl bg-background shadow-elevated overflow-hidden mb-4">
                      {brand.logo_url && (
                        <img
                          src={brand.logo_url}
                          alt={`${brand.name} logo`}
                          className="w-full h-full object-contain p-1.5"
                        />
                      )}
                    </div>

                    <h3 className="font-display text-xl font-semibold mb-1 group-hover:text-primary transition-colors">
                      {brand.name}
                    </h3>
                    
                    {brand.region && (
                      <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
                        <MapPin className="h-3.5 w-3.5" />
                        <Place>{brand.region}</Place>
                      </div>
                    )}

                    {description && (
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                        {description}
                      </p>
                    )}

                    <div className="flex items-center justify-end text-sm">
                      <span className="text-primary font-medium group-hover:underline">
                        {language === 'de' ? 'Macher kennenlernen →' : 'Meet the maker →'}
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground">No brands found matching your criteria.</p>
            <Button 
              variant="outline" 
              onClick={() => { setSearchQuery(''); setActiveCategory(''); setRegion(''); setSearchExpanded(false); }} 
              className="mt-4"
            >
              Clear filters
            </Button>
          </div>
        )}
      </div>
      <RecommendMaker />
    </Layout>
  );
};

export default Brands;
