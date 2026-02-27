import { useParams, Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { useLanguage } from '@/contexts/LanguageContext';
import { useDestination, useDestinations } from '@/hooks/useDestinations';
import { ScrollToTopButton } from '@/components/ScrollToTopButton';
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from '@/components/ui/breadcrumb';
import { Loader2, MapPin, Users, Star, ArrowRight } from 'lucide-react';

const DestinationDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language } = useLanguage();
  const { data: destination, isLoading } = useDestination(slug || '');
  const { data: allDestinations } = useDestinations();

  if (isLoading) {
    return (
      <Layout>
        <div className="min-h-[60vh] flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </Layout>
    );
  }

  if (!destination) {
    return (
      <Layout>
        <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
          <h1>{language === 'de' ? 'Reiseziel nicht gefunden' : 'Destination Not Found'}</h1>
          <Link to="/destinations" className="text-primary hover:underline">
            {language === 'de' ? 'Zurück zu Reisezielen' : 'Back to Destinations'}
          </Link>
        </div>
      </Layout>
    );
  }

  const name = language === 'de' ? destination.name_de : destination.name_en;
  const content = language === 'de' ? destination.content_de : destination.content_en;
  const highlights = language === 'de' ? destination.highlights_de : destination.highlights_en;
  const categoryName = destination.destination_categories
    ? language === 'de' ? destination.destination_categories.name_de : destination.destination_categories.name_en
    : null;

  // Related destinations (same category, different from current)
  const related = allDestinations
    ?.filter((d) => d.category_id === destination.category_id && d.id !== destination.id)
    .slice(0, 3) || [];

  return (
    <Layout>
      <SEO
        title={name}
        description={
          (language === 'de' ? destination.teaser_de : destination.teaser_en) || undefined
        }
        url={`/destinations/${destination.slug}`}
        locale={language === 'de' ? 'de_DE' : 'en_US'}
      />

      {/* Hero Image */}
      {destination.image_url && (
        <div className="relative h-[40vh] md:h-[50vh] overflow-hidden bg-muted">
          <img
            src={destination.image_url}
            alt={name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
        </div>
      )}

      <div className="container-wide py-8 md:py-12">
        {/* Breadcrumbs */}
        <Breadcrumb className="mb-6">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to="/">{language === 'de' ? 'Startseite' : 'Home'}</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to="/destinations">{language === 'de' ? 'Reiseziele' : 'Destinations'}</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            {categoryName && (
              <>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link to={`/destinations?category=${destination.destination_categories?.slug}`}>
                      {categoryName}
                    </Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
              </>
            )}
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{name}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <h1 className="mb-4">{name}</h1>

            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-muted-foreground">
              {destination.region && (
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {destination.region}
                </span>
              )}
              {destination.population && (
                <span className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  {destination.population.toLocaleString(language === 'de' ? 'de-DE' : 'en-US')}
                </span>
              )}
            </div>

            {/* Content */}
            {content && (
              <div className="prose prose-lg max-w-none text-foreground/90 leading-relaxed whitespace-pre-line">
                {content}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Highlights */}
            {highlights && highlights.length > 0 && (
              <div className="rounded-lg border bg-card p-5">
                <h3 className="text-lg mb-3 flex items-center gap-2">
                  <Star className="h-4 w-4 text-gold" />
                  {language === 'de' ? 'Highlights' : 'Top Highlights'}
                </h3>
                <ul className="space-y-2">
                  {highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="text-primary font-semibold mt-0.5">•</span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Map placeholder */}
            {destination.latitude && destination.longitude && (
              <div className="rounded-lg border bg-card p-5">
                <h3 className="text-lg mb-3">
                  {language === 'de' ? 'Lage' : 'Location'}
                </h3>
                <div className="aspect-square rounded-md overflow-hidden bg-muted flex items-center justify-center">
                  <p className="text-xs text-muted-foreground text-center px-4">
                    {language === 'de' ? 'Interaktive Karte kommt bald' : 'Interactive map coming soon'}
                    <br />
                    <span className="text-[10px]">
                      {destination.latitude.toFixed(4)}°N, {destination.longitude.toFixed(4)}°E
                    </span>
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Destinations */}
        {related.length > 0 && (
          <section className="mt-12 pt-8 border-t">
            <h2 className="text-xl md:text-2xl mb-6">
              {language === 'de' ? 'Weitere Reiseziele entdecken' : 'Discover More Destinations'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((dest) => {
                const dName = language === 'de' ? dest.name_de : dest.name_en;
                const dTeaser = language === 'de' ? dest.teaser_de : dest.teaser_en;
                return (
                  <Link
                    key={dest.id}
                    to={`/destinations/${dest.slug}`}
                    className="group rounded-lg border bg-card overflow-hidden card-hover"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-muted">
                      {dest.image_url ? (
                        <img src={dest.image_url} alt={dName} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5">
                          <MapPin className="h-10 w-10 text-primary/30" />
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="text-lg font-semibold group-hover:text-primary transition-colors flex items-center justify-between">
                        {dName}
                        <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                      </h3>
                      {dTeaser && <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{dTeaser}</p>}
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </div>

      <ScrollToTopButton />
    </Layout>
  );
};

export default DestinationDetail;
