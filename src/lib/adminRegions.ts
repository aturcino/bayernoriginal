// The seven official Bavarian administrative regions (Regierungsbezirke), stored as brands.admin_region.
export const ADMIN_REGIONS = [
  { key: 'oberbayern', de: 'Oberbayern', en: 'Upper Bavaria' },
  { key: 'niederbayern', de: 'Niederbayern', en: 'Lower Bavaria' },
  { key: 'oberpfalz', de: 'Oberpfalz', en: 'Upper Palatinate' },
  { key: 'oberfranken', de: 'Oberfranken', en: 'Upper Franconia' },
  { key: 'mittelfranken', de: 'Mittelfranken', en: 'Middle Franconia' },
  { key: 'unterfranken', de: 'Unterfranken', en: 'Lower Franconia' },
  { key: 'schwaben', de: 'Schwaben', en: 'Swabia' },
] as const;

export const adminRegionLabel = (key: string | null | undefined, lang: string) => {
  const r = ADMIN_REGIONS.find((x) => x.key === key);
  return r ? (lang === 'de' ? r.de : r.en) : '';
};
