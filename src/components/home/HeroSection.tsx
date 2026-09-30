import { Link } from 'react-router-dom';
import { ArrowRight, Gift, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import heroImage from '@/assets/hero-products.jpg';
import { trackEvent } from '@/lib/analytics';

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden min-h-[85vh] flex items-center">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Bavarian artisans and craftspeople"
          className="w-full h-full object-cover"
          fetchPriority="high"
          loading="eager"
        />
        {/* Warm dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/65 to-charcoal/30" />
      </div>

      <div className="relative container-wide py-10 md:py-32">
        <div className="max-w-3xl">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-semibold leading-[1.05] mb-6 md:mb-8 text-background animate-fade-in-up tracking-tight">
            {t('hero.title')}
          </h1>

          <p className="text-lg md:text-xl text-background/85 mb-8 md:mb-10 max-w-2xl leading-relaxed font-body animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            {t('hero.subtitle')}
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <Button asChild size="lg" className="gap-2 text-base px-7 py-6 bg-primary hover:bg-alpine-green-dark text-primary-foreground rounded-sm">
              <Link
                to="/makers"
                onClick={() => trackEvent({ name: 'discovery_select', params: { surface: 'hero', content_type: 'maker', content_id: 'all-makers', destination_path: '/makers' } })}
                data-analytics-event="discovery_select"
              >
                {t('hero.cta')}
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-base px-7 py-6 bg-transparent border-background/60 text-background hover:bg-background hover:text-foreground rounded-sm">
              <Link
                to="/destinations"
                onClick={() => trackEvent({ name: 'discovery_select', params: { surface: 'hero', content_type: 'destination', content_id: 'all-destinations', destination_path: '/destinations' } })}
                data-analytics-event="discovery_select"
              >
                {t('hero.cta.destinations')}
                <MapPin className="h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-base px-7 py-6 bg-transparent border-background/60 text-background hover:bg-background hover:text-foreground rounded-sm">
              <Link
                to="/products"
                onClick={() => trackEvent({ name: 'discovery_select', params: { surface: 'hero', content_type: 'product', content_id: 'all-products', destination_path: '/products' } })}
                data-analytics-event="discovery_select"
              >
                {t('hero.cta.gifts')}
                <Gift className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
