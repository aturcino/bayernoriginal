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

      <section className="bg-primary text-primary-foreground">
        <div className="container-wide py-20 md:py-28"><div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.2em] opacity-80 mb-4">BayernOriginal</p>
          <h1 className="font-display text-4xl md:text-6xl font-semibold leading-tight mb-6">
            {de ? 'Macher und Marken aus Bayern.' : 'Makers and brands from Bavaria.'}
          </h1>
          <p className="text-lg opacity-90 mb-8">
            {de ? 'Nur Produzenten, die in Bayern zu Hause sind. Ausgewählt, mit ihren Geschichten.' : 'Only producers who are at home in Bavaria. Selected, with their stories.'}
          </p>
          <Link to="/makers" className="inline-flex items-center gap-2 bg-background text-foreground px-6 py-3 text-sm font-medium hover:bg-background/90 transition-colors">
            {de ? 'Alle Macher ansehen' : 'See all makers'} <ArrowRight className="h-4 w-4" />
          </Link>
        </div></div>
      </section>

      <section className="container-wide py-16 md:py-20">
        <h2 className="font-display text-2xl md:text-3xl font-semibold mb-8">{de ? 'Kategorien' : 'Categories'}</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {MAIN_CATEGORY_SLUGS.map((slug) => (
            <Link key={slug} to={`/makers?category=${slug}`} className="group border border-border p-6 md:p-8 hover:border-primary transition-colors">
              <h3 className="font-display text-lg md:text-xl font-semibold group-hover:text-primary transition-colors">{categoryLabel(slug, language)}</h3>
              <p className="text-sm text-muted-foreground mt-2">{count(slug)} {de ? 'Macher' : 'makers'}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-muted/40">
        <div className="container-wide py-16 md:py-20">
          <div className="flex items-end justify-between mb-8">
            <h2 className="font-display text-2xl md:text-3xl font-semibold">{de ? 'Ausgewählte Macher' : 'Selected makers'}</h2>
            <Link to="/makers" className="text-sm text-primary font-medium">{de ? 'Alle' : 'All'} →</Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10">
            {selected.map((m) => <MakerCard key={m.id} maker={m} />)}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
