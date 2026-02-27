import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { Helmet } from 'react-helmet-async';
import { useLanguage } from '@/contexts/LanguageContext';
import { useDestinationCategories, useDestinations } from '@/hooks/useDestinations';
import { getDestinationImage } from '@/data/destinationImages';
import { DestinationMap } from '@/components/destinations/DestinationMap';
import { ScrollToTopButton } from '@/components/ScrollToTopButton';
import { Loader2, Mountain, Castle, Waves, Wine, TreePine, Building2, MapPin, ArrowRight, Map } from 'lucide-react';
import { Button } from '@/components/ui/button';

const iconMap: Record<string, React.ElementType> = {
  Mountain, Castle, Waves, Wine, TreePine, Building2,
};

const Destinations = () => {
  const { language } = useLanguage();
  const { data: categories, isLoading: catLoading } = useDestinationCategories();
  const { data: destinations, isLoading: destLoading } = useDestinations();
  const [showMap, setShowMap] = useState(false);

  const isLoading = catLoading || destLoading;

  const structuredData = useMemo(() => {
    if (!categories || !destinations) return null;
    const BASE_URL = 'https://bayernoriginal.de';
    return {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CollectionPage",
          "@id": `${BASE_URL}/destinations/#webpage`,
          "url": `${BASE_URL}/destinations`,
          "name": language === 'de' ? 'Reiseziele in Bayern — BayernOriginal' : 'Destinations in Bavaria — BayernOriginal',
          "description": language === 'de'
            ? 'Entdecken Sie die schönsten Städte und Orte Bayerns — von Alpenstädten über historische Städte bis hin zu malerischen Seen.'
            : "Discover Bavaria's most beautiful cities and towns — from Alpine villages to historic cities and scenic lakeside destinations.",
          "isPartOf": { "@id": `${BASE_URL}/#website` },
          "about": { "@id": `${BASE_URL}/#destination` },
          "inLanguage": ["en", "de"],
          "hasPart": categories.map((cat) => ({
            "@id": `${BASE_URL}/destinations/#${cat.slug}`
          }))
        },
        ...categories.map((cat) => {
          const catDests = destinations.filter((d) => d.category_id === cat.id);
          const name = language === 'de' ? cat.name_de : cat.name_en;
          const desc = language === 'de' ? cat.description_de : cat.description_en;
          return {
            "@type": "TouristDestination",
            "@id": `${BASE_URL}/destinations/#${cat.slug}`,
            "name": name,
            "description": desc || name,
            "url": `${BASE_URL}/destinations#${cat.slug}`,
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": "Bavaria, Germany"
            },
            "includesAttraction": catDests.slice(0, 6).map((d) => ({
              "@type": "TouristAttraction",
              "name": language === 'de' ? d.name_de : d.name_en,
              "description": (language === 'de' ? d.teaser_de : d.teaser_en) || undefined,
              "url": `${BASE_URL}/destinations/${d.slug}`,
              ...(d.latitude && d.longitude ? {
                "geo": {
                  "@type": "GeoCoordinates",
                  "latitude": d.latitude,
                  "longitude": d.longitude
                }
              } : {})
            }))
          };
        })
      ]
    };
  }, [categories, destinations, language]);

  if (isLoading) {
    return (
      <Layout>
        <div className="min-h-[60vh] flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </Layout>
    );
  }

  const getDestinationsByCategory = (categoryId: string) =>
    destinations?.filter((d) => d.category_id === categoryId) || [];

  return (
    <Layout>
      <SEO
        title={language === 'de' ? 'Reiseziele in Bayern' : 'Destinations in Bavaria'}
        description={
          language === 'de'
            ? 'Entdecken Sie die schönsten Städte und Orte Bayerns — von Alpenstädten über historische Städte bis hin zu malerischen Seen.'
            : 'Discover Bavaria\'s most beautiful cities and towns — from Alpine villages to historic cities and scenic lakeside destinations.'
        }
        url="/destinations"
        locale={language === 'de' ? 'de_DE' : 'en_US'}
      />
      {structuredData && (
        <Helmet>
          <script type="application/ld+json">
            {JSON.stringify(structuredData)}
          </script>
        </Helmet>
      )}

      {/* Hero */}
      <section className="relative bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
        <div className="container-wide text-center">
          <p className="text-sm font-medium text-primary uppercase tracking-widest mb-3">
            {language === 'de' ? 'Bayern Entdecken' : 'Explore Bavaria'}
          </p>
          <h1 className="mb-4">
            {language === 'de' ? 'Reiseziele' : 'Destinations'}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
            {language === 'de'
              ? 'Von den Gipfeln der Alpen bis zu den Weinbergen Frankens — entdecken Sie Bayerns vielfältigste Orte.'
              : 'From Alpine peaks to Franconian vineyards — discover Bavaria\'s most diverse and captivating places.'}
          </p>
          <Button
            variant={showMap ? 'default' : 'outline'}
            onClick={() => setShowMap(!showMap)}
            className="gap-2"
          >
            <Map className="h-4 w-4" />
            {showMap
              ? (language === 'de' ? 'Karte ausblenden' : 'Hide Map')
              : (language === 'de' ? 'Karte anzeigen' : 'Show Map')
            }
          </Button>
        </div>
      </section>

      {/* Interactive Map */}
      {showMap && destinations && (
        <section className="py-6">
          <div className="container-wide">
            <DestinationMap
              destinations={destinations as any}
              language={language}
            />
          </div>
        </section>
      )}

      {/* Category Sections */}
      {categories?.map((category, index) => {
        const categoryDestinations = getDestinationsByCategory(category.id);
        if (categoryDestinations.length === 0) return null;

        const IconComp = iconMap[category.icon || ''] || MapPin;
        const isAlt = index % 2 === 1;
        const name = language === 'de' ? category.name_de : category.name_en;
        const description = language === 'de' ? category.description_de : category.description_en;

        return (
          <section
            key={category.id}
            id={category.slug}
            className={`py-12 md:py-16 ${isAlt ? 'section-alt' : ''}`}
          >
            <div className="container-wide">
              {/* Section Header */}
              <div className="flex items-start gap-3 mb-3">
                <div className="p-2 rounded-lg bg-primary/10 text-primary mt-0.5">
                  <IconComp className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-xl md:text-2xl">{name}</h2>
                </div>
              </div>
              {description && (
                <p className="text-muted-foreground mb-8 max-w-3xl ml-12">
                  {description}
                </p>
              )}

              {/* Destination Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {categoryDestinations.slice(0, 6).map((dest) => {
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
                      {/* Image */}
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
                            <IconComp className="h-12 w-12 text-primary/30" />
                          </div>
                        )}
                        {dest.is_featured && (
                          <span className="absolute top-3 left-3 px-2 py-0.5 text-xs font-medium bg-primary text-primary-foreground rounded-full">
                            {language === 'de' ? 'Empfohlen' : 'Featured'}
                          </span>
                        )}
                      </div>

                      {/* Content */}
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
                            {dest.region}
                          </p>
                        )}
                        {teaser && (
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {teaser}
                          </p>
                        )}
                      </div>
                    </Link>
                  );
                })}
              </div>

              {/* View All Link */}
              {categoryDestinations.length > 6 && (
                <div className="mt-6 text-center">
                  <Link
                    to={`/destinations/category/${category.slug}`}
                    className="text-sm font-medium text-primary hover:underline inline-flex items-center gap-1"
                  >
                    {language === 'de' ? `Alle ${name} ansehen` : `View all ${name}`}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}
            </div>
          </section>
        );
      })}

      <ScrollToTopButton />
    </Layout>
  );
};

export default Destinations;
