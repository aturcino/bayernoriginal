import { Place, localizePlace } from '@/components/Place';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useDestinations } from '@/hooks/useDestinations';
import { getDestinationImage } from '@/data/destinationImages';

export function DestinationsShowcase() {
  const { t, language } = useLanguage();
  const { data: destinations } = useDestinations();
  const featuredDestinations = (destinations || [])
    .filter((destination) => destination.image_url || getDestinationImage(destination.slug))
    .slice(0, 3);

  if (featuredDestinations.length === 0) return null;

  return (
    <section className="py-12 md:py-24 bg-background">
      <div className="container-wide">
        <div className="mb-8 flex items-end justify-between gap-4 md:mb-12">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-semibold text-foreground md:text-4xl lg:text-5xl">
              {t('destinations.title')}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground md:text-lg">
              {t('destinations.subtitle')}
            </p>
          </div>
          <Link to="/destinations" className="hidden shrink-0 items-center gap-2 font-medium text-primary hover:underline sm:inline-flex">
            {language === 'de' ? 'Alle Reiseziele' : 'All destinations'}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {featuredDestinations.map((destination) => {
            const name = language === 'de' ? destination.name_de : destination.name_en;
            const teaser = language === 'de' ? destination.teaser_de : destination.teaser_en;
            const image = destination.image_url || getDestinationImage(destination.slug);
            return (
              <Link
                key={destination.id}
                to={`/destinations/${destination.slug}`}
                className="group block overflow-hidden border border-border bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                aria-label={`${name}: ${teaser || (language === 'de' ? 'Reiseziel entdecken' : 'Explore destination')}`}
              >
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 md:p-6">
                  {destination.region && (
                    <p className="mb-2 flex items-center gap-1 text-xs font-medium text-primary">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      <Place>{destination.region}</Place>
                    </p>
                  )}
                  <h3 className="font-display text-xl font-semibold transition-colors group-hover:text-primary md:text-2xl">
                    {name}
                  </h3>
                  {teaser && <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{teaser}</p>}
                </div>
              </Link>
            );
          })}
        </div>

        <Link to="/destinations" className="mt-6 inline-flex items-center gap-2 font-medium text-primary hover:underline sm:hidden">
          {language === 'de' ? 'Alle Reiseziele' : 'All destinations'}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
