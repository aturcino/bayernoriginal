import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { MakerCard } from '@/components/makers/MakerCard';
import { useLanguage } from '@/contexts/LanguageContext';
import { useBrands } from '@/hooks/useBrands';
import { MAIN_CATEGORY_SLUGS, categoryLabel } from '@/lib/makerCategories';

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': 'https://www.bayernoriginal.de/#website', url: 'https://www.bayernoriginal.de', name: 'BayernOriginal', inLanguage: ['en', 'de'] },
    { '@type': 'Organization', '@id': 'https://www.bayernoriginal.de/#organization', name: 'BayernOriginal', url: 'https://www.bayernoriginal.de' },
  ],
};

const Index = () => {
  const { language } = useLanguage();
  const de = language === 'de';
  const { data: makers } = useBrands();
  const all = makers || [];
  const hasLogo = (u: string | null) => !!u && !u.includes('bo-placeholder');
  const selected = [...all]
    .sort((a, b) => Number(!!b.cover_image_url) - Number(!!a.cover_image_url) || Number(b.is_featured) - Number(a.is_featured) || Number(hasLogo(b.logo_url)) - Number(hasLogo(a.logo_url)))
    .slice(0, 8);
  const count = (slug: string) => all.filter((m) => m.brand_categories?.some((bc) => bc.categories?.slug === slug)).length;

  return (
    <Layout>
      <SEO
        title={de ? 'Macher und Marken aus Bayern' : 'Makers and brands from Bavaria'}
        description={de ? 'Eine kuratierte Auswahl an Produzenten und Marken aus Bayern: Essen & Trinken, Tracht & Mode, Schönheit & Pflege, Wohnen & Handwerk.' : 'A curated selection of producers and brands from Bavaria: food & drink, tracht & fashion, beauty & care, home & craft.'}
        url="/"
        locale={de ? 'de_DE' : 'en_US'}
      />
      <Helmet><script type="application/ld+json">{JSON.stringify(structuredData)}</script></Helmet>

      <section className="container-wide pt-8 md:pt-12 pb-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {MAIN_CATEGORY_SLUGS.map((slug) => (
            <Link key={slug} to={`/makers?category=${slug}`} className="group border border-border px-5 py-4 md:py-5 hover:border-primary transition-colors flex items-baseline justify-between gap-2">
              <h2 className="font-display text-base md:text-lg font-semibold group-hover:text-primary transition-colors">{categoryLabel(slug, language)}</h2>
              <span className="text-xs text-muted-foreground tabular-nums">{count(slug)}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-wide pb-16 md:pb-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10">
          {selected.map((m) => <MakerCard key={m.id} maker={m} />)}
        </div>
        <div className="mt-12 flex justify-center">
          <Link to="/makers" className="inline-flex items-center gap-2 border border-border px-6 py-3 text-sm font-medium hover:border-primary hover:text-primary transition-colors">
            {de ? 'Alle Macher ansehen' : 'See all makers'} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
