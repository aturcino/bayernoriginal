import { describe, expect, it } from 'vitest';
import { getMakerInitials, hasMakerLogo, isLightMakerLogo } from '@/lib/makerCard';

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

describe('maker logo display', () => {
  it('shows white logos, marked with #light, on a dark box', () => {
    expect(isLightMakerLogo('/__l5e/assets-v1/x/cumpanum.webp#light')).toBe(true);
    expect(isLightMakerLogo('/__l5e/assets-v1/x/alpenhain.webp')).toBe(false);
    expect(isLightMakerLogo(null)).toBe(false);
  });

  it('falls back to the name placeholder without a real logo', () => {
    expect(hasMakerLogo(null)).toBe(false);
    expect(hasMakerLogo('https://x/bo-placeholder.png')).toBe(false);
    expect(hasMakerLogo('/__l5e/assets-v1/x/lowa.webp#light')).toBe(true);
  });
});
