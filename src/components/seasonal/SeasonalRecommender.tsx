import { FormEvent, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Loader2, Wand2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { supabase } from '@/integrations/supabase/client';
import { SEASONAL_GUIDES } from '@/data/seasonalGuides';
import { localizedSlug, type JournalArticle } from '@/hooks/useJournal';
import type { ProductWithRelations } from '@/hooks/useProducts';
import { trackEvent } from '@/lib/analytics';

interface Props {
  language: 'en' | 'de';
  guideSlug: string;
  articles: JournalArticle[];
  products: ProductWithRelations[];
}

interface Result {
  summary: string;
  guides: { slug: string; reason: string }[];
  articles: { id: string; reason: string }[];
  products: { id: string; reason: string }[];
}

const short = (text: string | null | undefined) => (text || '').replace(/\s+/g, ' ').slice(0, 200);

export function SeasonalRecommender({ language, guideSlug, articles, products }: Props) {
  const de = language === 'de';
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<Result | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (query.trim().length < 3 || loading) return;
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const { data, error: fnError } = await supabase.functions.invoke('recommend-seasonal', {
        body: {
          query: query.trim(),
          language,
          guides: SEASONAL_GUIDES.map((g) => ({ slug: g.slug, title: g.title[language], summary: g.description[language] })),
          articles: articles.map((a) => ({
            id: a.id,
            title: de ? a.title_de : a.title_en,
            category: a.category ? (de ? a.category.name_de : a.category.name_en) : '',
            summary: short(de ? a.excerpt_de : a.excerpt_en),
          })),
          products: products.map((p) => ({
            id: p.id,
            name: de ? p.name_de : p.name_en,
            maker: p.brands_public?.name ?? '',
            category: p.categories ? (de ? p.categories.name_de : p.categories.name_en) : '',
            region: p.region ?? '',
            summary: short(de ? p.description_de : p.description_en),
          })),
        },
      });
      if (fnError) {
        let message = de ? 'Empfehlungen sind gerade nicht verfügbar.' : 'Recommendations are unavailable right now.';
        try {
          const ctx = (fnError as { context?: Response }).context;
          const payload = ctx ? await ctx.json() : null;
          if (payload?.error) message = payload.error;
        } catch { /* keep default */ }
        throw new Error(message);
      }
      const next = data as Result;
      const count = next.guides.length + next.articles.length + next.products.length;
      setResult(next);
      trackEvent({ name: 'seasonal_recommendation_request', params: { guide_slug: guideSlug, result_count: count, status: count ? 'success' : 'empty' } });
      requestAnimationFrame(() => resultRef.current?.focus());
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
      trackEvent({ name: 'seasonal_recommendation_request', params: { guide_slug: guideSlug, result_count: 0, status: 'error' } });
    } finally {
      setLoading(false);
    }
  };

  const guideMatches = (result?.guides ?? [])
    .map((r) => ({ r, guide: SEASONAL_GUIDES.find((g) => g.slug === r.slug) }))
    .filter((x) => x.guide);
  const articleMatches = (result?.articles ?? [])
    .map((r) => ({ r, article: articles.find((a) => a.id === r.id) }))
    .filter((x) => x.article);
  const productMatches = (result?.products ?? [])
    .map((r) => ({ r, product: products.find((p) => p.id === r.id) }))
    .filter((x) => x.product);
  const hasMatches = guideMatches.length + articleMatches.length + productMatches.length > 0;

  return (
    <section className="border-b border-border bg-muted/40 py-12 md:py-16" aria-labelledby="recommender-heading">
      <div className="container-wide grid gap-8 md:grid-cols-[1fr_2fr]">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary">
            {de ? 'Persönliche Empfehlung' : 'Personal recommendation'}
          </p>
          <h2 id="recommender-heading" className="mb-3">{de ? 'Was suchen Sie?' : 'What are you looking for?'}</h2>
          <p className="text-sm text-muted-foreground">
            {de
              ? 'Beschreiben Sie Jahreszeit, Region, Kategorie oder die Art von Geschichte oder Produkt. Unsere KI-gestützte Auswahl empfiehlt passende Guides, Geschichten und Produkte aus BayernOriginal.'
              : 'Describe the season, region, category, or kind of story or product. Our AI-powered curator suggests matching guides, stories, and products from BayernOriginal.'}
          </p>
        </div>

        <div>
          <form onSubmit={submit} className="space-y-3">
            <label htmlFor="recommender-input" className="sr-only">{de ? 'Ihr Wunsch' : 'Your request'}</label>
            <Textarea
              id="recommender-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              maxLength={500}
              rows={3}
              placeholder={de
                ? 'z. B. Ein Wintergeschenk aus Franken für jemanden, der gern backt'
                : 'e.g. A winter gift from Franconia for someone who loves baking'}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) submit(e as unknown as FormEvent);
              }}
            />
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs text-muted-foreground">{query.length}/500</span>
              <Button type="submit" disabled={loading || query.trim().length < 3}>
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wand2 className="h-4 w-4" />}
                {loading ? (de ? 'Wird kuratiert…' : 'Curating…') : (de ? 'Empfehlen' : 'Recommend')}
              </Button>
            </div>
          </form>

          <div aria-live="polite" className="mt-6">
            {error && <p className="text-sm text-destructive">{error}</p>}
            {result && (
              <div ref={resultRef} tabIndex={-1} className="space-y-6 outline-none">
                {result.summary && <p className="font-display text-xl leading-relaxed">{result.summary}</p>}
                {!hasMatches && (
                  <p className="text-sm text-muted-foreground">
                    {de ? 'Dazu haben wir noch keine passende Auswahl. Versuchen Sie eine andere Beschreibung.' : 'We do not have a matching selection yet. Try describing it differently.'}
                  </p>
                )}
                {guideMatches.length > 0 && (
                  <RecList title={de ? 'Guides' : 'Guides'} items={guideMatches.map(({ r, guide }) => ({
                    key: guide!.slug, to: `/guides/${guide!.slug}`, title: guide!.title[language], reason: r.reason,
                  }))} />
                )}
                {articleMatches.length > 0 && (
                  <RecList title={de ? 'Geschichten' : 'Stories'} items={articleMatches.map(({ r, article }) => ({
                    key: article!.id, to: `/blog/${localizedSlug(article!, language)}`, title: de ? article!.title_de : article!.title_en, reason: r.reason,
                  }))} />
                )}
                {productMatches.length > 0 && (
                  <RecList title={de ? 'Produkte' : 'Products'} items={productMatches.map(({ r, product }) => ({
                    key: product!.id,
                    to: product!.brands_public ? `/brands/${product!.brands_public.slug}` : '/products',
                    title: `${product!.brands_public?.name ? `${product!.brands_public.name} · ` : ''}${de ? product!.name_de : product!.name_en}`,
                    reason: r.reason,
                  }))} />
                )}
                <p className="text-xs text-muted-foreground">
                  {de ? 'KI-gestützte Vorschläge aus unserem Katalog – bitte Details auf der jeweiligen Seite prüfen.' : 'AI-powered suggestions from our catalog – please check details on each page.'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function RecList({ title, items }: { title: string; items: { key: string; to: string; title: string; reason: string }[] }) {
  return (
    <div>
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">{title}</h3>
      <ul className="divide-y divide-border border-y border-border">
        {items.map((item) => (
          <li key={item.key}>
            <Link to={item.to} className="group flex items-start justify-between gap-4 py-3">
              <span>
                <span className="block font-medium group-hover:text-primary">{item.title}</span>
                {item.reason && <span className="block text-sm text-muted-foreground">{item.reason}</span>}
              </span>
              <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-primary" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
