import autumnHikingImage from '@/assets/destinations/garmisch.jpg';
import oktoberfestImage from '@/assets/destinations/munich.jpg';
import adventGiftingImage from '@/assets/destinations/nuremberg.jpg';
import springTravelImage from '@/assets/destinations/chiemsee.jpg';

export const SEASONAL_GUIDE_SLUGS = [
  'autumn-hiking',
  'oktoberfest',
  'advent-gifting',
  'spring-travel',
  'munich-christmas-gifts',
] as const;

export type SeasonalGuideSlug = (typeof SEASONAL_GUIDE_SLUGS)[number];

interface LocalizedCopy {
  en: string;
  de: string;
}

export interface SeasonalGuide {
  slug: SeasonalGuideSlug;
  title: LocalizedCopy;
  eyebrow: LocalizedCopy;
  description: LocalizedCopy;
  introduction: LocalizedCopy;
  journalHeading: LocalizedCopy;
  productsHeading: LocalizedCopy;
  image: string;
  shareImage: string;
  imageAlt: LocalizedCopy;
  articleSlugs: string[];
  productSlugs: string[];
  /** Optional themed product groups; only active products are shown. */
  productGroups?: { title: LocalizedCopy; slugs: string[] }[];
  /** Shows the short gift enquiry form and FAQ. */
  enquiry?: boolean;
}

export const SEASONAL_GUIDES: SeasonalGuide[] = [
  {
    slug: 'autumn-hiking',
    title: { en: 'Autumn hiking in Bavaria', de: 'Herbstwandern in Bayern' },
    eyebrow: { en: 'Seasonal guide', de: 'Saisonaler Guide' },
    description: {
      en: 'Stories and Bavarian-made essentials for crisp days on the trail and rewarding stops along the way.',
      de: 'Geschichten und bayerische Begleiter für klare Tage auf dem Weg und lohnende Stopps unterwegs.',
    },
    introduction: {
      en: 'Follow the season into the mountains through local craft, Alpine food traditions, and footwear made for changing conditions.',
      de: 'Erleben Sie die Jahreszeit in den Bergen mit lokalem Handwerk, alpiner Esskultur und Schuhen für wechselnde Bedingungen.',
    },
    journalHeading: { en: 'Stories from the mountains', de: 'Geschichten aus den Bergen' },
    productsHeading: { en: 'Made for the trail', de: 'Für den Weg gemacht' },
    image: autumnHikingImage,
    shareImage: '/og/guides/autumn-hiking.jpg',
    imageAlt: { en: 'Mountain landscape near Garmisch', de: 'Berglandschaft bei Garmisch' },
    articleSlugs: ['last-family-lederhosen-tailor-garmisch', 'chiemgau-finest-dairy'],
    productSlugs: ['lowa-maddox-pro-gtx-lo-sl-ws', 'lowa-innovo-gtx-mid-ws', 'allgau-mountain-cheese'],
  },
  {
    slug: 'oktoberfest',
    title: { en: 'Oktoberfest, beyond the costume', de: 'Oktoberfest, jenseits des Kostüms' },
    eyebrow: { en: 'Seasonal guide', de: 'Saisonaler Guide' },
    description: {
      en: 'A considered edit of Bavarian craft, food, and drink for understanding the tradition beyond novelty souvenirs.',
      de: 'Eine sorgfältige Auswahl aus bayerischem Handwerk, Essen und Trinken – jenseits beliebiger Souvenirs.',
    },
    introduction: {
      en: 'Start with the makers and traditions behind the celebration: handwork with provenance, regional flavors, and objects designed to last.',
      de: 'Beginnen Sie bei den Machern und Traditionen hinter dem Fest: Handwerk mit Herkunft, regionale Aromen und Dinge, die bleiben.',
    },
    journalHeading: { en: 'Read the tradition', de: 'Die Tradition entdecken' },
    productsHeading: { en: 'A Bavarian table', de: 'Eine bayerische Tafel' },
    image: oktoberfestImage,
    shareImage: '/og/guides/oktoberfest.jpg',
    imageAlt: { en: 'View across Munich', de: 'Blick über München' },
    articleSlugs: ['last-family-lederhosen-tailor-garmisch', 'handmade-in-bavaria-2026'],
    productSlugs: ['bavarian-sweet-mustard', 'germania-beer-glass', 'camba-hell'],
  },
  {
    slug: 'advent-gifting',
    title: { en: 'A Bavarian Advent gift guide', de: 'Bayerischer Geschenkeguide zum Advent' },
    eyebrow: { en: 'Seasonal guide', de: 'Saisonaler Guide' },
    description: {
      en: 'Thoughtful gifts from Bavarian makers and brands, selected for the Advent season.',
      de: 'Besondere Geschenke bayerischer Macher und Marken, ausgewählt für die Adventszeit.',
    },
    introduction: {
      en: 'Choose gifts with a clear place and maker behind them, from Nuremberg gingerbread to handmade keepsakes and regional specialties.',
      de: 'Wählen Sie Geschenke mit klarer Herkunft und echten Machern – von Nürnberger Lebkuchen bis zu handgemachten Erinnerungsstücken und regionalen Spezialitäten.',
    },
    journalHeading: { en: 'The value of making well', de: 'Der Wert guter Handarbeit' },
    productsHeading: { en: 'Gifts from Bavaria', de: 'Geschenke aus Bayern' },
    image: adventGiftingImage,
    shareImage: '/og/guides/advent-gifting.jpg',
    imageAlt: { en: 'Historic Nuremberg cityscape', de: 'Historische Nürnberger Altstadt' },
    articleSlugs: ['handmade-in-bavaria-2026'],
    productSlugs: ['nuremberg-lebkuchen-assortment', 'munich-praline-collection', 'sigikid-organic-teddy-bear', 'two-mustards-gift-bag'],
  },
  {
    slug: 'spring-travel',
    title: { en: 'Spring travel in Bavaria', de: 'Frühlingsreisen in Bayern' },
    eyebrow: { en: 'Seasonal guide', de: 'Saisonaler Guide' },
    description: {
      en: 'Fresh routes through lakes, market towns, and maker country as Bavaria returns to the outdoors.',
      de: 'Neue Wege zu Seen, Marktstädten und Machern, wenn Bayern wieder nach draußen zieht.',
    },
    introduction: {
      en: 'Pair days beside the lakes and in the foothills with regional food stories and useful finds from the places you visit.',
      de: 'Verbinden Sie Tage an Seen und im Voralpenland mit regionalen Genussgeschichten und ausgewählten Funden aus den besuchten Orten.',
    },
    journalHeading: { en: 'Stories along the way', de: 'Geschichten am Weg' },
    productsHeading: { en: 'A taste of the season', de: 'Ein Geschmack der Saison' },
    image: springTravelImage,
    shareImage: '/og/guides/spring-travel.jpg',
    imageAlt: { en: 'Lake Chiemsee and the Bavarian Alps', de: 'Chiemsee und die bayerischen Alpen' },
    articleSlugs: ['chiemgau-finest-dairy', 'handmade-in-bavaria-2026'],
    productSlugs: ['bayerwald-holundersirup', 'bayerwald-honig', 'baldauf-bio-1862-masterpiece'],
  },
  {
    slug: 'munich-christmas-gifts',
    title: { en: 'Munich Christmas gift guide', de: 'Weihnachtsgeschenke aus München & Bayern' },
    eyebrow: { en: 'Christmas guide', de: 'Weihnachtsguide' },
    description: {
      en: 'Curated Christmas gifts from Bavarian makers, for Munich and beyond. Each gift is bought directly from its maker.',
      de: 'Ausgewählte Weihnachtsgeschenke bayerischer Macher, für München und darüber hinaus. Gekauft wird direkt beim Macher.',
    },
    introduction: {
      en: 'Fine food, spirits and beer with a clear origin: a short selection of Bavarian makers for presents that tell a story.',
      de: 'Feinkost, Spirituosen und Bier mit klarer Herkunft: eine kleine Auswahl bayerischer Macher für Geschenke mit Geschichte.',
    },
    journalHeading: { en: 'Stories behind the gifts', de: 'Geschichten hinter den Geschenken' },
    productsHeading: { en: 'Christmas gifts from Bavaria', de: 'Weihnachtsgeschenke aus Bayern' },
    image: oktoberfestImage,
    shareImage: '/og/guides/advent-gifting.jpg',
    imageAlt: { en: 'View across Munich', de: 'Blick über München' },
    articleSlugs: ['handmade-in-bavaria-2026'],
    productSlugs: [],
    productGroups: [
      { title: { en: 'Fine food', de: 'Genuss & Feinkost' }, slugs: ['two-mustards-gift-bag', 'baldauf-bio-1862-masterpiece', 'schad-weisstannenhonig', 'herrmannsdorfer-fenchelsalami'] },
      { title: { en: 'Spirits & beer', de: 'Spirituosen & Bier' }, slugs: ['josef-bavarian-gin', 'raritas-pistachio-egg-liqueur', 'williams-pear-brandy', 'maisel-chocolate-bock'] },
      { title: { en: 'For the table at home', de: 'Für Zuhause' }, slugs: ['germania-beer-glass', 'bayerwald-marmelade', 'bayerwald-meersalzpeeling'] },
    ],
    enquiry: true,
  },
];

export function getSeasonalGuide(slug: string | undefined) {
  return SEASONAL_GUIDES.find((guide) => guide.slug === slug);
}