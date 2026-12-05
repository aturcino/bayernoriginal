import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { createClient } from 'npm:@supabase/supabase-js@2';
import { z } from 'npm:zod@3';
import { parseHTML } from 'npm:linkedom@0.18.12';
import { cleanSvg, extractAssets, highResolutionPng, isDirectoryUrl, matchesMaker, publicHttpsUrl, rasterType } from './extraction.ts';
import { fetchPublic } from './network.ts';

const Body = z.object({ maker_id: z.string().uuid() }).strict();
const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
class ProviderError extends Error {
  constructor(public status: number, public details: string) { super(`Website search failed [${status}]: ${details}`); }
}

Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
  try {
    const backendUrl = Deno.env.get('SUPABASE_URL');
    const anonKey = Deno.env.get('SUPABASE_ANON_KEY');
    const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    if (!backendUrl || !anonKey || !serviceKey) return json({ error: 'Enrichment is not configured' }, 503);
    const authorization = req.headers.get('Authorization') || '';
    if (!authorization.startsWith('Bearer ')) return json({ error: 'Sign in required' }, 401);
    const auth = createClient(backendUrl, anonKey, { global: { headers: { Authorization: authorization } } });
    const { data: { user }, error: authError } = await auth.auth.getUser(authorization.slice(7));
    if (authError || !user) return json({ error: 'Sign in required' }, 401);
    const db = createClient(backendUrl, serviceKey);
    const { data: admin, error: roleError } = await db.rpc('has_role', { _user_id: user.id, _role: 'admin' });
    if (roleError || admin !== true) return json({ error: 'Administrator access required' }, 403);
    const parsed = Body.safeParse(await req.json().catch(() => null));
    if (!parsed.success) return json({ error: 'A valid maker ID is required' }, 400);
    const { data: maker, error } = await db.from('brands').select('id,name,town,website,instagram_url,logo_url').eq('id', parsed.data.maker_id).maybeSingle();
    if (error) throw error;
    if (!maker) return json({ error: 'Maker not found' }, 404);
    if (maker.website && maker.instagram_url && maker.logo_url) return json({ id: maker.id, name: maker.name, updated: [], notes: ['All fields already present'] });

    const notes: string[] = [];
    let site: { bytes: Uint8Array; url: string; type: string } | null = null;
    if (maker.website) {
      if (isDirectoryUrl(maker.website)) return json({ id: maker.id, name: maker.name, updated: [], notes: ['Existing link is a directory, not an official maker website; manual review required'] });
      site = await fetchPublic(maker.website.replace(/^http:/, 'https:'), 2 * 1024 * 1024);
    } else {
      const key = Deno.env.get('FIRECRAWL_API_KEY');
      const gatewayKey = Deno.env.get('LOVABLE_API_KEY');
      if (!key || !gatewayKey) return json({ error: 'Connect Firecrawl to find missing websites' }, 503);
      const response = await fetch('https://connector-gateway.lovable.dev/firecrawl/v2/search', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${gatewayKey}`, 'X-Connection-Api-Key': key },
        body: JSON.stringify({ query: `${maker.name} ${maker.town || ''} offizielle Website Impressum`, limit: 5, lang: 'de', country: 'DE' }),
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok) {
        const details = await response.text();
        console.error(`Website search failed [${response.status}]: ${details}`);
        throw new ProviderError(response.status, details);
      }
      const result = await response.json();
      if (result.success === false) throw new ProviderError(502, JSON.stringify(result));
      for (const candidate of result.data?.web || []) {
        try {
          const url = publicHttpsUrl(candidate.url.replace(/^http:/, 'https:'));
          if (!/\.(de|com)$/.test(url.hostname) || isDirectoryUrl(url.href)) continue;
          const homepage = await fetchPublic(`${url.origin}/`, 2 * 1024 * 1024);
          const { document } = parseHTML(new TextDecoder().decode(homepage.bytes));
          if (matchesMaker(document.body?.textContent || document.documentElement.textContent || '', maker.name, maker.town)) { site = homepage; break; }
        } catch { /* Unverified candidates are never saved. */ }
      }
    }
    if (!site) return json({ id: maker.id, name: maker.name, updated: [], notes: ['No official website could be verified'] });
    if (!site.type.includes('text/html')) return json({ id: maker.id, name: maker.name, updated: [], notes: ['Website did not return HTML'] });
    if (isDirectoryUrl(site.url)) return json({ id: maker.id, name: maker.name, updated: [], notes: ['Website redirected to a third-party directory'] });
    const { document } = parseHTML(new TextDecoder().decode(site.bytes));
    const assets = extractAssets(document as unknown as Document, site.url);
    const patch: Record<string, string> = {};
    if (!maker.website) patch.website = site.url;
    if (!maker.instagram_url && assets.instagram) patch.instagram_url = assets.instagram;
    if (!maker.instagram_url && !assets.instagram) notes.push('No unambiguous official Instagram profile found');
    if (!maker.logo_url) {
      for (const candidate of assets.logos.slice(0, 8)) {
        try {
          let bytes: Uint8Array;
          let type: string;
          let ext: string;
          if (candidate.svg) {
            bytes = new TextEncoder().encode(candidate.svg); type = 'image/svg+xml'; ext = 'svg';
          } else if (candidate.url) {
            const file = await fetchPublic(candidate.url, 2 * 1024 * 1024);
            const raster = rasterType(file.bytes);
            if (raster) {
              if (candidate.icon && !highResolutionPng(file.bytes)) continue;
              bytes = file.bytes; type = raster.type; ext = raster.ext;
            } else {
              if (candidate.icon) continue;
              const svg = cleanSvg(new TextDecoder().decode(file.bytes).replace(/^\s*<\?xml[^>]*>\s*/i, ''));
              if (!svg) continue;
              bytes = new TextEncoder().encode(svg); type = 'image/svg+xml'; ext = 'svg';
            }
          } else continue;
          if (!bytes.length || bytes.length > 2 * 1024 * 1024) continue;
          // Existing public storage is approved; no remote image hotlinks reach the directory.
          const path = `maker-logos/${maker.id}.${ext}`;
          const { error: uploadError } = await db.storage.from('brand-assets').upload(path, bytes, { contentType: type, upsert: true, cacheControl: '3600' });
          if (uploadError) throw uploadError;
          patch.logo_url = db.storage.from('brand-assets').getPublicUrl(path).data.publicUrl;
          break;
        } catch (failure) { notes.push(`Logo candidate skipped: ${failure instanceof Error ? failure.message : 'download failed'}`); }
      }
      if (!patch.logo_url) notes.push('No clean logo found; monogram preserved');
    }
    // Compare-and-set each missing field; do not overwrite concurrent manual edits.
    const updated: string[] = [];
    for (const [field, value] of Object.entries(patch)) {
      const { data: saved, error: saveError } = await db.from('brands').update({ [field]: value }).eq('id', maker.id).or(`${field}.is.null,${field}.eq.`).select('id');
      if (saveError) throw saveError;
      if (saved?.length) updated.push(field);
    }
    return json({ id: maker.id, name: maker.name, updated, notes });
  } catch (error) {
    if (error instanceof ProviderError) return json({ error: 'Website search failed', status: error.status, details: error.details }, error.status);
    return json({ error: error instanceof Error ? error.message : 'Enrichment failed' }, 500);
  }
});