// Public maker categories. Kids is a subcategory shown under Home & Craft.
export const MAIN_CATEGORY_SLUGS = ['food', 'tracht', 'beauty', 'home-craft'] as const;
export const SUBCATEGORIES: Record<string, string[]> = { 'home-craft': ['kids'] };
export const CATEGORY_LABELS: Record<string, { en: string; de: string }> = {
  food: { en: 'Food & Drink', de: 'Essen & Trinken' },
  tracht: { en: 'Tracht & Fashion', de: 'Tracht & Mode' },
  beauty: { en: 'Beauty & Care', de: 'Schönheit & Pflege' },
  'home-craft': { en: 'Home & Craft', de: 'Wohnen & Handwerk' },
  kids: { en: 'Kids', de: 'Kinder' },
};
export const categoryLabel = (slug: string, lang: 'en' | 'de') => CATEGORY_LABELS[slug]?.[lang] ?? slug;
