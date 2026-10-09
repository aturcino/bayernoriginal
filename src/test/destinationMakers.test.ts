import { describe, it, expect } from 'vitest';
import { makersForDestination, makersInRegion } from '@/lib/destinationMakers';

const tegernsee = { id: 't', slug: 'tegernsee', name_en: 'Tegernsee', name_de: 'Tegernsee' };
const ingolstadt = { id: 'i', slug: 'ingolstadt', name_en: 'Ingolstadt', name_de: 'Ingolstadt' };
const munich = { id: 'm', slug: 'munich', name_en: 'Munich', name_de: 'München' };
const makers = [
  { id: '1', town: 'Munich', region_key: 'oberbayern', destination_id: 'm' },
  { id: '2', town: 'Schliersee', region_key: 'oberbayern' },
  { id: '3', town: 'München', region_key: 'oberbayern' },
  { id: '4', town: 'Munich', region_key: 'oberbayern', destination_id: 'x' },
  { id: '1', town: 'Munich', region_key: 'oberbayern', destination_id: 'm' },
];

describe('makersForDestination', () => {
  it('does not share region makers across unrelated destinations', () => {
    expect(makersForDestination(makers, tegernsee)).toEqual([]);
    expect(makersForDestination(makers, ingolstadt)).toEqual([]);
  });
  it('uses explicit links and exact town, dedupes, respects other links', () => {
    expect(makersForDestination(makers, munich).map((m) => m.id)).toEqual(['1', '3']);
  });
  it('region list is deduped and keyed only by region_key', () => {
    expect(makersInRegion(makers, 'oberbayern').map((m) => m.id)).toEqual(['1', '2', '3', '4']);
    expect(makersInRegion(makers, null)).toEqual([]);
  });
});
