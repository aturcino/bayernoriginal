export type MakerSort = 'curated' | 'alphabetical';

export interface SortableMaker {
  name: string;
  is_featured?: boolean | null;
  featured_rank?: number | null;
}

export function parseMakerSort(value: string | null): MakerSort {
  return value === 'alphabetical' ? 'alphabetical' : 'curated';
}

const byName = <T extends SortableMaker>(a: T, b: T) => a.name.localeCompare(b.name, 'de');

export function sortMakers<T extends SortableMaker>(makers: T[], sort: MakerSort): T[] {
  return [...makers].sort((a, b) => {
    if (sort === 'alphabetical') return byName(a, b);

    const aRank = a.featured_rank ?? Number.POSITIVE_INFINITY;
    const bRank = b.featured_rank ?? Number.POSITIVE_INFINITY;
    if (aRank !== bRank) return aRank - bRank;
    if (aRank !== Number.POSITIVE_INFINITY) return byName(a, b);

    return Number(Boolean(b.is_featured)) - Number(Boolean(a.is_featured)) || byName(a, b);
  });
}
