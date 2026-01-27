import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import heroImage from '@/assets/hero-products.jpg';

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden min-h-[85vh] flex items-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Bavarian artisanal products"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/40" />
      </div>

      {/* Content */}
      <div className="relative container-wide py-24 md:py-32">
        <div className="max-w-2xl">
          <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-widest uppercase text-primary-foreground/90 bg-primary rounded-full mb-8 animate-fade-in">
            {t('hero.tagline')}
          </span>
          
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-semibold leading-[1.1] mb-8 text-background animate-fade-in-up">
            {t('hero.title')}
          </h1>
          
          <p className="text-lg md:text-xl text-background/80 mb-10 max-w-xl leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            {t('hero.subtitle')}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <Button asChild size="lg" className="gap-2 text-base px-8 py-6">
              <Link to="/products">
                {t('hero.cta')}
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-base px-8 py-6 border-background/30 text-background hover:bg-background/10 hover:text-background">
              <Link to="/brands">
                {t('hero.cta.secondary')}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
