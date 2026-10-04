import { useLanguage } from '@/contexts/LanguageContext';
import { useProducts } from '@/hooks/useProducts';
import { RelatedProducts } from '@/components/discovery';

/** Editorial product recommendation block on the homepage: picks and featured products first. */
export function ShopSelection() {
  const { language } = useLanguage();
  const { data } = useProducts();
  const picks = [...(data || [])]
    .filter((p) => p.gift_eligible !== false)
    .sort((a, b) => Number(!!b.is_editors_pick) - Number(!!a.is_editors_pick) || Number(b.is_featured) - Number(a.is_featured))
    .slice(0, 8);
  return (
    <RelatedProducts
      title={language === 'de' ? 'Die BayernOriginal-Auswahl' : 'Shop the BayernOriginal Selection'}
      intro={language === 'de' ? 'Eine kuratierte Auswahl an Produkten außergewöhnlicher bayerischer Macher.' : 'A curated selection of products from exceptional Bavarian makers.'}
      products={picks}
      source="/"
      clickEvent="product_click"
      sourceType="homepage_selection"
      href="/gifts"
      linkLabel={language === 'de' ? 'Alle Geschenke entdecken' : 'Explore all gifts'}
      max={8}
      className="bg-background"
    />
  );
}
