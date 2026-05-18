import { useLanguage } from '@/contexts/LanguageContext';
import { MakersByRegionGrid } from '@/components/MakersByRegionGrid';

export function DestinationsShowcase() {
  const { t } = useLanguage();

  return (
    <section className="py-12 md:py-24 bg-background">
      <div className="container-wide">
        <div className="text-center mb-8 md:mb-14 max-w-3xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold mb-3 md:mb-5 text-foreground">
            {t('destinations.title')}
          </h2>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
            {t('destinations.subtitle')}
          </p>
        </div>

        <MakersByRegionGrid basePath="/makers" />
      </div>
    </section>
  );
}
