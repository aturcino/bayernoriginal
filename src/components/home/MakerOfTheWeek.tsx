import { Place, localizePlace } from '@/components/Place';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useFeaturedBrands } from '@/hooks/useBrands';

export function MakerOfTheWeek() {
  const { t, language } = useLanguage();
  const { data: brands } = useFeaturedBrands();

  const maker = brands?.[0];
  if (!maker) return null;

  const description = language === 'de' ? maker.description_de : maker.description_en;

  return (
    <section className="py-12 md:py-24 bg-background">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-center">
          {/* Image */}
          <div className="lg:col-span-3 relative aspect-[4/3] overflow-hidden border border-border bg-muted">
            {maker.cover_image_url && (
              <img
                src={maker.cover_image_url}
                alt={maker.name}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            )}
          </div>

          {/* Text */}
          <div className="lg:col-span-2">
            <span className="inline-block text-xs uppercase tracking-[0.2em] font-semibold text-primary mb-4">
              {t('maker.weekLabel')}
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.05] mb-4 tracking-tight">
              {maker.name}
            </h2>
            {maker.region && (
              <span className="badge-region mb-5"><Place>{maker.region}</Place></span>
            )}
            {description && (
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-6 line-clamp-4">
                {description}
              </p>
            )}
            <Link
              to={`/brands/${maker.slug}`}
              className="inline-flex items-center gap-2 text-base font-medium text-primary hover:gap-3 transition-all"
            >
              {t('maker.meet')}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
