import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useFeaturedBrands } from '@/hooks/useBrands';

export function FeaturedBrands() {
  const { t, language } = useLanguage();
  const { data: brands, isLoading } = useFeaturedBrands();

  if (isLoading) {
    return (
      <section className="bavarian-pattern-strong py-16 md:py-20">
        <div className="container-wide flex justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </section>
    );
  }

  const featuredBrands = brands?.slice(0, 4) || [];

  if (featuredBrands.length === 0) {
    return null;
  }

  return (
    <section className="bavarian-pattern-strong py-16 md:py-20">
      <div className="container-wide">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-2">
              {t('brands.title')}
            </h2>
            <p className="text-muted-foreground">
              {t('brands.subtitle')}
            </p>
          </div>
          <Button asChild variant="ghost" className="gap-2 self-start md:self-auto">
            <Link to="/brands">
              {t('common.viewAll')}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-4 md:gap-6">
          {featuredBrands.map((brand, index) => {
            const description = language === 'de' ? brand.description_de : brand.description_en;
            
            return (
              <Link
                key={brand.id}
                to={`/brands/${brand.slug}`}
                className="group relative overflow-hidden rounded-2xl bg-card card-hover animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Cover Image */}
                <div className="relative h-48 md:h-56 overflow-hidden">
                  {brand.cover_image_url && (
                    <img
                      src={brand.cover_image_url}
                      alt={brand.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
                  
                  {brand.is_featured && (
                    <span className="absolute top-3 right-3 px-2 py-1 text-xs font-medium bg-gold text-charcoal rounded-md">
                      Featured
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="relative p-6 -mt-12">
                  {/* Logo */}
                  <div className="w-16 h-16 rounded-xl bg-background shadow-elevated overflow-hidden mb-4">
                    {brand.logo_url && (
                      <img
                        src={brand.logo_url}
                        alt={`${brand.name} logo`}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>

                  <h3 className="font-display text-xl font-semibold mb-1 group-hover:text-primary transition-colors">
                    {brand.name}
                  </h3>
                  
                  {brand.region && (
                    <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
                      <MapPin className="h-3.5 w-3.5" />
                      {brand.region}
                    </div>
                  )}

                  {description && (
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {description}
                    </p>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
