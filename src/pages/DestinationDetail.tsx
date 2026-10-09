import { Place, localizePlace } from '@/components/Place';
import { useParams, Link } from 'react-router-dom';
import { useMemo, useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { RelatedProducts } from '@/components/discovery';
import { useProducts } from '@/hooks/useProducts';
import { NextSteps, type NextStepItem } from '@/components/NextSteps';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { useLanguage } from '@/contexts/LanguageContext';
import { useDestination, useDestinations } from '@/hooks/useDestinations';
import { useBrands } from '@/hooks/useBrands';
import { useCategories } from '@/hooks/useCategories';
import { useJournalArticles } from '@/hooks/useJournal';
import { getDestinationImage } from '@/data/destinationImages';
import { makersForDestination, makersInRegion } from '@/lib/destinationMakers';
import { REGIONS } from '@/data/regions';
import { ScrollToTopButton } from '@/components/ScrollToTopButton';
import { Loader2, MapPin, ArrowRight, BookOpen, Store } from 'lucide-react';
import { cn } from '@/lib/utils';

const DestinationDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language } = useLanguage();
  const { data: destination, isLoading } = useDestination(slug || '');
  const { data: allBrands } = useBrands();
  const { data: categories } = useCategories();
  const { data: articles } = useJournalArticles();

  const [activeCategory, setActiveCategory] = useState<string>('');
  const { data: allProducts } = useProducts();
  // Only explicit maker↔destination links count for product recommendations.
  const explicitMakerIds = new Set((allBrands || []).filter((b) => destination && (b as { destination_id?: string | null }).destination_id === destination.id).map((b) => b.id));

  const name = destination ? (language === 'de' ? destination.name_de : destination.name_en) : '';
  const regionKey = destination?.region_key;
  const regionLabel = destination?.region || (regionKey ? REGIONS.find((r) => r.key === regionKey)?.[language === 'de' ? 'nameDe' : 'nameEn'] : null);

  // "Makers in <place>": explicit destination link, or the maker's town equals the place exactly.
  // No region-wide fallback list: that showed identical makers on unrelated places.
  // Region makers are only offered as a labelled link to the maker directory.
  const { cityMakers, makersAreLocal, regionCount } = useMemo(() => {
    if (!allBrands || !destination) return { cityMakers: [], makersAreLocal: false, regionCount: 0 };
    const local = makersForDestination(allBrands as any[], destination as any) as typeof allBrands;
    return { cityMakers: local, makersAreLocal: true, regionCount: makersInRegion(allBrands as any[], regionKey).length };
  }, [allBrands, destination, regionKey]);

  const filteredMakers = useMemo(() => {
    if (!activeCategory) return cityMakers;
    return cityMakers.filter((m) =>
      m.brand_categories?.some((bc) => bc.categories?.slug === activeCategory),
    );
  }, [cityMakers, activeCategory]);

  // Top categories among city makers (max 4)
  const topCategories = useMemo(() => {
    const counts = new Map<string, number>();
    cityMakers.forEach((m) =>
      m.brand_categories?.forEach((bc) => {
        if (bc.categories?.slug) counts.set(bc.categories.slug, (counts.get(bc.categories.slug) || 0) + 1);
      }),
    );
    const ordered = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
    return ordered
      .map(([slug]) => categories?.find((c) => c.slug === slug))
      .filter(Boolean)
      .slice(0, 4) as NonNullable<typeof categories>;
  }, [cityMakers, categories]);

  const journalItems = useMemo(() => {
    const all = articles || [];
    if (all.length === 0) return [];
    // Per-destination preferred article slugs
    const PREFERRED: Record<string, string[]> = {
      'garmisch-partenkirchen': ['last-family-lederhosen-tailor-garmisch'],
      tegernsee: ['chiemgau-finest-dairy'],
      chiemsee: ['chiemgau-finest-dairy'],
      ruhpolding: ['chiemgau-finest-dairy'],
    };
    const preferred = (PREFERRED[slug || ''] || [])
      .map((s) => all.find((a) => a.slug === s))
      .filter(Boolean) as typeof all;
    // Always include the "handmade in Bavaria" piece as a curated fallback
    const fallback = all.find((a) => a.slug === 'handmade-in-bavaria-2026');
    const seen = new Set(preferred.map((a) => a.id));
    const result = [...preferred];
    if (fallback && !seen.has(fallback.id)) {
      result.push(fallback);
      seen.add(fallback.id);
    }
    // Fill remaining with latest articles
    for (const a of all) {
      if (result.length >= 2) break;
      if (!seen.has(a.id)) {
        result.push(a);
        seen.add(a.id);
      }
    }
    return result.slice(0, 2);
  }, [articles, slug]);

  const { data: allDestinations } = useDestinations();

  const nearbyDestinations = useMemo(() => {
    const sameRegion = (allDestinations || []).filter(
      (d) => d.slug !== slug && regionKey && (d as any).region_key === regionKey,
    );
    const others = (allDestinations || []).filter(
      (d) => d.slug !== slug && (!regionKey || (d as any).region_key !== regionKey),
    );
    return [...sameRegion, ...others].slice(0, 3);
  }, [allDestinations, slug, regionKey]);

  if (isLoading) {
    return (
      <Layout>
        <div className="min-h-[60vh] flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </Layout>
    );
  }

  if (!destination) {
    return (
      <Layout>
        <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
          <h1>{language === 'de' ? 'Reiseziel nicht gefunden' : 'Destination Not Found'}</h1>
          <Link to="/destinations" className="text-primary hover:underline">
            {language === 'de' ? 'Zurück zu Reisezielen' : 'Back to Destinations'}
          </Link>
        </div>
      </Layout>
    );
  }

  const content = language === 'de' ? destination.content_de : destination.content_en;
  const heroImg = destination.image_url || getDestinationImage(destination.slug);

  // Per-destination subtitles (always end with a reference to makers)
  const SUBTITLES: Record<string, { en: string; de: string }> = {
    munich: { en: "Bavaria's capital — and the makers who call it home.", de: 'Bayerns Hauptstadt — und die Macher, die sie ihr Zuhause nennen.' },
    tegernsee: { en: "Bavaria's most beloved alpine lake — and the makers on its shores.", de: 'Bayerns beliebtester Alpensee — und die Macher an seinen Ufern.' },
    'garmisch-partenkirchen': { en: 'At the foot of the Zugspitze — where Alpine craft lives.', de: 'Am Fuß der Zugspitze — wo alpines Handwerk zuhause ist.' },
    nuremberg: { en: "Franconia's medieval heart — and its makers.", de: 'Frankens mittelalterliches Herz — und seine eigenwilligen Macher.' },
    wuerzburg: { en: 'The gateway to Franconian wine country — and the craftspeople who shape it.', de: 'Das Tor zum fränkischen Weinland — und die Handwerker, die es prägen.' },
    chiemsee: { en: 'Lakes, mountains, dairy — and the makers who call this valley home.', de: 'Seen, Berge, Milchwirtschaft — und die Macher, die dieses Tal ihr Zuhause nennen.' },
    augsburg: { en: 'A Renaissance trading city — and the makers carrying its craft forward.', de: 'Eine Renaissance-Handelsstadt — und die Macher, die ihr Handwerk weitertragen.' },
    bamberg: { en: 'A UNESCO town of brewers and bakers — and the makers who keep it alive.', de: 'Eine UNESCO-Stadt der Brauer und Bäcker — und die Macher, die sie lebendig halten.' },
    berchtesgaden: { en: 'Alpine peaks and salt mines — and the makers shaped by both.', de: 'Alpine Gipfel und Salzbergwerke — und die Macher, die beide prägen.' },
    regensburg: { en: 'A medieval Danube city — and the makers working in its shadow.', de: 'Eine mittelalterliche Donaustadt — und die Macher in ihrem Schatten.' },
    ingolstadt: { en: 'Where Bavarian engineering meets craft — and the makers behind both.', de: 'Wo bayerisches Ingenieurwesen auf Handwerk trifft — und die Macher dahinter.' },
    oberstdorf: { en: "Bavaria's southernmost village — and the alpine makers who call it home.", de: 'Bayerns südlichster Ort — und die alpinen Macher, die hier zuhause sind.' },
    'rothenburg-ob-der-tauber': { en: 'A storybook walled town — and the makers behind its enduring craft.', de: 'Eine märchenhafte Stadt hinter Mauern — und die Macher hinter ihrem Handwerk.' },
    'starnberger-see': { en: "Munich's lakeside escape — and the makers along its shores.", de: 'Münchens Seenflucht — und die Macher an seinen Ufern.' },
    volkach: { en: 'A Franconian wine village — and the makers who tend its vines.', de: 'Ein fränkisches Weindorf — und die Macher, die seine Reben pflegen.' },
    ruhpolding: { en: 'Alpine forests and biathlon trails — and the makers shaped by the mountains.', de: 'Alpine Wälder und Biathlon-Loipen — und die Macher, die die Berge prägen.' },
    dinkelsbuehl: { en: 'A Romantic Road jewel — and the makers keeping its craft alive.', de: 'Ein Juwel der Romantischen Straße — und die Macher, die ihr Handwerk bewahren.' },
    lindau: { en: 'Where Bavaria meets Lake Constance — and the makers along the water.', de: 'Wo Bayern auf den Bodensee trifft — und die Macher am Wasser.' },
    mittenwald: { en: "Bavaria's village of violin makers — and the craftspeople who carry on.", de: 'Bayerns Dorf der Geigenbauer — und die Handwerker, die es weitertragen.' },
    fuessen: { en: 'Beneath royal castles — and the alpine makers in their shadow.', de: 'Unterhalb königlicher Schlösser — und die alpinen Macher in ihrem Schatten.' },
    walchensee: { en: 'A turquoise alpine lake — and the makers who quietly work its shores.', de: 'Ein türkisfarbener Bergsee — und die Macher, die still an seinen Ufern arbeiten.' },
    passau: { en: 'A city of three rivers — and the makers along their banks.', de: 'Eine Stadt der drei Flüsse — und die Macher an ihren Ufern.' },
  };
  // Only use maker-claiming subtitles when listed makers are actually based here.
  const subtitle = !makersAreLocal
    ? (language === 'de'
        ? `${name} — und Macher aus der Umgebung.`
        : `${name} — and makers from the surrounding region.`)
    : SUBTITLES[destination.slug]
      ? SUBTITLES[destination.slug][language]
      : language === 'de'
        ? `${name} — und die Macher, die hier zuhause sind.`
        : `${name} — and the makers who call it home.`;

  const seoTitle = `${name} — ${language === 'de' ? 'Bayerische Macher & Handwerk' : 'Bavarian Makers & Craft'}`;
  const seoDescription = (language === 'de' ? destination.teaser_de : destination.teaser_en)
    || (language === 'de'
      ? `Entdecken Sie ${name}: bayerische Macher, Produzenten und Marken auf BayernOriginal.`
      : `Discover ${name}: Bavarian makers, producers and brands on BayernOriginal.`);
  const nextSteps: NextStepItem[] = [];
  if (regionKey && regionCount > 0) {
    nextSteps.push({
      title: language === 'de' ? `Macher aus ${localizePlace(regionLabel, language) || name}` : `Makers from ${regionLabel || name}`,
      description:
        language === 'de'
          ? 'Alle gelisteten Macher dieser Region an einem Ort entdecken.'
          : 'Explore every listed maker from this region in one place.',
      href: `/makers?region=${regionKey}`,
      icon: Store,
      contentType: 'maker',
      contentId: regionKey,
    });
  }
  if (nearbyDestinations.length > 0) {
    nextSteps.push({
      title: language === 'de' ? 'Weitere Orte in Bayern' : 'More places in Bavaria',
      description:
        language === 'de'
          ? 'Weitere Reiseziele mit regionalem Handwerk, Produzenten und Marken.'
          : 'Discover more destinations through regional craft, producers and brands.',
      href: '/destinations',
      icon: MapPin,
      contentType: 'destination',
      contentId: 'all-destinations',
    });
  }
  if (journalItems.length > 0) {
    nextSteps.push({
      title: language === 'de' ? 'Geschichten aus Bayern' : 'Stories from Bavaria',
      description:
        language === 'de'
          ? 'Im Journal tiefer in Handwerk, Kultur und regionale Traditionen eintauchen.'
          : 'Go deeper into local craft, culture, and traditions in the Journal.',
      href: '/blog',
      icon: BookOpen,
      contentType: 'article',
      contentId: 'journal',
    });
  }

  return (
    <Layout>
      <SEO
        title={seoTitle}
        description={seoDescription}
        image={heroImg || undefined}
        url={`/destinations/${destination.slug}`}
        locale={language === 'de' ? 'de_DE' : 'en_US'}
      />
      <BreadcrumbJsonLd
        items={[
          { name: language === 'de' ? 'Startseite' : 'Home', path: '/' },
          { name: language === 'de' ? 'Reiseziele' : 'Destinations', path: '/destinations' },
          { name, path: `/destinations/${destination.slug}` },
        ]}
      />

      {/* A) HERO */}
      <section className="relative h-[380px] w-full overflow-hidden bg-charcoal">
        {heroImg && (
          <img src={heroImg} alt={name} className="absolute inset-0 w-full h-full object-cover" />
        )}
        <div className="absolute inset-0" style={{ background: 'hsl(30 18% 10% / 0.5)' }} />
        <div className="absolute inset-0 flex items-end">
          <div className="container-wide pb-12 max-w-3xl">
            <h1 className="font-display text-white text-4xl md:text-[52px] font-semibold leading-tight mb-3 drop-shadow-sm">
              {name}
            </h1>
            {regionLabel && (
              <span className="inline-flex items-center px-3 py-1 text-xs font-medium rounded-full bg-primary text-primary-foreground mb-3">
                <Place>{regionLabel}</Place>
              </span>
            )}
            <p className="font-display italic text-white/90 text-lg md:text-xl leading-snug">
              {subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* B) AT A GLANCE STRIP */}
      <section className="bg-secondary py-6">
        <div className="container-wide flex flex-wrap items-center gap-2 md:gap-3">
          <span className="inline-flex items-center px-3 py-1.5 text-sm font-medium rounded-full bg-primary text-primary-foreground">
            {cityMakers.length} {makersAreLocal
              ? (language === 'de' ? 'Macher vor Ort' : 'local makers')
              : (language === 'de' ? 'Macher in der Region' : 'makers in the region')}
          </span>
          {regionLabel && (
            <span className="inline-flex items-center px-3 py-1.5 text-sm font-medium rounded-full bg-accent text-accent-foreground">
              <Place>{regionLabel}</Place>
            </span>
          )}
          {topCategories.length > 0 && (
            <span className="inline-flex items-center px-3 py-1.5 text-sm font-medium rounded-full bg-foreground text-background">
              {topCategories.map((c) => (language === 'de' ? c.name_de : c.name_en)).join(' · ')}
            </span>
          )}
        </div>
      </section>

      {/* C) ABOUT THIS PLACE */}
      {content && (
        <section className="bg-background py-14 md:py-20">
          <div className="container-wide max-w-3xl">
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-6">
              {language === 'de' ? `Dinge machen in ${name}` : `Making things in ${name}`}
            </h2>
            <div className="prose prose-lg max-w-none text-foreground/90 leading-relaxed whitespace-pre-line">
              {content}
            </div>
          </div>
        </section>
      )}

      {/* D) MAKERS FROM CITY */}
      <section className="bg-secondary py-14 md:py-20">
        <div className="container-wide">
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-6">
            {makersAreLocal || cityMakers.length === 0
              ? (language === 'de' ? `Macher in ${name}` : `Makers in ${name}`)
              : (language === 'de' ? `Macher aus der Region${regionLabel ? ` · ${localizePlace(regionLabel, language)}` : ''}` : `Makers from the region${regionLabel ? ` · ${localizePlace(regionLabel, language)}` : ''}`)}
          </h2>

          {cityMakers.length > 0 && topCategories.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-8">
              <button
                type="button"
                aria-pressed={activeCategory === ''}
                onClick={() => setActiveCategory('')}
                className={cn(
                  'px-3 py-1.5 text-sm rounded-full transition-colors',
                  activeCategory === ''
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-card text-muted-foreground hover:bg-muted',
                )}
              >
                {language === 'de' ? 'Alle' : 'All'}
              </button>
              {topCategories.map((c) => (
                <button
                  type="button"
                  aria-pressed={activeCategory === c.slug}
                  key={c.id}
                  onClick={() => setActiveCategory(activeCategory === c.slug ? '' : c.slug)}
                  className={cn(
                    'px-3 py-1.5 text-sm rounded-full transition-colors',
                    activeCategory === c.slug
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-card text-muted-foreground hover:bg-muted',
                  )}
                >
                  {language === 'de' ? c.name_de : c.name_en}
                </button>
              ))}
            </div>
          )}

          {filteredMakers.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMakers.map((m) => {
                const mDesc = language === 'de' ? m.description_de : m.description_en;
                return (
                  <Link
                    key={m.id}
                    to={`/brands/${m.slug}`}
                    className="group block bg-card border border-border rounded-md overflow-hidden card-hover"
                  >
                    <div className="aspect-[4/3] bg-muted overflow-hidden">
                      {m.cover_image_url && (
                        <img
                          src={m.cover_image_url}
                          alt={m.name}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      )}
                    </div>
                    <div className="p-5">
                      <h3 className="font-display text-xl font-semibold mb-1 group-hover:text-primary transition-colors">
                        {m.name}
                      </h3>
                      {m.region && (
                        <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
                          <MapPin className="h-3 w-3" />
                          <Place>{m.region}</Place>
                        </div>
                      )}
                      {mDesc && (
                        <p className="text-sm text-muted-foreground line-clamp-2">{mDesc}</p>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="bg-card border border-border rounded-md p-8 text-center">
              <p className="text-muted-foreground">
                {language === 'de'
                  ? `Wir haben noch keine Macher mit Sitz in ${name} gelistet.`
                  : `We haven't listed any makers based in ${name} yet.`}
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
                {regionKey && regionCount > 0 && (
                  <Link to={`/makers?region=${regionKey}`} className="text-primary font-medium hover:underline">
                    {language === 'de'
                      ? `${regionCount} Macher aus der Region ${localizePlace(regionLabel, language) || ''} ansehen →`
                      : `See ${regionCount} maker${regionCount === 1 ? '' : 's'} from the wider region${regionLabel ? ` (${regionLabel})` : ''} →`}
                  </Link>
                )}
                <Link to="/apply" className="text-primary font-medium hover:underline">
                  {language === 'de' ? 'Sie sind Macher hier? Bewerben →' : 'Are you a maker here? Apply →'}
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* F) JOURNAL STORIES */}
      {journalItems.length > 0 && (
        <section className="bg-secondary py-14 md:py-20">
          <div className="container-wide">
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-8">
              {language === 'de' ? `Geschichten von hier` : `Stories from this place`}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {journalItems.map((article) => {
                const title = language === 'de' ? article.title_de : article.title_en;
                const excerpt = language === 'de' ? article.excerpt_de : article.excerpt_en;
                return (
                  <Link key={article.id} to={`/blog/${language === 'de' ? article.slug_de || article.slug : article.slug_en || article.slug}`} className="group block">
                    <div className="aspect-[16/10] bg-muted overflow-hidden border border-border mb-4">
                      {article.image_url && (
                        <img
                          src={article.image_url}
                          alt={title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      )}
                    </div>
                    <h3 className="font-display text-2xl font-semibold leading-tight mb-2 group-hover:text-primary transition-colors line-clamp-2">
                      {title}
                    </h3>
                    {excerpt && (
                      <p className="text-muted-foreground line-clamp-2">{excerpt}</p>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* G) EXPLORE NEARBY */}
      {nearbyDestinations.length > 0 && (
        <section className="bg-background py-14 md:py-20">
          <div className="container-wide">
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-8">
              {language === 'de' ? 'In der Nähe entdecken' : 'Explore nearby'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {nearbyDestinations.map((d) => {
                const dName = language === 'de' ? d.name_de : d.name_en;
                const dTeaser = language === 'de' ? d.teaser_de : d.teaser_en;
                return (
                  <Link
                    key={d.id}
                    to={`/destinations/${d.slug}`}
                    className="group block bg-card border border-border rounded-md p-6 card-hover"
                  >
                    <h3 className="font-display text-xl font-semibold mb-2 group-hover:text-primary transition-colors flex items-center justify-between gap-2">
                      <span>{dName}</span>
                      <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary shrink-0" />
                    </h3>
                    {d.region && (
                      <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        <Place>{d.region}</Place>
                      </p>
                    )}
                    {dTeaser && (
                      <p className="text-sm text-muted-foreground line-clamp-2">{dTeaser}</p>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <RelatedProducts
        title={language === 'de' ? 'Shop the Region' : 'Shop the Region'}
        intro={language === 'de' ? 'Produkte und Macher, die mit diesem Ort verbunden sind.' : 'Discover products and makers connected to this region.'}
        products={(allProducts || []).filter((p) => p.destination_id === destination.id || (p.brand_id && explicitMakerIds.has(p.brand_id)))}
        source={`/destinations/${destination.slug}`}
        clickEvent="destination_product_click"
        sourceType="destination"
        destinationId={destination.id}
      />

      <NextSteps items={nextSteps} sourceType="destination" sourceId={destination.slug} className="bg-secondary" />

      <ScrollToTopButton />
    </Layout>
  );
};

export default DestinationDetail;
