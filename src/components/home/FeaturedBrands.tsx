import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { brands } from '@/data/mockData';

export function FeaturedBrands() {
  const { t, language } = useLanguage();
  const featuredBrands = brands.filter(b => b.featured).slice(0, 4);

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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredBrands.map((brand, index) => (
            <Link
              key={brand.id}
              to={`/brands/${brand.id}`}
              className="group relative overflow-hidden rounded-2xl bg-card card-hover animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Cover Image */}
              <div className="relative h-48 md:h-56 overflow-hidden">
                <img
                  src={brand.coverImage}
                  alt={brand.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
              </div>

              {/* Content */}
              <div className="relative p-6 -mt-12">
                {/* Logo */}
                <div className="w-16 h-16 rounded-xl bg-background shadow-elevated overflow-hidden mb-4">
                  <img
                    src={brand.logo}
                    alt={`${brand.name} logo`}
                    className="w-full h-full object-cover"
                  />
                </div>

                <h3 className="font-display text-xl font-semibold mb-1 group-hover:text-primary transition-colors">
                  {brand.name}
                </h3>
                
                <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
                  <MapPin className="h-3.5 w-3.5" />
                  {brand.region}
                </div>

                <p className="text-sm text-muted-foreground line-clamp-2">
                  {brand.description[language]}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
