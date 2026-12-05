import { describe, expect, it } from 'vitest';
import { parseMakerSort, sortMakers, type SortableMaker } from '@/lib/makerSorting';

const maker = (name: string, extra: Partial<SortableMaker> = {}): SortableMaker => ({ name, ...extra });

describe('maker directory sorting', () => {
  it('puts ranked makers first in ascending numeric order', () => {
    const result = sortMakers([
      maker('Independent', { is_featured: true }),
      maker('Rank eight', { featured_rank: 8 }),
      maker('Rank one', { featured_rank: 1 }),
      maker('Rank two', { featured_rank: 2 }),
    ], 'curated');

    expect(result.map((item) => item.name)).toEqual(['Rank one', 'Rank two', 'Rank eight', 'Independent']);
  });

  it('puts independent featured makers ahead of larger non-featured brands, then alphabetically', () => {
    const result = sortMakers([
      maker('Zed Heritage', { is_featured: false }),
      maker('Zed Workshop', { is_featured: true }),
      maker('Alpha Heritage', { is_featured: false }),
      maker('Alpha Workshop', { is_featured: true }),
    ], 'curated');

    expect(result.map((item) => item.name)).toEqual(['Alpha Workshop', 'Zed Workshop', 'Alpha Heritage', 'Zed Heritage']);
  });

  it('sorts strictly A–Z when alphabetical is selected', () => {
    const result = sortMakers([
      maker('Zed', { featured_rank: 1, is_featured: true }),
      maker('Alpha', { is_featured: false }),
    ], 'alphabetical');

    expect(result.map((item) => item.name)).toEqual(['Alpha', 'Zed']);
  });

  it('uses curated sorting by default and for unknown URL values', () => {
    expect(parseMakerSort(null)).toBe('curated');
    expect(parseMakerSort('curated')).toBe('curated');
    expect(parseMakerSort('alphabetical')).toBe('alphabetical');
    expect(parseMakerSort('unexpected')).toBe('curated');
  });
});
