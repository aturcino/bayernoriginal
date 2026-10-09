// Single rule for which makers belong to a destination page.
// A maker is "in" a destination only via an explicit destination_id link,
// or (when unlinked) when its stored town exactly equals the place name.
// Never by shared region, proximity, category, or loose text.

export interface MakerLike {
  id: string;
  destination_id?: string | null;
  town?: string | null;
  region_key?: string | null;
}

export interface DestinationLike {
  id: string;
  slug: string;
  name_en: string;
  name_de: string;
}

export const normPlace = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ue/g, 'u').replace(/[^a-z]/g, '');

export function makersForDestination<T extends MakerLike>(makers: T[], dest: DestinationLike): T[] {
  const names = new Set([dest.name_en, dest.name_de, dest.slug].filter(Boolean).map((n) => normPlace(String(n))));
  const seen = new Set<string>();
  return makers.filter((m) => {
    if (seen.has(m.id)) return false;
    const ok = m.destination_id ? m.destination_id === dest.id : !!m.town && names.has(normPlace(m.town));
    if (ok) seen.add(m.id);
    return ok;
  });
}

export function makersInRegion<T extends MakerLike>(makers: T[], regionKey?: string | null): T[] {
  if (!regionKey) return [];
  const seen = new Set<string>();
  return makers.filter((m) => m.region_key === regionKey && !seen.has(m.id) && (seen.add(m.id), true));
}
