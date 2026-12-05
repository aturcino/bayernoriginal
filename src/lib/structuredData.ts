// Shared JSON-LD builder for the maker directory. Used by the React page (live, filter/language aware)
// and by scripts/prerender-plugin.ts (static initial HTML for crawlers that do not run JavaScript).
// Relative imports only so the build-time plugin can load it.
import { adminRegionLabel } from './adminRegions';
import { categoryLabel } from './makerCategories';

export const SITE_URL = 'https://www.bayernoriginal.de';

export type JsonLdMaker = {
  name: string;
  description_en?: string | null;
  description_de?: string | null;
  town?: string | null;
  admin_region?: string | null;
  website?: string | null;
  instagram_url?: string | null;
  brand_categories?: { categories?: { slug?: string | null } | null }[] | null;
};

type Lang = 'en' | 'de';

const KNOWS_ABOUT: Record<Lang, string[]> = {
  en: ['Bavarian craftsmanship', 'Handmade in Bavaria', 'Traditional Tracht', 'Regional Bavarian food and wine', 'Artisanal woodwork and home goods', 'Natural cosmetics from Bavaria'],
  de: ['Bayerisches Handwerk', 'Handgemacht in Bayern', 'Traditionelle Tracht', 'Regionale bayerische Lebensmittel und Weine', 'Handwerkliche Holzarbeiten und Wohnaccessoires', 'Naturkosmetik aus Bayern'],
};

const isHttps = (u?: string | null): u is string => !!u && /^https?:\/\/[^\s]+$/i.test(u.trim());

/** Removes null, undefined, empty strings and empty arrays/objects recursively. */
export function prune<T>(value: T): T {
  if (Array.isArray(value)) return value.map(prune).filter((v) => !isEmpty(v)) as T;
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      const p = prune(v);
      if (!isEmpty(p)) out[k] = p;
    }
    return out as T;
  }
  return (typeof value === 'string' ? value.trim() : value) as T;
}
const isEmpty = (v: unknown) =>
  v === null || v === undefined || v === '' ||
  (Array.isArray(v) && v.length === 0) ||
  (typeof v === 'object' && v !== null && !Array.isArray(v) && Object.keys(v).length === 0);

export function siteEntities(lang: Lang) {
  return [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'BayernOriginal',
      url: SITE_URL,
      email: 'contact@bayernoriginal.de',
      sameAs: ['https://www.instagram.com/bayern.original/'],
      description: lang === 'de'
        ? 'Unabhängiges, kuratiertes Verzeichnis echter bayerischer Manufakturen, Werkstätten und regionaler Erzeuger.'
        : 'An independent, curated directory and editorial platform showcasing authentic Bavarian craftspeople, manufactories and regional producers.',
      areaServed: { '@type': 'AdministrativeArea', name: 'Bavaria, Germany' },
      knowsAbout: KNOWS_ABOUT[lang],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'BayernOriginal',
      inLanguage: ['de', 'en'],
      publisher: { '@id': `${SITE_URL}/#organization` },
      potentialAction: {
        '@type': 'SearchAction',
        target: { '@type': 'EntryPoint', urlTemplate: `${SITE_URL}/?q={search_term_string}` },
        'query-input': 'required name=search_term_string',
      },
    },
  ];
}

export function makerEntity(m: JsonLdMaker, lang: Lang) {
  const description = lang === 'de' ? m.description_de || m.description_en : m.description_en || m.description_de;
  const cats = (m.brand_categories || []).map((bc) => bc.categories?.slug).filter((s): s is string => !!s).map((s) => categoryLabel(s, lang));
  return prune({
    '@type': 'LocalBusiness',
    name: m.name,
    description,
    url: isHttps(m.website) ? m.website : undefined,
    sameAs: isHttps(m.instagram_url) ? [m.instagram_url] : undefined,
    address: {
      '@type': 'PostalAddress',
      addressLocality: m.town,
      addressRegion: adminRegionLabel(m.admin_region, 'de') || undefined,
      addressCountry: 'DE',
    },
    knowsAbout: Array.from(new Set(cats)),
  });
}

/** Full @graph for the directory: site entities + an ItemList of the shown makers in display order. */
export function buildDirectoryJsonLd(makers: JsonLdMaker[], lang: Lang, opts: { sort?: 'curated' | 'alphabetical'; pageUrl?: string } = {}) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...siteEntities(lang),
      prune({
        '@type': 'ItemList',
        '@id': `${opts.pageUrl || SITE_URL + '/'}#makers`,
        name: lang === 'de' ? 'Macher und Marken aus Bayern' : 'Makers and brands from Bavaria',
        url: opts.pageUrl || `${SITE_URL}/`,
        inLanguage: lang,
        numberOfItems: makers.length,
        itemListOrder: opts.sort === 'alphabetical' ? 'https://schema.org/ItemListOrderAscending' : 'https://schema.org/ItemListUnordered',
        itemListElement: makers.map((m, i) => ({ '@type': 'ListItem', position: i + 1, item: makerEntity(m, lang) })),
      }),
    ],
  };
}

/** Safe for embedding inside <script type="application/ld+json">: escapes "<" so "</script>" cannot break out. */
export const serializeJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');
