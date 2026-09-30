import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { useLanguage } from '@/contexts/LanguageContext';
import { MakersByRegionGrid } from '@/components/MakersByRegionGrid';
import Destinations from './Destinations';
import { cn } from '@/lib/utils';

type Tab = 'makers' | 'destinations';

const Regions = () => {
  const { language } = useLanguage();
  const [tab, setTab] = useState<Tab>('makers');

  return (
    <Layout>
      <SEO
        title={language === 'de' ? 'Regionen' : 'Regions'}
        description={
          language === 'de'
            ? 'Erkunden Sie Bayerns sechs Regionen — Macher und Reiseziele.'
            : "Explore Bavaria's six regions — makers and destinations."
        }
        url="/regions"
        locale={language === 'de' ? 'de_DE' : 'en_US'}
      />
      <BreadcrumbJsonLd
        items={[
          { name: language === 'de' ? 'Startseite' : 'Home', path: '/' },
          { name: language === 'de' ? 'Regionen' : 'Regions', path: '/regions' },
        ]}
      />

      <section className="bg-gradient-to-b from-primary/5 to-background py-14 md:py-20">
        <div className="container-wide text-center">
          <p className="text-sm font-medium text-primary uppercase tracking-widest mb-3">
            {language === 'de' ? 'Bayern entdecken' : 'Explore Bavaria'}
          </p>
          <h1 className="mb-4 font-display text-3xl md:text-5xl font-semibold">
            {language === 'de' ? 'Regionen' : 'Regions'}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {language === 'de'
              ? 'Entdecken Sie die Orte — und die Macher, die hier zuhause sind.'
              : 'Discover the places — and the makers who call them home.'}
          </p>

          <div className="mt-8 inline-flex border border-border bg-card rounded-full p-1">
            {(['makers', 'destinations'] as Tab[]).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                type="button"
                aria-pressed={tab === t}
                className={cn(
                  'px-5 py-2 text-sm font-medium rounded-full transition-colors',
                  tab === t
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {t === 'makers'
                  ? language === 'de' ? 'Macher nach Region' : 'Makers by Region'
                  : language === 'de' ? 'Reiseziele' : 'Destinations'}
              </button>
            ))}
          </div>
        </div>
      </section>

      {tab === 'makers' ? (
        <section className="py-12 md:py-16">
          <div className="container-wide">
            <MakersByRegionGrid basePath="/makers" />
          </div>
        </section>
      ) : (
        <Destinations embedded />
      )}
    </Layout>
  );
};

export default Regions;
