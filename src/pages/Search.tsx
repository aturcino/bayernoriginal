import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { ArrowRight, BookOpen, Loader2, MapPin, Package, Search as SearchIcon, Store } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useBrands } from '@/hooks/useBrands';
import { useDestinations } from '@/hooks/useDestinations';
import { localizedSlug, useJournalArticles } from '@/hooks/useJournal';
import { useProducts } from '@/hooks/useProducts';
import { trackEvent } from '@/lib/analytics';

type ResultType = 'maker' | 'product' | 'destination' | 'article';

interface SearchResult {
  id: string;
  type: ResultType;
  title: string;
  description: string;
  href: string;
  image?: string | null;
  meta?: string | null;
}

const STOPWORDS = new Set(['and', 'und', 'the', 'der', 'die', 'das', 'in', 'aus', 'from', 'for', 'für']);
// Every meaningful word must appear somewhere in the item's fields ("handmade gifts munich").
// Generic gift words are ignored so they don't exclude everything.
function includesQuery(values: Array<string | null | undefined>, query: string) {
  const haystack = values.filter(Boolean).join(' ').toLocaleLowerCase();
  if (haystack.includes(query)) return true;
  const words = query.split(/\s+/).filter((w) => w.length > 1 && !STOPWORDS.has(w) && !/^(gift|gifts|geschenk|geschenke)$/.test(w));
  return words.length > 0 && words.every((w) => haystack.includes(w));
}

export default function SearchPage() {
  const { language } = useLanguage();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q')?.trim() || '';
  const normalizedQuery = query.toLocaleLowerCase();
  const inputRef = useRef<HTMLInputElement>(null);
  const trackedQueryRef = useRef<string | null>(null);
  const [localSubmission, setLocalSubmission] = useState(false);
  const { data: makers, isLoading: makersLoading } = useBrands();
  const { data: products, isLoading: productsLoading } = useProducts();
  const { data: destinations, isLoading: destinationsLoading } = useDestinations();
  const { data: articles, isLoading: articlesLoading } = useJournalArticles();
  const loading = makersLoading || productsLoading || destinationsLoading || articlesLoading;

  const results = useMemo<SearchResult[]>(() => {
    if (normalizedQuery.length < 2) return [];
    const makerResults = (makers || [])
      .filter((maker) => includesQuery([
        maker.name,
        maker.description_en,
        maker.description_de,
        maker.story_en,
        maker.story_de,
        maker.region,
        ...maker.brand_categories.flatMap((entry) => [entry.categories?.name_en, entry.categories?.name_de]),
      ], normalizedQuery))
      .map((maker) => ({
        id: maker.slug,
        type: 'maker' as const,
        title: maker.name,
        description: (language === 'de' ? maker.description_de : maker.description_en) || maker.region || '',
        href: `/brands/${maker.slug}`,
        image: maker.cover_image_url,
        meta: [(maker as { town?: string | null }).town, maker.region].filter(Boolean).join(', '),
      }));
    const productResults = (products || [])
      .filter((product) => includesQuery([
        product.name_en,
        product.name_de,
        product.description_en,
        product.description_de,
        product.brands_public?.name,
        product.categories?.name_en,
        product.categories?.name_de,
        product.region,
        product.brands_public?.region,
        ...(product.tags || []),
        ...(product.badges || []),
      ], normalizedQuery))
      .map((product) => ({
        id: product.slug,
        type: 'product' as const,
        title: language === 'de' ? product.name_de : product.name_en,
        description: (language === 'de' ? product.description_de : product.description_en) || product.brands_public?.name || '',
        href: `/products/${product.slug}`,
        image: product.image_url,
        meta: product.brands_public?.name,
      }));
    const destinationResults = (destinations || [])
      .filter((destination) => includesQuery([
        destination.name_en,
        destination.name_de,
        destination.teaser_en,
        destination.teaser_de,
        destination.content_en,
        destination.content_de,
        destination.region,
        ...(destination.highlights_en || []),
        ...(destination.highlights_de || []),
      ], normalizedQuery))
      .map((destination) => ({
        id: destination.slug,
        type: 'destination' as const,
        title: language === 'de' ? destination.name_de : destination.name_en,
        description: (language === 'de' ? destination.teaser_de : destination.teaser_en) || destination.region || '',
        href: `/destinations/${destination.slug}`,
        image: destination.image_url,
        meta: destination.region,
      }));
    const articleResults = (articles || [])
      .filter((article) => includesQuery([
        article.title_en,
        article.title_de,
        article.excerpt_en,
        article.excerpt_de,
        article.content_en,
        article.content_de,
        article.category?.name_en,
        article.category?.name_de,
      ], normalizedQuery))
      .map((article) => ({
        id: localizedSlug(article, language),
        type: 'article' as const,
        title: language === 'de' ? article.title_de : article.title_en,
        description: (language === 'de' ? article.excerpt_de : article.excerpt_en) || '',
        href: `/blog/${localizedSlug(article, language)}`,
        image: article.image_url,
      }));
    return [...makerResults, ...productResults, ...destinationResults, ...articleResults];
  }, [articles, destinations, language, makers, normalizedQuery, products]);

  useEffect(() => {
    const headerSubmission = Boolean((location.state as { trackSearchSubmit?: boolean } | null)?.trackSearchSubmit);
    if (loading || (!headerSubmission && !localSubmission) || trackedQueryRef.current === normalizedQuery) return;
    trackedQueryRef.current = normalizedQuery;
    setLocalSubmission(false);
    trackEvent({ name: 'search_submit', params: { search_term: normalizedQuery, results_count: results.length } });
    window.history.replaceState({}, document.title, window.location.href);
  }, [loading, localSubmission, location.state, normalizedQuery, results.length]);

  const labels = language === 'de'
    ? { title: 'Suche', placeholder: 'Macher, Produkte, Orte und Geschichten suchen', submit: 'Suchen', results: 'Ergebnisse', noResults: 'Keine passenden Ergebnisse gefunden.', guidance: 'Versuchen Sie einen Machernamen, einen Ort oder eine Produktkategorie.', short: 'Geben Sie mindestens zwei Zeichen ein.', loading: 'Suche wird geladen', maker: 'Macher', product: 'Produkt', destination: 'Ort', article: 'Journal', all: 'Alle', makers: 'Macher', products: 'Produkte', places: 'Orte' }
    : { title: 'Search', placeholder: 'Search makers, products, places, and stories', submit: 'Search', results: 'results', noResults: 'No matching results found.', guidance: 'Try a maker name, place, or product category.', short: 'Enter at least two characters.', loading: 'Loading search', maker: 'Maker', product: 'Product', destination: 'Place', article: 'Journal', all: 'All', makers: 'Makers', products: 'Products', places: 'Places' };

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const nextQuery = String(form.get('q') || '').trim();
    if (nextQuery.length < 2) {
      inputRef.current?.focus();
      return;
    }
    setLocalSubmission(true);
    setSearchParams({ q: nextQuery });
  }

  const tabs = [
    { type: 'all', label: labels.all }, { type: 'maker', label: labels.makers }, { type: 'product', label: labels.products },
    { type: 'destination', label: labels.places }, { type: 'article', label: labels.article },
  ] as const;
  const activeTab = (tabs.find((t) => t.type === searchParams.get('type'))?.type || 'all') as (typeof tabs)[number]['type'];
  const visibleResults = activeTab === 'all' ? results : results.filter((r) => r.type === activeTab);
  const setTab = (type: string) => {
    const next = new URLSearchParams(searchParams);
    if (type === 'all') next.delete('type'); else next.set('type', type);
    setSearchParams(next, { replace: true });
  };
  const icons = { maker: Store, product: Package, destination: MapPin, article: BookOpen };

  return (
    <Layout>
      <SEO title={labels.title} description={labels.placeholder} url="/search" noIndex />
      <section className="border-b border-border bg-secondary py-10 md:py-14">
        <div className="container-wide max-w-4xl">
          <h1 className="font-display text-3xl font-semibold md:text-5xl">{labels.title}</h1>
          <form onSubmit={submit} role="search" className="mt-6 flex gap-2">
            <label htmlFor="global-search-page" className="sr-only">{labels.placeholder}</label>
            <input
              ref={inputRef}
              id="global-search-page"
              name="q"
              type="search"
              minLength={2}
              defaultValue={query}
              placeholder={labels.placeholder}
              className="min-w-0 flex-1 border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <Button type="submit" className="min-h-11 gap-2">
              <SearchIcon className="h-4 w-4" aria-hidden="true" />
              {labels.submit}
            </Button>
          </form>
        </div>
      </section>

      <section className="bg-background py-10 md:py-14" aria-busy={loading}>
        <div className="container-wide max-w-4xl">
          <div className="sr-only" role="status" aria-live="polite">
            {loading ? labels.loading : `${results.length} ${labels.results}`}
          </div>
          {loading ? (
            <div className="flex min-h-48 items-center justify-center"><Loader2 className="h-7 w-7 animate-spin text-primary" aria-label={labels.loading} /></div>
          ) : query.length < 2 ? (
            <p className="text-muted-foreground">{labels.short}</p>
          ) : results.length === 0 ? (
            <div className="border border-border bg-card p-6">
              <h2 className="font-display text-2xl font-semibold">{labels.noResults}</h2>
              <p className="mt-2 text-muted-foreground">{labels.guidance}</p>
              <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold text-primary">
                <Link to="/makers" className="hover:underline">{language === 'de' ? 'Alle Macher' : 'All makers'}</Link>
                <Link to="/destinations" className="hover:underline">{language === 'de' ? 'Alle Reiseziele' : 'All destinations'}</Link>
                <Link to="/blog" className="hover:underline">Journal</Link>
              </div>
            </div>
          ) : (
            <>
              <div role="tablist" aria-label={labels.title} className="mb-6 flex flex-wrap gap-2">
                {tabs.map((t) => {
                  const count = t.type === 'all' ? results.length : results.filter((r) => r.type === t.type).length;
                  if (t.type !== 'all' && count === 0) return null;
                  return (
                    <button key={t.type} role="tab" type="button" aria-selected={activeTab === t.type} onClick={() => setTab(t.type)}
                      className={`px-3.5 py-1.5 text-sm rounded-sm border ${activeTab === t.type ? 'bg-primary text-primary-foreground border-primary' : 'border-border hover:border-primary'}`}>
                      {t.label} ({count})
                    </button>
                  );
                })}
              </div>
              <div className="divide-y divide-border border-y border-border">
                {visibleResults.map((result, index) => {
                  const Icon = icons[result.type];
                  return (
                    <Link
                      key={`${result.type}-${result.id}`}
                      to={result.href}
                      onClick={() => trackEvent({ name: 'search_result_select', params: { search_term: normalizedQuery, content_type: result.type, content_id: result.id, position: index + 1, destination_path: result.href } })}
                      data-analytics-event="search_result_select"
                      data-analytics-content-type={result.type}
                      className="group grid grid-cols-[72px_1fr_auto] items-center gap-4 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <div className="flex h-16 w-[72px] items-center justify-center overflow-hidden bg-muted">
                        {result.image ? <img src={result.image} alt="" className="h-full w-full object-cover" loading="lazy" /> : <Icon className="h-5 w-5 text-primary" aria-hidden="true" />}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase text-primary">{labels[result.type]}{result.meta ? <span className="normal-case font-normal text-muted-foreground"> · {result.meta}</span> : null}</p>
                        <h3 className="truncate font-display text-lg font-semibold group-hover:text-primary">{result.title}</h3>
                        {result.description && <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">{result.description}</p>}
                      </div>
                      <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </section>
    </Layout>
  );
}