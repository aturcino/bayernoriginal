// Pure helpers shared with the rule tests; remote HTML is always untrusted.
export function normalizeInstagram(value: string, base: string): string | null {
  try {
    const url = new URL(value, base);
    if (!['instagram.com', 'www.instagram.com'].includes(url.hostname.toLowerCase())) return null;
    const parts = url.pathname.split('/').filter(Boolean);
    const handle = parts[0];
    if (parts.length !== 1 || !handle || /^(p|reel|reels|explore|share|stories|accounts|direct|about)$/i.test(handle)) return null;
    if (!/^[a-z0-9._]{1,30}$/i.test(handle)) return null;
    return `https://www.instagram.com/${handle}/`;
  } catch { return null; }
}

export function publicHttpsUrl(value: string): URL {
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.username || url.password || (url.port && url.port !== '443')) throw new Error('Only public HTTPS URLs are allowed');
  const host = url.hostname.toLowerCase();
  if (!host.includes('.') || /[\[\]:]/.test(host) || /^\d+(\.\d+){3}$/.test(host) || /\.(localhost|local|internal|test|invalid)$/.test(host)) throw new Error('Private hosts are not allowed');
  url.hash = '';
  return url;
}

export function isPublicIpv4(ip: string): boolean {
  const parts = ip.split('.').map(Number);
  if (parts.length !== 4 || parts.some(p => !Number.isInteger(p) || p < 0 || p > 255)) return false;
  const [a, b] = parts;
  return !(a === 0 || a === 10 || a === 127 || a >= 224 ||
    (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && (b === 168 || b === 0 || b === 2)) ||
    (a === 100 && b >= 64 && b <= 127) || (a === 198 && (b === 18 || b === 19 || b === 51)) || (a === 203 && b === 0));
}

const normalize = (value: string) => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
export function matchesMaker(text: string, name: string, town: string | null): boolean {
  const clean = normalize(text);
  const words = name.replace(/\([^)]*\)/g, '').split(/\s+/).map(normalize).filter(w => w.length >= 4);
  return words.length > 0 && words.every(word => clean.includes(word)) && !!town && clean.includes(normalize(town));
}

export function isDirectoryUrl(value: string): boolean {
  const host = new URL(value).hostname.replace(/^www\./, '');
  return ['instagram.com', 'facebook.com', 'google.com', 'google.de', 'waldmanufakturen.de', 'handwerksradar.de', 'berchtesgaden.de', 'tripadvisor.de', 'yelp.de', 'wikipedia.org'].some(d => host === d || host.endsWith(`.${d}`));
}

export type LogoCandidate = { url?: string; svg?: string; icon?: boolean };
// Document is supplied by an HTML parser, not by the browser's live DOM.
export function extractAssets(document: Document, base: string): { instagram: string | null; logos: LogoCandidate[] } {
  const profiles = new Set<string>();
  for (const anchor of Array.from(document.querySelectorAll('a[href]'))) {
    const url = normalizeInstagram(anchor.getAttribute('href') || '', base);
    if (url) profiles.add(url);
  }
  const logos: LogoCandidate[] = [];
  const resolve = (value: string | null) => {
    try { return value ? publicHttpsUrl(new URL(value, base).href).href : null; } catch { return null; }
  };
  const headerSelector = 'header, nav, [role="banner"], [role="navigation"], div[class*="header"], div[id*="header"]';
  const headerAssets = new Set<Element>();
  for (const header of Array.from(document.querySelectorAll(headerSelector))) {
    for (const el of Array.from(header.querySelectorAll('img, svg'))) headerAssets.add(el);
  }
  for (const el of headerAssets) {
    const hints = [el.getAttribute('alt'), el.getAttribute('id'), el.getAttribute('class'), el.getAttribute('src'), el.parentElement?.getAttribute('class'), el.parentElement?.getAttribute('id')].join(' ');
    if (!/logo/i.test(hints) || /paypal|visa|mastercard|payment|partner|sponsor|trust|badge/i.test(hints)) continue;
    if (el.tagName.toLowerCase() === 'svg') {
      const svg = cleanSvg(el.outerHTML);
      if (svg) logos.push({ svg });
    } else {
      const url = resolve(el.getAttribute('src') || el.getAttribute('data-src'));
      if (url) logos.push({ url });
    }
  }
  const visit = (node: unknown) => {
    if (Array.isArray(node)) { node.forEach(visit); return; }
    if (!node || typeof node !== 'object') return;
    const record = node as Record<string, unknown>;
    const types = Array.isArray(record['@type']) ? record['@type'] : [record['@type']];
    if (types.some(t => t === 'Organization' || t === 'Brand')) {
      const logo = record.logo;
      const value = typeof logo === 'string' ? logo : logo && typeof logo === 'object' ? (logo as Record<string, unknown>).url || (logo as Record<string, unknown>).contentUrl : null;
      const url = typeof value === 'string' ? resolve(value) : null;
      if (url) logos.push({ url });
    }
    Object.values(record).forEach(visit);
  };
  for (const script of Array.from(document.querySelectorAll('script[type="application/ld+json"]'))) {
    try { visit(JSON.parse(script.textContent || '')); } catch { /* malformed metadata */ }
  }
  for (const icon of Array.from(document.querySelectorAll('link[rel]'))) {
    const rel = icon.getAttribute('rel') || '';
    if (!/^(apple-touch-icon|icon)$/i.test(rel)) continue;
    if (rel === 'icon' && icon.getAttribute('type') !== 'image/png' && !/\.png(?:\?|$)/i.test(icon.getAttribute('href') || '')) continue;
    const size = (icon.getAttribute('sizes') || '').match(/(\d+)x(\d+)/);
    if (size && (Number(size[1]) < 128 || Number(size[2]) < 128)) continue;
    // Missing size declarations are checked against the downloaded PNG dimensions.
    const url = resolve(icon.getAttribute('href'));
    if (url) logos.push({ url, icon: true });
  }
  // Ambiguous multi-profile sites need manual review, not an arbitrary guess.
  return { instagram: profiles.size === 1 ? [...profiles][0] : null, logos };
}

export function cleanSvg(svg: string): string | null {
  // Reject active content, external resources and CSS entirely; keep only self-contained artwork.
  if (!/^\s*<svg[\s>]/i.test(svg) || !/<\/svg>\s*$/i.test(svg)) return null;
  if (/<!|<\?|<(script|foreignObject|style|image|iframe|object|embed|a|animate|set)\b|\son\w+\s*=|\sstyle\s*=|url\s*\(|(?:href|src)\s*=\s*["'](?!#)/i.test(svg)) return null;
  return svg.includes('xmlns=') ? svg : svg.replace(/<svg\b/i, '<svg xmlns="http://www.w3.org/2000/svg"');
}

export function rasterType(bytes: Uint8Array): { type: string; ext: string } | null {
  if (bytes.length < 24) return null;
  if (bytes.slice(0, 8).every((b, i) => b === [137,80,78,71,13,10,26,10][i])) return { type: 'image/png', ext: 'png' };
  if (bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255) return { type: 'image/jpeg', ext: 'jpg' };
  if (new TextDecoder().decode(bytes.slice(0, 4)) === 'RIFF' && new TextDecoder().decode(bytes.slice(8, 12)) === 'WEBP') return { type: 'image/webp', ext: 'webp' };
  return null;
}

export function highResolutionPng(bytes: Uint8Array): boolean {
  if (rasterType(bytes)?.ext !== 'png') return false;
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  return view.getUint32(16) >= 128 && view.getUint32(20) >= 128;
}