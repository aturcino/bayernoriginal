import { Link } from 'react-router-dom';
import { ArrowRight, Gift, Hammer, MapPin } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCategories } from '@/hooks/useCategories';
import { useFeaturedBrands } from '@/hooks/useBrands';
import { useDestinations } from '@/hooks/useDestinations';
import { getDestinationImage } from '@/data/destinationImages';
import { trackEvent } from '@/lib/analytics';

export function StartHereSection() {
  const { language } = useLanguage();
  const { data: categories } = useCategories();
  const { data: makers } = useFeaturedBrands();
  const { data: destinations } = useDestinations();

  const foodCategory = categories?.find((category) => {
    const searchable = `${category.slug} ${category.name_en} ${category.name_de}`.toLowerCase();
    return searchable.includes('food') || searchable.includes('essen') || searchable.includes('drink');
  });
  const featuredMaker = makers?.find((maker) => maker.cover_image_url);
  const featuredDestination = destinations?.find((destination) =>
    Boolean(destination.image_url || getDestinationImage(destination.slug)),
  );

  const items = [
    {
      title: language === 'de' ? 'Macher finden' : 'Find a Maker',
      description: language === 'de'
        ? 'Unabhängige Betriebe, Handwerker und Produzenten, ausgewählt von BayernOriginal.'
        : 'Discover independent businesses, craftspeople and producers selected by BayernOriginal.',
      cta: language === 'de' ? 'Macher entdecken' : 'Explore Makers',
      href: '/makers',
      image: featuredMaker?.cover_image_url,
      icon: Hammer,
      contentType: 'maker' as const,
      contentId: 'all-makers',
    },
    {
      title: language === 'de' ? 'Ein bayerisches Geschenk finden' : 'Find a Bavarian Gift',
      description: language === 'de'
        ? 'Authentische Produkte, die man gern mitbringt — von unabhängigen bayerischen Machern.'
        : 'Discover authentic products worth bringing home — from independent Bavarian makers.',
      cta: language === 'de' ? 'Geschenke entdecken' : 'Explore Gifts',
      href: '/gifts',
      image: foodCategory?.image_url,
      icon: Gift,
      contentType: 'product' as const,
      contentId: 'gifts',
    },
    {
      title: language === 'de' ? 'Bayern erkunden' : 'Explore Bavaria',
      description: language === 'de'
        ? 'Orte entdecken — durch die Macher, Produkte und Geschichten, die sie besonders machen.'
        : 'Discover places through the makers, products and stories that make them special.',
      cta: language === 'de' ? 'Orte entdecken' : 'Explore Places',
      href: '/destinations',
      image: featuredDestination
        ? featuredDestination.image_url || getDestinationImage(featuredDestination.slug)
        : undefined,
      icon: MapPin,
      contentType: 'destination' as const,
      contentId: 'all-destinations',
    },
  ];

  return (
    <section className="bg-secondary py-10 md:py-14" aria-labelledby="start-here-title">
      <div className="container-wide">
        <div className="mb-6 md:mb-8">
          <h2 id="start-here-title" className="font-display text-2xl font-semibold md:text-3xl">
            {language === 'de' ? 'Wonach suchen Sie?' : 'What are you looking for?'}
          </h2>
          <p className="mt-2 text-muted-foreground">
            {language === 'de' ? 'Entdecken Sie Bayern auf Ihre Art.' : 'Discover Bavaria your way.'}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                to={item.href}
                onClick={() => trackEvent({ name: 'discovery_select', params: { surface: 'start_here', content_type: item.contentType, content_id: item.contentId, destination_path: item.href } })}
                data-analytics-event="discovery_select"
                data-analytics-content-id={item.contentId}
                className="group relative min-h-52 overflow-hidden border border-border bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                aria-label={`${item.title}: ${item.description}`}
              >
                {item.image && (
                  <img
                    src={item.image}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/55 to-charcoal/15" />
                <div className="relative flex min-h-52 flex-col justify-end p-5 text-primary-foreground md:p-6">
                  <Icon className="mb-4 h-5 w-5" aria-hidden="true" />
                  <h3 className="font-display text-xl font-semibold md:text-2xl">{item.title}</h3>
                  <p className="mt-2 text-sm text-primary-foreground/80">{item.description}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">
                    {item.cta}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}