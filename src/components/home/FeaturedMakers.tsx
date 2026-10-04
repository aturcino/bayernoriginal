import { Place, localizePlace } from '@/components/Place';
import { Link } from 'react-router-dom';
import { ArrowRight, Loader2, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useFeaturedBrands } from '@/hooks/useBrands';

export function FeaturedMakers() {
  const { t, language } = useLanguage();
  const { data: brands, isLoading } = useFeaturedBrands();

  if (isLoading) {
    return (
      <section className="py-10 md:py-20 bg-card">
        <div className="container-wide flex justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </section>
    );
  }

  const makers = brands?.slice(1, 7) || [];
  if (makers.length === 0) return null;

  return (
    <section className="py-10 md:py-20 bg-card">
      <div className="container-wide">
        <div className="flex items-end justify-between mb-6 md:mb-12 gap-2">
          <div>
            <h2 className="font-display text-2xl md:text-4xl font-semibold mb-1 md:mb-2">
              {language === 'de' ? 'Die Macher kennenlernen' : 'Meet the Makers'}
            </h2>
            <p className="text-muted-foreground text-sm md:text-base">
              {t('featured.subtitle')}
            </p>
          </div>
          <Button asChild variant="ghost" size="sm" className="gap-1 md:gap-2 text-xs md:text-sm px-2 md:px-4 shrink-0">
            <Link to="/makers">
              <span className="hidden sm:inline">{language === 'de' ? 'Alle Macher entdecken' : 'Explore all makers'}</span>
              <span className="sm:hidden">All</span>
              <ArrowRight className="h-3 w-3 md:h-4 md:w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          {makers.map((brand, index) => {
            const description = language === 'de' ? brand.description_de : brand.description_en;

            return (
              <Link
                key={brand.id}
                to={`/brands/${brand.slug}`}
                className="group block animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative aspect-[4/5] md:aspect-[4/3] overflow-hidden bg-muted mb-3 md:mb-4 border border-border">
                  {brand.cover_image_url ? (
                    <img
                      src={brand.cover_image_url}
                      alt={brand.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-secondary">
                      {brand.logo_url ? (
                        <img
                          src={brand.logo_url}
                          alt={`${brand.name} logo`}
                          className="max-w-[55%] max-h-[55%] object-contain"
                        />
                      ) : (
                        <span className="font-display text-4xl text-muted-foreground/50 tracking-tight">
                          B+O
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="space-y-1.5">
                  {brand.region && (
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      <span><Place>{brand.region}</Place></span>
                    </div>
                  )}

                  <h3 className="font-display text-base md:text-xl font-semibold leading-tight group-hover:text-primary transition-colors">
                    {brand.name}
                  </h3>

                  {(brand as { brand_categories?: { categories?: { name_en: string; name_de: string } }[] }).brand_categories?.[0]?.categories && (
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">
                      {language === 'de'
                        ? (brand as any).brand_categories[0].categories.name_de
                        : (brand as any).brand_categories[0].categories.name_en}
                    </p>
                  )}
                  {description && (
                    <p className="hidden md:block text-sm text-muted-foreground line-clamp-2">
                      {description}
                    </p>
                  )}
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                    {language === 'de' ? 'Macher entdecken' : 'Discover Maker'} <ArrowRight className="h-3.5 w-3.5" />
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
