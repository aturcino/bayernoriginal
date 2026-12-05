import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { MapPin, Loader2, ArrowLeft } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { MakerCard } from '@/components/makers/MakerCard';
import { localizePlace } from '@/components/Place';
import { useLanguage } from '@/contexts/LanguageContext';
import { useBrand, useBrands } from '@/hooks/useBrands';
import { trackEvent } from '@/lib/analytics';
import { recordView } from '@/lib/views';
import { MAIN_CATEGORY_SLUGS, categoryLabel } from '@/lib/makerCategories';

const BrandDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { language } = useLanguage();
  const de = language === 'de';
  const { data: brand, isLoading } = useBrand(id || '');
  const { data: allMakers } = useBrands();

  useEffect(() => {
    if (!brand?.id) return;
    recordView('maker', brand.id);
    trackEvent({ name: 'maker_view', params: { maker_id: brand.id, maker_name: brand.name, source_page: window.location.pathname } });
  }, [brand?.id, brand?.name]);

  if (isLoading) return <Layout><div className="container-wide py-16 flex justify-center"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div></Layout>;
  if (!brand) return (
    <Layout><div className="container-wide py-16 text-center">
      <h1 className="font-display text-2xl font-semibold mb-4">{de ? 'Macher nicht gefunden' : 'Maker not found'}</h1>
      <Link to="/makers" className="text-primary">{de ? 'Zurück zu den Machern' : 'Back to makers'}</Link>
    </div></Layout>
  );

  const b = brand as typeof brand & { town?: string | null };
  const description = de ? brand.description_de || brand.description_en : brand.description_en || brand.description_de;
  const story = de ? brand.story_de || brand.story_en : brand.story_en || brand.story_de;
  const cat = brand.brand_categories?.map((bc) => bc.categories?.slug).find((s) => (MAIN_CATEGORY_SLUGS as readonly string[]).includes(s));
  const place = localizePlace(b.town && !brand.region?.includes(b.town) ? [b.town, brand.region].filter(Boolean).join(', ') : brand.region || b.town, language);
  const more = cat ? (allMakers || []).filter((m) => m.id !== brand.id && m.brand_categories?.some((bc) => bc.categories?.slug === cat)).slice(0, 4) : [];
  const url = `https://www.bayernoriginal.de/brands/${brand.slug}`;

  return (
    <Layout>
      <SEO title={`${brand.name} | ${de ? 'Macher aus Bayern' : 'Maker from Bavaria'}`}
        description={description || (de ? `${brand.name}, ein Macher aus Bayern.` : `${brand.name}, a maker from Bavaria.`)}
        image={brand.cover_image_url || undefined} url={`/brands/${brand.slug}`} locale={de ? 'de_DE' : 'en_US'} />
      <Helmet><script type="application/ld+json">{JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', name: brand.name, url, logo: brand.logo_url || undefined, image: brand.cover_image_url || undefined, address: { '@type': 'PostalAddress', addressLocality: b.town || undefined, addressRegion: 'Bayern', addressCountry: 'DE' } })}</script></Helmet>
      <BreadcrumbJsonLd items={[{ name: de ? 'Startseite' : 'Home', path: '/' }, { name: de ? 'Macher' : 'Makers', path: '/makers' }, { name: brand.name, path: `/brands/${brand.slug}` }]} />

      {brand.cover_image_url && (
        <div className="h-[40vh] md:h-[55vh] bg-muted overflow-hidden">
          <img src={brand.cover_image_url} alt={brand.name} className="w-full h-full object-cover" />
        </div>
      )}
      <article className="container-wide py-10 md:py-14 max-w-3xl">
        <Link to="/makers" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mb-8"><ArrowLeft className="h-4 w-4" />{de ? 'Alle Macher' : 'All makers'}</Link>
        <div className="flex items-center gap-5 mb-6">
          {brand.logo_url && !brand.logo_url.includes('bo-placeholder') && (
            <div className="h-20 w-20 shrink-0 border border-border bg-background flex items-center justify-center p-2">
              <img src={brand.logo_url} alt={`${brand.name} Logo`} className="max-h-full max-w-full object-contain" />
            </div>
          )}
          <div>
            {cat && <Link to={`/makers?category=${cat}`} className="text-xs uppercase tracking-wider text-primary">{categoryLabel(cat, language)}</Link>}
            <h1 className="font-display text-3xl md:text-5xl font-semibold leading-tight">{brand.name}</h1>
            {place && <p className="text-muted-foreground flex items-center gap-1 mt-2"><MapPin className="h-4 w-4" />{place}</p>}
          </div>
        </div>
        {description && <p className="text-lg leading-relaxed mb-6">{description}</p>}
        {story && story !== description && (
          <div className="space-y-4 text-foreground/85 leading-relaxed">
            {story.split(/\n\s*\n/).map((p, i) => <p key={i}>{p}</p>)}
          </div>
        )}
      </article>

      {more.length > 0 && (
        <section className="bg-muted/40">
          <div className="container-wide py-14">
            <h2 className="font-display text-2xl font-semibold mb-8">{de ? `Mehr aus ${categoryLabel(cat!, language)}` : `More in ${categoryLabel(cat!, language)}`}</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10">{more.map((m) => <MakerCard key={m.id} maker={m} />)}</div>
          </div>
        </section>
      )}
    </Layout>
  );
};

export default BrandDetail;
