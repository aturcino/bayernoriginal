import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Loader2 } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { MakerCard } from '@/components/makers/MakerCard';
import { useLanguage } from '@/contexts/LanguageContext';
import { useBrands, type BrandWithCategories } from '@/hooks/useBrands';
import { MAIN_CATEGORY_SLUGS, SUBCATEGORIES, categoryLabel } from '@/lib/makerCategories';
import { ADMIN_REGIONS } from '@/lib/adminRegions';
import { parseMakerSort, sortMakers } from '@/lib/makerSorting';
import { cn } from '@/lib/utils';

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': 'https://www.bayernoriginal.de/#website', url: 'https://www.bayernoriginal.de', name: 'BayernOriginal', inLanguage: ['en', 'de'] },
    { '@type': 'Organization', '@id': 'https://www.bayernoriginal.de/#organization', name: 'BayernOriginal', url: 'https://www.bayernoriginal.de' },
  ],
};

const Chip = ({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) => (
  <button type="button" onClick={onClick} aria-pressed={active}
    className={cn('px-3.5 py-1.5 text-sm border whitespace-nowrap transition-colors', active ? 'bg-primary text-primary-foreground border-primary' : 'border-border bg-background hover:border-primary')}>
    {children}
  </button>
);

type Maker = BrandWithCategories & { town?: string | null; admin_region?: string | null };
const has = (m: Maker, slug: string) => m.brand_categories?.some((bc) => bc.categories?.slug === slug);
const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

const Index = () => {
  const { language } = useLanguage();
  const de = language === 'de';
  const [params, setParams] = useSearchParams();
  const category = params.get('category') || '';
  const sub = params.get('sub') || '';
  const region = params.get('region') || '';
  const q = params.get('q') || '';
  const sort = parseMakerSort(params.get('sort'));
  const { data, isLoading } = useBrands();
  const makers = (data || []) as Maker[];

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    if (key === 'category') next.delete('sub');
    setParams(next, { replace: true });
  };

  const filtered = useMemo(() => {
    const nq = norm(q.trim());
    const visible = makers
      .filter((m) => (!category || has(m, category)) && (!sub || has(m, sub)) && (!region || m.admin_region === region))
      .filter((m) => !nq || norm([m.name, m.town, m.description_de, m.description_en, ...(m.brand_categories || []).flatMap((bc) => [bc.categories?.name_de, bc.categories?.name_en])].filter(Boolean).join(' ')).includes(nq));
    return sortMakers(visible, sort);
  }, [makers, category, sub, region, q, sort]);

  const categories = MAIN_CATEGORY_SLUGS.filter((s) => makers.some((m) => has(m, s)));
  const regions = ADMIN_REGIONS.filter((r) => makers.some((m) => m.admin_region === r.key));
  const subs = category ? (SUBCATEGORIES[category] || []).filter((s) => makers.some((m) => has(m, s))) : [];
  const anyFilter = category || sub || region || q;

  return (
    <Layout>
      <SEO
        title={de ? 'Macher und Marken aus Bayern' : 'Makers and brands from Bavaria'}
        description={de ? 'Persönlich ausgewählte Produzenten und Marken aus Bayern, nach Kategorie und Region.' : 'Hand-picked producers and brands from Bavaria, by category and region.'}
        url="/"
        locale={de ? 'de_DE' : 'en_US'}
      />
      <Helmet><script type="application/ld+json">{JSON.stringify(structuredData)}</script></Helmet>

      <section className="container-wide pt-10 md:pt-14 pb-6">
        <h1 className="font-display text-3xl md:text-5xl font-semibold tracking-tight">
          {makers.length > 0 ? `${makers.length} ${de ? 'Macher aus Bayern.' : 'makers from Bavaria.'}` : de ? 'Macher aus Bayern.' : 'Makers from Bavaria.'}</h1>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground md:text-base">
          {de
            ? 'Handverlesene Werkstätten, Familienbetriebe und unabhängige Macher in ganz Bayern.'
            : 'Handpicked workshops, family farms, and independent artisans across Bavaria.'}
        </p>
      </section>

      <div className="sticky top-16 md:top-20 z-40 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container-wide py-3 space-y-2">
          <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label={de ? 'Kategorie' : 'Category'}>
            <Chip active={!category} onClick={() => set('category', '')}>{de ? 'Alle' : 'All'}</Chip>
            {categories.map((s) => <Chip key={s} active={category === s} onClick={() => set('category', s)}>{categoryLabel(s, language)}</Chip>)}
            {subs.map((s) => <Chip key={s} active={sub === s} onClick={() => set('sub', sub === s ? '' : s)}>↳ {categoryLabel(s, language)}</Chip>)}
          </div>
          <div className="flex items-center gap-3">
            <div className="flex min-w-0 flex-1 gap-x-4 gap-y-1 overflow-x-auto text-sm" role="group" aria-label="Region">
              {regions.map((r) => (
                <button key={r.key} type="button" aria-pressed={region === r.key} onClick={() => set('region', region === r.key ? '' : r.key)}
                  className={cn('whitespace-nowrap py-1 transition-colors', region === r.key ? 'text-primary font-medium underline underline-offset-4' : 'text-muted-foreground hover:text-primary')}>
                  {de ? r.de : r.en}
                </button>
              ))}
            </div>
            <div className="flex max-w-full shrink-0 items-center rounded-full border border-border bg-background p-0.5 font-display text-xs sm:text-sm" role="group" aria-label={de ? 'Sortierung' : 'Sort order'}>
              <button type="button" aria-pressed={sort === 'curated'} onClick={() => set('sort', 'curated')}
                className={cn('rounded-full px-2.5 py-1 transition-colors', sort === 'curated' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground')}>
                {de ? 'Empfohlen' : 'Recommended'}
              </button>
              <button type="button" aria-pressed={sort === 'alphabetical'} onClick={() => set('sort', 'alphabetical')}
                className={cn('rounded-full px-2.5 py-1 transition-colors', sort === 'alphabetical' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground')}>
                A–Z
              </button>
            </div>
          </div>
        </div>
      </div>

      <section className="container-wide py-8 md:py-10">
        {isLoading ? (
          <div className="flex justify-center py-16"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center text-muted-foreground">
            <p>{de ? 'Keine Macher in dieser Auswahl.' : 'No makers in this selection.'}</p>
            {anyFilter && <button type="button" onClick={() => setParams({}, { replace: true })} className="mt-3 text-primary underline underline-offset-4">{de ? 'Filter zurücksetzen' : 'Reset filters'}</button>}
          </div>
        ) : (
          <div className="grid auto-rows-fr grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((m, i) => <MakerCard key={m.id} maker={m} position={i + 1} />)}
          </div>
        )}
      </section>

      <section className="container-wide pb-16 md:pb-20">
        <div className="border-t border-border pt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <p className="font-display text-xl">{de ? 'Kennen Sie einen Macher aus Bayern?' : 'Know a Bavarian maker?'}</p>
          <a href="mailto:contact@bayernoriginal.de?subject=Macher-Vorschlag" className="text-primary underline underline-offset-4">contact@bayernoriginal.de</a>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
