import { Place, localizePlace } from '@/components/Place';
import { useState, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { useLanguage } from '@/contexts/LanguageContext';
import { useDestinationCategories, useDestinations } from '@/hooks/useDestinations';
import { getDestinationImage } from '@/data/destinationImages';
import { ScrollToTopButton } from '@/components/ScrollToTopButton';
import { Input } from '@/components/ui/input';
import { Loader2, MapPin, ArrowRight, ArrowLeft, Search, X, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';

const DestinationCategory = () => {
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const { language } = useLanguage();
  const { data: categories } = useDestinationCategories();
  const { data: destinations, isLoading } = useDestinations(categorySlug);

  const [searchQuery, setSearchQuery] = useState('');
  const [sortAZ, setSortAZ] = useState(true);
  const [activeRegion, setActiveRegion] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const category = categories?.find((c) => c.slug === categorySlug);
  const categoryName = category
    ? language === 'de' ? category.name_de : category.name_en
    : '';

  const regions = useMemo(() => {
    if (!destinations) return [];
    const r = new Set(destinations.map((d) => d.region).filter(Boolean) as string[]);
    return Array.from(r).sort();
  }, [destinations]);

  const filtered = useMemo(() => {
    if (!destinations) return [];
    let list = [...destinations];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter((d) => {
        const name = language === 'de' ? d.name_de : d.name_en;
        const teaser = language === 'de' ? d.teaser_de : d.teaser_en;
        return name.toLowerCase().includes(q) || (teaser && teaser.toLowerCase().includes(q));
      });
    }

    if (activeRegion) {
      list = list.filter((d) => d.region === activeRegion);
    }

    list.sort((a, b) => {
      const nameA = (language === 'de' ? a.name_de : a.name_en).toLowerCase();
      const nameB = (language === 'de' ? b.name_de : b.name_en).toLowerCase();
      return sortAZ ? nameA.localeCompare(nameB) : nameB.localeCompare(nameA);
    });

    return list;
  }, [destinations, searchQuery, activeRegion, sortAZ, language]);

  if (isLoading) {
    return (
      <Layout>
        <div className="min-h-[60vh] flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </Layout>
    );
  }

  const clearFilters = () => {
    setSearchQuery('');
    setActiveRegion(null);
  };

  return (
    <Layout>
      <SEO
        title={`${categoryName} — ${language === 'de' ? 'Reiseziele' : 'Destinations'}`}
        description={
          category
            ? (language === 'de' ? category.description_de : category.description_en) || categoryName
            : ''
        }
        url={`/destinations/category/${categorySlug}`}
        locale={language === 'de' ? 'de_DE' : 'en_US'}
      />
      <BreadcrumbJsonLd
        items={[
          { name: language === 'de' ? 'Startseite' : 'Home', path: '/' },
          { name: language === 'de' ? 'Reiseziele' : 'Destinations', path: '/destinations' },
          { name: categoryName, path: `/destinations/category/${categorySlug}` },
        ]}
      />

      {/* Breadcrumbs */}
      <div className="bg-muted/30 border-b">
        <div className="container-wide py-3">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link to="/">{language === 'de' ? 'Start' : 'Home'}</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link to="/destinations">{language === 'de' ? 'Reiseziele' : 'Destinations'}</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{categoryName}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </div>

      {/* Header */}
      <section className="py-10 md:py-14 bg-gradient-to-b from-primary/5 to-background">
        <div className="container-wide">
          <Link
            to="/destinations"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mb-4 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {language === 'de' ? 'Alle Reiseziele' : 'All Destinations'}
          </Link>
          <h1 className="mb-2">{categoryName}</h1>
          {category && (language === 'de' ? category.description_de : category.description_en) && (
            <p className="text-lg text-muted-foreground max-w-2xl">
              {language === 'de' ? category.description_de : category.description_en}
            </p>
          )}
        </div>
      </section>

      {/* Filters */}
      <section className="py-6 border-b">
        <div className="container-wide">
          <div className="flex items-center gap-3 flex-wrap">
            {/* Search */}
            <div className="relative flex-1 min-w-[200px] max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder={language === 'de' ? 'Reiseziele suchen…' : 'Search destinations…'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>

            {/* Sort Toggle */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSortAZ(!sortAZ)}
              className="shrink-0"
            >
              {sortAZ ? 'A → Z' : 'Z → A'}
            </Button>

            {/* Filter Toggle (mobile) */}
            {regions.length > 1 && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                aria-expanded={showFilters}
                className="shrink-0 md:hidden"
              >
                <SlidersHorizontal className="h-4 w-4 mr-1" />
                {language === 'de' ? 'Filter' : 'Filters'}
              </Button>
            )}

            {/* Region Filters (desktop) */}
            <div className="hidden md:flex items-center gap-2 flex-wrap">
              {regions.map((region) => (
                <Button
                  key={region}
                  variant={activeRegion === region ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setActiveRegion(activeRegion === region ? null : region)}
                >
                  {region}
                </Button>
              ))}
            </div>

            {(searchQuery || activeRegion) && (
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                <X className="h-3.5 w-3.5 mr-1" />
                {language === 'de' ? 'Zurücksetzen' : 'Clear'}
              </Button>
            )}
          </div>

          {/* Mobile Region Filters */}
          {showFilters && regions.length > 1 && (
            <div className="flex items-center gap-2 flex-wrap mt-3 md:hidden">
              {regions.map((region) => (
                <Button
                  key={region}
                  variant={activeRegion === region ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setActiveRegion(activeRegion === region ? null : region)}
                >
                  {region}
                </Button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Results */}
      <section className="py-10 md:py-14">
        <div className="container-wide">
          <p className="text-sm text-muted-foreground mb-6">
            {filtered.length} {language === 'de' ? 'Reiseziele' : 'destinations'}
          </p>

          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground mb-4">
                {language === 'de' ? 'Keine Reiseziele gefunden.' : 'No destinations found.'}
              </p>
              <Button variant="outline" onClick={clearFilters}>
                {language === 'de' ? 'Filter zurücksetzen' : 'Clear filters'}
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((dest) => {
                const destName = language === 'de' ? dest.name_de : dest.name_en;
                const teaser = language === 'de' ? dest.teaser_de : dest.teaser_en;
                const localImage = getDestinationImage(dest.slug);
                const imgSrc = dest.image_url || localImage;

                return (
                  <Link
                    key={dest.id}
                    to={`/destinations/${dest.slug}`}
                    className="group rounded-lg border bg-card overflow-hidden card-hover"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-muted relative">
                      {imgSrc ? (
                        <img
                          src={imgSrc}
                          alt={destName}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5">
                          <MapPin className="h-12 w-12 text-primary/30" />
                        </div>
                      )}
                      {dest.is_featured && (
                        <span className="absolute top-3 left-3 px-2 py-0.5 text-xs font-medium bg-primary text-primary-foreground rounded-full">
                          {language === 'de' ? 'Empfohlen' : 'Featured'}
                        </span>
                      )}
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                          {destName}
                        </h3>
                        <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
                      </div>
                      {dest.region && (
                        <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          <Place>{dest.region}</Place>
                        </p>
                      )}
                      {teaser && (
                        <p className="text-sm text-muted-foreground line-clamp-2">{teaser}</p>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <ScrollToTopButton />
    </Layout>
  );
};

export default DestinationCategory;
