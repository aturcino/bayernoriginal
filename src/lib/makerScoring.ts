// Maker curation framework (internal). Scores never leave the admin area.
export const CRITERIA = [
  { key: 'score_connection', label: 'Bavarian connection', weight: 20, hint: 'Based, workshop and production in Bavaria; meaningful regional tie.' },
  { key: 'score_quality', label: 'Product quality', weight: 20, hint: 'Materials, craftsmanship, durability, detail, production standards.' },
  { key: 'score_local', label: 'Local production', weight: 15, hint: 'Where made/assembled, own production vs outsourced, share made in Bavaria.' },
  { key: 'score_authenticity', label: 'Authenticity & independence', weight: 15, hint: 'Independent, genuine producer, original products, not a reseller.' },
  { key: 'score_identity', label: 'Bavarian identity & story', weight: 10, hint: 'Culture, tradition, landscape, regional materials — authentic, not marketing.' },
  { key: 'score_distinctiveness', label: 'Distinctiveness', weight: 10, hint: 'Unique, original, hard to find elsewhere, interesting founder story.' },
  { key: 'score_commercial', label: 'Commercial readiness', weight: 5, hint: 'Working website/shop, clear product info, availability.' },
  { key: 'score_sustainability', label: 'Sustainability & responsibility', weight: 5, hint: 'Evidence only: local sourcing, durability, repair, small batch.' },
] as const;
export type CriterionKey = (typeof CRITERIA)[number]['key'];

export function totalScore(c: Partial<Record<CriterionKey, number | null>>): number | null {
  const scored = CRITERIA.filter((k) => c[k.key] != null);
  if (scored.length < CRITERIA.length) return null;
  return Math.round(CRITERIA.reduce((s, k) => s + ((c[k.key] as number) / 5) * k.weight, 0));
}

export type Band = 'selected' | 'review' | 'watchlist' | 'reject';
export const BANDS: Record<Band, string> = { selected: 'BayernOriginal Selected', review: 'Review', watchlist: 'Watchlist', reject: 'Do not select' };
export function band(total: number | null): Band | null {
  if (total == null) return null;
  return total >= 80 ? 'selected' : total >= 70 ? 'review' : total >= 60 ? 'watchlist' : 'reject';
}

export const STATUSES = [
  ['candidate', 'Candidate'], ['researching', 'Researching'], ['needs_verification', 'Needs Verification'], ['reviewed', 'Reviewed'],
  ['selected', 'Selected'], ['contacted', 'Contacted'], ['interested', 'Interested'], ['onboarded', 'Onboarded'],
  ['rejected', 'Rejected'], ['watchlist', 'Watchlist'],
] as const;
export const SELECTED_STATUSES = ['selected', 'contacted', 'interested', 'onboarded'];

export const EXCLUSIONS = [
  ['dropshipper', 'Dropshipper'], ['reseller', 'Generic reseller'], ['marketplace', 'Marketplace'], ['mass_market', 'Mass-market retailer'],
  ['private_label', 'Undifferentiated private label'], ['souvenir', 'Generic souvenir shop'], ['marketing_only', 'Bavaria used only as marketing'],
  ['unclear_origin', 'Unclear production origin'], ['unsupported_claim', 'Unsubstantiated Made-in-Bavaria claim'],
] as const;

export const QC_CHECKS = [
  ['exists', 'Business exists'], ['website', 'Website is active'], ['location', 'Location is known'], ['relevant', 'Products are relevant'],
  ['origin', 'Production/origin claims reasonably supported'], ['images', 'Images can legally be used'], ['description', 'Maker description is accurate'],
  ['no_unsupported', 'No unsupported "Made in Bavaria" claim'], ['reason', 'Editorial selection reason documented'], ['links', 'External shop links work'],
] as const;

export const OPPORTUNITY_FLAGS = [
  ['strong_products', 'Strong products'], ['strong_story', 'Strong story'], ['ecommerce', 'Functioning ecommerce'],
  ['gift_friendly', 'Gift-friendly'], ['premium', 'Premium'], ['visuals', 'Strong visual assets'],
] as const;

export const ORIGIN_LABELS = {
  made_in_bavaria: { en: 'Made in Bavaria', de: 'Hergestellt in Bayern', noteEn: 'Produced in Bavaria.', noteDe: 'In Bayern hergestellt.' },
  designed_in_bavaria: { en: 'Designed in Bavaria', de: 'Entworfen in Bayern', noteEn: 'Designed in Bavaria; manufactured elsewhere.', noteDe: 'In Bayern entworfen, andernorts gefertigt.' },
  bavarian_origin: { en: 'Bavarian Origin', de: 'Bayerischen Ursprungs', noteEn: 'A genuine Bavarian connection through ingredients, materials, craft or heritage.', noteDe: 'Echte bayerische Verbindung durch Zutaten, Materialien, Handwerk oder Herkunft.' },
} as const;
export type OriginLabel = keyof typeof ORIGIN_LABELS;

export const TAXONOMY: Record<string, string[]> = {
  'Food & Drink': ['chocolate', 'coffee', 'honey', 'preserves', 'regional food', 'spirits', 'bakeries', 'specialty producers'],
  'Home & Design': ['ceramics', 'wood', 'furniture', 'glass', 'textiles', 'candles', 'interior objects'],
  'Fashion & Accessories': ['leather', 'bags', 'shoes', 'jewelry', 'watches', 'hats', 'modern Bavarian fashion', 'traditional clothing'],
  'Outdoor & Lifestyle': ['hiking', 'alpine products', 'cycling', 'outdoor equipment', 'travel accessories'],
  'Kids & Family': ['wooden toys', "children's products", 'handmade toys', "children's clothing"],
  'Traditional Crafts': ['woodworking', 'metalworking', 'blacksmithing', 'heritage crafts'],
};

export const BEZIRKE = ['Upper Bavaria', 'Lower Bavaria', 'Upper Franconia', 'Middle Franconia', 'Lower Franconia', 'Swabia', 'Upper Palatinate'];
export const COVERAGE_GROUPS: Record<string, string[]> = {
  'Munich / Upper Bavaria': ['Upper Bavaria'], 'Swabia / Allgäu': ['Swabia'],
  Franconia: ['Upper Franconia', 'Middle Franconia', 'Lower Franconia'], 'Lower Bavaria': ['Lower Bavaria'], 'Upper Palatinate': ['Upper Palatinate'],
};
// Default Regierungsbezirk for site region keys (franken is ambiguous → left to the editor).
export const REGION_TO_BEZIRK: Record<string, string> = {
  oberbayern: 'Upper Bavaria', chiemgau: 'Upper Bavaria', 'garmisch-zugspitze': 'Upper Bavaria', allgaeu: 'Swabia', schwaben: 'Swabia',
  'bayerischer-wald': 'Lower Bavaria', oberpfalz: 'Upper Palatinate',
};
export const bezirkOf = (c: { regierungsbezirk?: string | null; region_key?: string | null }) =>
  c.regierungsbezirk || (c.region_key ? REGION_TO_BEZIRK[c.region_key] : undefined) || (c.region_key === 'franken' ? 'Franconia (unspecified)' : 'Unknown');

export const GROWTH_TARGET = 50;
