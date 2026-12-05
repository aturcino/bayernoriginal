import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { MakerCard } from '@/components/makers/MakerCard';
import { useLanguage } from '@/contexts/LanguageContext';
import { useBrands } from '@/hooks/useBrands';
import { REGIONS } from '@/data/regions';
import { MAIN_CATEGORY_SLUGS, SUBCATEGORIES, categoryLabel } from '@/lib/makerCategories';
import { cn } from '@/lib/utils';

const Chip = ({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) => (
  <button type="button" onClick={onClick} aria-pressed={active}
    className={cn('px-4 py-2 text-sm border transition-colors', active ? 'bg-primary text-primary-foreground border-primary' : 'border-border hover:border-primary')}>
    {children}
  </button>
);

const Brands = () => {
  const { language } = useLanguage();
  const de = language === 'de';
  const [params, setParams] = useSearchParams();
  const category = params.get('category') || '';
  const sub = params.get('sub') || '';
  const region = params.get('region') || '';
  const { data: makers, isLoading } = useBrands();

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    if (key === 'category') next.delete('sub');
    setParams(next, { replace: true });
  };

  const has = (m: NonNullable<typeof makers>[number], slug: string) => m.brand_categories?.some((bc) => bc.categories?.slug === slug);
  const filtered = useMemo(() => (makers || [])
    .filter((m) => (!category || has(m, category)) && (!sub || has(m, sub)) && (!region || (m as { region_key?: string }).region_key === region))
    .sort((a, b) => a.name.localeCompare(b.name)), [makers, category, sub, region]);

  const usedRegions = REGIONS.filter((r) => (makers || []).some((m) => (m as { region_key?: string }).region_key === r.key));
  const title = category ? categoryLabel(category, language) : de ? 'Alle Macher' : 'All makers';

  return (
    <Layout>
      <SEO title={`${title} | ${de ? 'Macher aus Bayern' : 'Makers from Bavaria'}`}
        description={de ? 'Produzenten und Marken aus Bayern, nach Kategorie und Region.' : 'Producers and brands from Bavaria, by category and region.'}
        url="/makers" locale={de ? 'de_DE' : 'en_US'} />
      <BreadcrumbJsonLd items={[{ name: de ? 'Startseite' : 'Home', path: '/' }, { name: de ? 'Macher' : 'Makers', path: '/makers' }]} />
      <div className="container-wide py-12 md:py-16">
        <h1 className="font-display text-3xl md:text-5xl font-semibold mb-3">{title}</h1>
        <p className="text-muted-foreground mb-8">{de ? 'Nur Macher und Marken aus Bayern.' : 'Only makers and brands from Bavaria.'}</p>

        <div className="flex flex-wrap gap-2 mb-3" role="group" aria-label={de ? 'Kategorie' : 'Category'}>
          <Chip active={!category} onClick={() => set('category', '')}>{de ? 'Alle' : 'All'}</Chip>
          {MAIN_CATEGORY_SLUGS.map((s) => <Chip key={s} active={category === s} onClick={() => set('category', s)}>{categoryLabel(s, language)}</Chip>)}
        </div>
        {category && SUBCATEGORIES[category] && (
          <div className="flex flex-wrap gap-2 mb-3 pl-2 border-l-2 border-primary" role="group" aria-label={de ? 'Unterkategorie' : 'Subcategory'}>
            {SUBCATEGORIES[category].map((s) => <Chip key={s} active={sub === s} onClick={() => set('sub', sub === s ? '' : s)}>{categoryLabel(s, language)}</Chip>)}
          </div>
        )}
        {usedRegions.length > 0 && (
          <div className="mb-10">
            <label htmlFor="region" className="sr-only">{de ? 'Region' : 'Region'}</label>
            <select id="region" value={region} onChange={(e) => set('region', e.target.value)} className="border border-border bg-background px-3 py-2 text-sm">
              <option value="">{de ? 'Alle Regionen' : 'All regions'}</option>
              {usedRegions.map((r) => <option key={r.key} value={r.key}>{de ? r.nameDe : r.nameEn}</option>)}
            </select>
          </div>
        )}

        {isLoading ? (
          <div className="flex justify-center py-16"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div>
        ) : filtered.length === 0 ? (
          <p className="py-16 text-center text-muted-foreground">{de ? 'Noch keine Macher in dieser Auswahl.' : 'No makers in this selection yet.'}</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10">
            {filtered.map((m) => <MakerCard key={m.id} maker={m} />)}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Brands;
