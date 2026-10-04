import { useLanguage } from '@/contexts/LanguageContext';

// English place names stored in the database → German display names.
const DE: [RegExp, string][] = [
  [/\bUpper Bavaria\b/g, 'Oberbayern'],
  [/\bLower Bavaria\b/g, 'Niederbayern'],
  [/\bUpper Franconia\b/g, 'Oberfranken'],
  [/\bMiddle Franconia\b/g, 'Mittelfranken'],
  [/\bLower Franconia\b/g, 'Unterfranken'],
  [/\bUpper Palatinate\b/g, 'Oberpfalz'],
  [/\bFranconia\b/g, 'Franken'],
  [/\bSwabia\b/g, 'Schwaben'],
  [/\bBavarian Forest\b/g, 'Bayerischer Wald'],
  [/\bAmmergau Alps\b/g, 'Ammergauer Alpen'],
  [/\bLake Constance\b/g, 'Bodensee'],
  [/\bMunich\b/g, 'München'],
  [/\bNuremberg\b/g, 'Nürnberg'],
  [/\bBavaria\b/g, 'Bayern'],
  [/\bBAVARIA\b/g, 'BAYERN'],
];

export function localizePlace(text: string | null | undefined, language: string): string {
  if (!text) return '';
  if (language !== 'de') return text;
  return DE.reduce((s, [re, de]) => s.replace(re, de), text);
}

export function Place({ children }: { children?: string | null }) {
  const { language } = useLanguage();
  return <>{localizePlace(children, language)}</>;
}
