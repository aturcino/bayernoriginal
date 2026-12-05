import { isPublicIpv4, publicHttpsUrl } from './extraction.ts';

export async function fetchPublic(value: string, limit: number): Promise<{ bytes: Uint8Array; url: string; type: string }> {
  let url = publicHttpsUrl(value);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    for (let hop = 0; hop < 5; hop++) {
      // Reject all IP literals and private DNS answers, including redirect destinations.
      const addresses = await Deno.resolveDns(url.hostname, 'A');
      if (!addresses.length || addresses.some(ip => !isPublicIpv4(ip))) throw new Error('Private DNS target rejected');
      const ipv6 = await Deno.resolveDns(url.hostname, 'AAAA').catch(() => []);
      if (ipv6.some(ip => !/^2[0-9a-f]{3}:/i.test(ip))) throw new Error('Private IPv6 target rejected');
      const response = await fetch(url, { redirect: 'manual', signal: controller.signal, headers: { 'User-Agent': 'BayernOriginal-MakerEnrichment/1.0' } });
      if ([301,302,303,307,308].includes(response.status)) {
        await response.body?.cancel();
        const next = response.headers.get('location');
        if (!next) throw new Error('Redirect without destination');
        const destination = new URL(next, url);
        // Older official sites advertise HTTP redirects; attempt their HTTPS equivalent only.
        if (destination.protocol === 'http:') destination.protocol = 'https:';
        url = publicHttpsUrl(destination.href);
        continue;
      }
      if (response.status !== 200) { await response.body?.cancel(); throw new Error(`Website returned HTTP ${response.status}`); }
      if (Number(response.headers.get('content-length')) > limit) { await response.body?.cancel(); throw new Error('Remote file is too large'); }
      const reader = response.body?.getReader();
      if (!reader) throw new Error('Empty response');
      const chunks: Uint8Array[] = [];
      let size = 0;
      while (true) {
        const { done, value: chunk } = await reader.read();
        if (done) break;
        size += chunk.length;
        if (size > limit) { await reader.cancel(); throw new Error('Remote file is too large'); }
        chunks.push(chunk);
      }
      const bytes = new Uint8Array(size);
      let offset = 0;
      for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
      return { bytes, url: url.href, type: response.headers.get('content-type') || '' };
    }
    throw new Error('Too many redirects');
  } finally { clearTimeout(timer); }
}