import { Place, localizePlace } from '@/components/Place';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { Helmet } from 'react-helmet-async';
import { useLanguage } from '@/contexts/LanguageContext';
import { useDestinations } from '@/hooks/useDestinations';
import { useBrands } from '@/hooks/useBrands';
import { getDestinationImage } from '@/data/destinationImages';
import { ScrollToTopButton } from '@/components/ScrollToTopButton';
import { REGIONS } from '@/data/regions';
import { Loader2, MapPin, ArrowRight } from 'lucide-react';

interface Props {
  embedded?: boolean;
}

const Destinations = ({ embedded = false }: Props) => {
  const { language } = useLanguage();
  const { data: destinations, isLoading: destLoading } = useDestinations();
  const { data: brands } = useBrands();

  const structuredData = useMemo(() => {
    if (!destinations) return null;
    const BASE_URL = 'https://bayernoriginal.de';
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          '@id': `${BASE_URL}/destinations/#webpage`,
          url: `${BASE_URL}/destinations`,
          name:
            language === 'de'
              ? 'Reiseziele in Bayern — BayernOriginal'
              : 'Destinations in Bavaria — BayernOriginal',
          description:
            language === 'de'
              ? 'Entdecken Sie Bayerns Orte und die Macher, die hier zuhause sind.'
              : 'Discover the places — and the makers who call them home.',
          inLanguage: ['en', 'de'],
        },
        ...REGIONS.map((region) => {
          const regionDests = destinations.filter((d) => d.region_key === region.key);
          return {
            '@type': 'TouristDestination',
            '@id': `${BASE_URL}/destinations/#${region.key}`,
            name: language === 'de' ? region.nameDe : region.nameEn,
            description: language === 'de' ? region.teaserDe : region.teaserEn,
            url: `${BASE_URL}/destinations#${region.key}`,
            includesAttraction: regionDests.slice(0, 6).map((d) => ({
              '@type': 'TouristAttraction',
              name: language === 'de' ? d.name_de : d.name_en,
              url: `${BASE_URL}/destinations/${d.slug}`,
            })),
          };
        }),
      ],
    };
  }, [destinations, language]);

  if (destLoading) {
    return embedded ? (
      <div className="min-h-[40vh] flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    ) : (
      <Layout>
        <div className="min-h-[60vh] flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </Layout>
    );
  }

  const getMakersForRegion = (regionKey: string) =>
    (brands || []).filter((b: any) => b.region_key === regionKey);

  const content = (
    <>
      {!embedded && (
        <section className="relative bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
          <div className="container-wide text-center">
            <p className="text-sm font-medium text-primary uppercase tracking-widest mb-3">
              {language === 'de' ? 'Bayern Entdecken' : 'Explore Bavaria'}
            </p>
            <h1 className="mb-4">{language === 'de' ? 'Reiseziele' : 'Destinations'}</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
              {language === 'de'
                ? 'Entdecken Sie die Orte — und die Macher, die hier zuhause sind.'
                : 'Discover the places — and the makers who call them home.'}
            </p>
            <Link
              to="/makers"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:gap-2.5 transition-all"
            >
              {language === 'de' ? 'Macher nach Region entdecken' : 'Browse makers by region'}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      )}

      {REGIONS.map((region, index) => {
        const regionDestinations = (destinations || []).filter(
          (d) => d.region_key === region.key
        );
        if (regionDestinations.length === 0) return null;

        const isAlt = index % 2 === 1;
        const name = language === 'de' ? region.nameDe : region.nameEn;
        const description = language === 'de' ? region.teaserDe : region.teaserEn;
        const regionMakers = getMakersForRegion(region.key);

        return (
          <section
            key={region.key}
            id={region.key}
            className={`py-12 md:py-16 ${isAlt ? 'section-alt' : ''}`}
          >
            <div className="container-wide">
              <div className="mb-8 md:mb-10 max-w-3xl">
                <h2 className="font-display text-2xl md:text-3xl font-semibold mb-2">{name}</h2>
                <p className="text-muted-foreground">{description}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {regionDestinations.slice(0, 6).map((dest) => {
                  const destName = language === 'de' ? dest.name_de : dest.name_en;
                  const teaser = language === 'de' ? dest.teaser_de : dest.teaser_en;
                  const localImage = getDestinationImage(dest.slug);
                  const imgSrc = dest.image_url || localImage;
                  const sampleMakers = regionMakers.slice(0, 3);

                  return (
                    <div
                      key={dest.id}
                      className="group rounded-lg border bg-card overflow-hidden card-hover flex flex-col"
                    >
                      <Link to={`/destinations/${dest.slug}`} className="block">
                        <div className="aspect-[16/10] overflow-hidden bg-muted relative">
                          {imgSrc && (
                            <img
                              src={imgSrc}
                              alt={destName}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                              loading="lazy"
                            />
                          )}
                        </div>
                      </Link>

                      <div className="p-4 flex flex-col flex-1">
                        <Link to={`/destinations/${dest.slug}`}>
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
                            <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                              {teaser}
                            </p>
                          )}
                        </Link>

                        {/* Makers from this area strip */}
                        <div className="mt-auto pt-3 border-t border-border flex items-center justify-between">
                          {sampleMakers.length > 0 ? (
                            <>
                              <div className="flex -space-x-2">
                                {sampleMakers.map((b: any) => (
                                  <div
                                    key={b.id}
                                    className="w-7 h-7 rounded-full bg-background border-2 border-card overflow-hidden flex items-center justify-center text-[9px] font-semibold text-muted-foreground"
                                    title={b.name}
                                  >
                                    {b.logo_url ? (
                                      <img
                                        src={b.logo_url}
                                        alt={b.name}
                                        className="w-full h-full object-contain p-0.5"
                                      />
                                    ) : (
                                      b.name.slice(0, 2).toUpperCase()
                                    )}
                                  </div>
                                ))}
                              </div>
                              <Link
                                to={`/makers?region=${region.key}`}
                                className="text-xs font-medium text-primary hover:underline inline-flex items-center gap-1"
                              >
                                {regionMakers.length}{' '}
                                {language === 'de'
                                  ? 'Macher hier'
                                  : `maker${regionMakers.length === 1 ? '' : 's'} from here`}
                                <ArrowRight className="h-3 w-3" />
                              </Link>
                            </>
                          ) : (
                            <Link
                              to="/for-business"
                              className="text-xs font-medium text-primary hover:underline inline-flex items-center gap-1"
                            >
                              {language === 'de'
                                ? 'Werden Sie der erste Macher hier'
                                : 'Be the first maker from here'}
                              <ArrowRight className="h-3 w-3" />
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );

  if (embedded) {
    return <>{content}</>;
  }

  return (
    <Layout>
      <SEO
        title={language === 'de' ? 'Reiseziele in Bayern' : 'Destinations in Bavaria'}
        description={
          language === 'de'
            ? 'Entdecken Sie Bayerns Orte und die Macher, die hier zuhause sind.'
            : 'Discover the places — and the makers who call them home.'
        }
        url="/destinations"
        locale={language === 'de' ? 'de_DE' : 'en_US'}
      />
      <BreadcrumbJsonLd
        items={[
          { name: language === 'de' ? 'Startseite' : 'Home', path: '/' },
          { name: language === 'de' ? 'Reiseziele' : 'Destinations', path: '/destinations' },
        ]}
      />
      {structuredData && (
        <Helmet>
          <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
        </Helmet>
      )}
      {content}
      <ScrollToTopButton />
    </Layout>
  );
};

export default Destinations;
