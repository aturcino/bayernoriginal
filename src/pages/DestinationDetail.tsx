import { useParams, Link } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { useLanguage } from '@/contexts/LanguageContext';
import { useDestination, useDestinations } from '@/hooks/useDestinations';
import { getDestinationImage } from '@/data/destinationImages';
import { tourismLinks } from '@/data/tourismLinks';
import { ScrollToTopButton } from '@/components/ScrollToTopButton';

import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({ iconRetinaUrl: markerIcon2x, iconUrl: markerIcon, shadowUrl: markerShadow });
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from '@/components/ui/breadcrumb';
import { Loader2, MapPin, Users, Star, ArrowRight, ExternalLink } from 'lucide-react';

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
      {(() => {
        const heroImg = destination.image_url || getDestinationImage(destination.slug);
        return heroImg ? (
          <div className="relative h-[40vh] md:h-[50vh] overflow-hidden bg-muted">
            <img src={heroImg} alt={name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
          </div>
        ) : null;
      })()}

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
                    <Link to={`/destinations/category/${destination.destination_categories?.slug}`}>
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

            {/* Tourism Website Link */}
            {tourismLinks[destination.slug] && (
              <a
                href={tourismLinks[destination.slug]}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg border bg-card p-5 group hover:border-primary/40 transition-colors"
              >
                <div>
                  <h3 className="text-lg mb-0.5">
                    {language === 'de' ? 'Offizielle Tourismus-Seite' : 'Official Travel Site'}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {tourismLinks[destination.slug].replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
                  </p>
                </div>
                <ExternalLink className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors shrink-0 ml-3" />
              </a>
            )}

            {/* Mini Map */}
            {destination.latitude && destination.longitude && (
              <div className="rounded-lg border bg-card p-5">
                <h3 className="text-lg mb-3">
                  {language === 'de' ? 'Lage' : 'Location'}
                </h3>
                <MiniMap lat={destination.latitude} lng={destination.longitude} name={name} />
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
                      {(() => {
                        const rImg = dest.image_url || getDestinationImage(dest.slug);
                        return rImg ? (
                          <img src={rImg} alt={dName} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5">
                            <MapPin className="h-10 w-10 text-primary/30" />
                          </div>
                        );
                      })()}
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

function MiniMap({ lat, lng, name }: { lat: number; lng: number; name: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const map = L.map(ref.current, { scrollWheelZoom: false, zoomControl: false }).setView([lat, lng], 12);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OSM',
    }).addTo(map);
    L.marker([lat, lng]).addTo(map).bindPopup(name);
    return () => { map.remove(); };
  }, [lat, lng, name]);
  return <div ref={ref} className="aspect-square rounded-md overflow-hidden" />;
}

export default DestinationDetail;
