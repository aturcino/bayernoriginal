import { describe, expect, it } from 'vitest';
import { cleanSvg, extractAssets, highResolutionPng, isPublicIpv4, matchesMaker, normalizeInstagram, publicHttpsUrl } from '../../supabase/functions/enrich-makers/extraction';

const parse = (html: string) => new DOMParser().parseFromString(html, 'text/html');
const base = 'https://maker.de/';

describe('official maker enrichment rules', () => {
  it('normalizes only actual Instagram profile links, never posts or guesses', () => {
    expect(normalizeInstagram('https://instagram.com/werkstatt/?igsh=123', base)).toBe('https://www.instagram.com/werkstatt/');
    for (const url of ['https://instagram.com/p/123', 'https://instagram.com/reel/123', 'https://instagram.com/explore/', 'https://instagram.com/share/foo', 'https://instagram.com.evil.com/maker']) expect(normalizeInstagram(url, base)).toBeNull();
    expect(extractAssets(parse('<p>No social links</p>'), base).instagram).toBeNull();
  });
  it('requires a maker name and city before accepting discovered websites', () => {
    expect(matchesMaker('Keramik Thomann-Igl in Nabburg', 'Keramik Thomann-Igl', 'Nabburg')).toBe(true);
    expect(matchesMaker('Keramik Thomann-Igl in Berlin', 'Keramik Thomann-Igl', 'Nabburg')).toBe(false);
    expect(matchesMaker('Different maker in Nabburg', 'Keramik Thomann-Igl', 'Nabburg')).toBe(false);
  });
  it('prioritizes header logos before Organization metadata and 128px icons', () => {
    const assets = extractAssets(parse('<header><img alt="Logo" src="/brand.png"><img alt="Partner logo" src="/partner.png"></header><script type="application/ld+json">{"@type":"Organization","logo":"/structured.png"}</script><link rel="icon" type="image/png" sizes="128x128" href="/icon.png"><link rel="icon" type="image/png" sizes="64x64" href="/small.png">'), base);
    expect(assets.logos).toEqual([{ url: 'https://maker.de/brand.png' }, { url: 'https://maker.de/structured.png' }, { url: 'https://maker.de/icon.png', icon: true }]);
  });
  it('leaves ambiguous multiple Instagram profiles for manual review', () => {
    expect(extractAssets(parse('<a href="https://instagram.com/one/">1</a><a href="https://instagram.com/two/">2</a>'), base).instagram).toBeNull();
  });
  it('recognizes theme headers and verifies undeclared icon sizes after download', () => {
    const assets = extractAssets(parse('<div class="fusion-tb-header"><img src="/logo.png"></div><link rel="apple-touch-icon" href="/touch.png">'), base);
    expect(assets.logos).toEqual([{ url: 'https://maker.de/logo.png' }, { url: 'https://maker.de/touch.png', icon: true }]);
  });
  it('rejects private hosts, credentials, and private DNS addresses', () => {
    for (const url of ['http://maker.de', 'https://127.0.0.1', 'https://[::1]', 'https://user:pass@maker.de', 'https://metadata.internal']) expect(() => publicHttpsUrl(url)).toThrow();
    for (const ip of ['10.0.0.1', '127.0.0.1', '169.254.169.254', '192.168.1.1', '172.16.1.1', '100.64.0.1']) expect(isPublicIpv4(ip)).toBe(false);
    expect(isPublicIpv4('8.8.8.8')).toBe(true);
  });
  it('keeps self-contained SVG logos and rejects active or external content', () => {
    expect(cleanSvg('<svg viewBox="0 0 10 10"><path d="M0 0h10v10z"/></svg>')).toContain('xmlns=');
    for (const svg of ['<svg><script>alert(1)</script></svg>', '<svg onload="alert(1)"></svg>', '<svg><image href="https://evil.test/x"/></svg>', '<svg><foreignObject>HTML</foreignObject></svg>']) expect(cleanSvg(svg)).toBeNull();
  });
  it('requires actual PNG dimensions of at least 128x128 for favicon fallback', () => {
    const bytes = new Uint8Array(24); bytes.set([137,80,78,71,13,10,26,10]);
    const view = new DataView(bytes.buffer); view.setUint32(16, 128); view.setUint32(20, 128);
    expect(highResolutionPng(bytes)).toBe(true);
    view.setUint32(16, 127); expect(highResolutionPng(bytes)).toBe(false);
  });
});