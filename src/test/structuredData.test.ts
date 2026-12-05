import { describe, it, expect } from 'vitest';
import { buildDirectoryJsonLd, serializeJsonLd } from '@/lib/structuredData';

const maker = { name: 'Sennerei', description_en: 'Cheese', description_de: 'Käse', town: 'Kempten', admin_region: 'schwaben', website: 'https://x.de', instagram_url: null, brand_categories: [{ categories: { slug: 'food' } }] };

describe('directory JSON-LD', () => {
  it('lists shown makers with positions and omits empty properties', () => {
    const g = buildDirectoryJsonLd([maker], 'de')['@graph'] as any[];
    const list = g.find((e) => e['@type'] === 'ItemList');
    expect(list.numberOfItems).toBe(1);
    const item = list.itemListElement[0].item;
    expect(list.itemListElement[0].position).toBe(1);
    expect(item.description).toBe('Käse');
    expect(item.address).toEqual({ '@type': 'PostalAddress', addressLocality: 'Kempten', addressRegion: 'Schwaben', addressCountry: 'DE' });
    expect(item.knowsAbout).toEqual(['Essen & Trinken']);
    expect('sameAs' in item).toBe(false);
  });
  it('escapes script-breaking characters', () => {
    expect(serializeJsonLd({ a: '</script>' })).not.toContain('</script>');
  });
});
