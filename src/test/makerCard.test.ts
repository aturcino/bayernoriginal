import { describe, expect, it } from 'vitest';
import { getMakerInitials } from '@/lib/makerCard';

describe('maker monograms', () => {
  it('uses the first two words for multi-word maker names', () => {
    expect(getMakerInitials('Alphornbauer Josef Wagner')).toBe('AJ');
    expect(getMakerInitials('Ginger Wood (Franz Keilhofer)')).toBe('GW');
  });

  it('supports single-word names, numbers, and German letters', () => {
    expect(getMakerInitials('ecopell')).toBe('E');
    expect(getMakerInitials('1260 GRAD Werkstatt für Keramik')).toBe('1G');
    expect(getMakerInitials('Ährige Ölmühle')).toBe('ÄÖ');
  });
});
