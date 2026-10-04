import { useMemo, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import type { Tables } from '@/integrations/supabase/types';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { toast } from 'sonner';
import { REGIONS } from '@/data/regions';
import {
  BANDS, BEZIRKE, COVERAGE_GROUPS, CRITERIA, EXCLUSIONS, GROWTH_TARGET, OPPORTUNITY_FLAGS, ORIGIN_LABELS, QC_CHECKS,
  SELECTED_STATUSES, STATUSES, TAXONOMY, band, bezirkOf, totalScore,
} from '@/lib/makerScoring';

type Candidate = Tables<'maker_candidates'>;
type Brand = Tables<'brands'>;
const statusLabel = (s: string) => STATUSES.find(([k]) => k === s)?.[1] || s;
const sel = 'w-full h-9 rounded-md border border-input bg-background px-2 text-sm';

function useData() {
  return useQuery({
    queryKey: ['maker-pipeline'],
    queryFn: async () => {
      const since = new Date(Date.now() - 90 * 86400000).toISOString();
      const [c, b, v, k] = await Promise.all([
        supabase.from('maker_candidates').select('*').order('updated_at', { ascending: false }),
        supabase.from('brands').select('*').order('name'),
        supabase.from('content_views').select('content_id').eq('content_type', 'maker').gte('created_at', since).limit(10000),
        supabase.from('outbound_clicks').select('brand_id').gte('created_at', since).limit(10000),
      ]);
      if (c.error) throw c.error;
      return { candidates: c.data || [], brands: b.data || [], views: v.data || [], clicks: k.data || [] };
    },
  });
}

export default function MakerPipeline() {
  const { data, isLoading } = useData();
  const [editing, setEditing] = useState<Candidate | 'new' | null>(null);
  const [f, setF] = useState({ status: '', category: '', bezirk: '', band: '', q: '' });
  const candidates = data?.candidates || [];
  const brands = data?.brands || [];

  const rows = candidates.filter((c) => {
    const t = totalScore(c);
    return (!f.status || c.status === f.status) && (!f.category || c.category === f.category) && (!f.bezirk || bezirkOf(c) === f.bezirk)
      && (!f.band || band(t) === f.band || (f.band === 'unscored' && t == null)) && (!f.q || c.name.toLowerCase().includes(f.q.toLowerCase()));
  });

  return (
    <AdminLayout>
      <div className="mb-6">
        <h1 className="font-display text-3xl font-semibold">Maker Pipeline</h1>
        <p className="text-muted-foreground text-sm">Discover → Screen → Research → Score → Editorial review → Contact → Onboard. Internal only — scores are never published.</p>
      </div>
      <Tabs defaultValue="pipeline">
        <TabsList><TabsTrigger value="pipeline">Candidates</TabsTrigger><TabsTrigger value="growth">BayernOriginal 50</TabsTrigger><TabsTrigger value="framework">Framework</TabsTrigger></TabsList>

        <TabsContent value="pipeline" className="space-y-4">
          <div className="flex flex-wrap gap-2 items-end">
            <Input placeholder="Search name" className="w-48 h-9" value={f.q} onChange={(e) => setF({ ...f, q: e.target.value })} />
            <select aria-label="Status" className={sel + ' w-44'} value={f.status} onChange={(e) => setF({ ...f, status: e.target.value })}><option value="">All statuses</option>{STATUSES.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
            <select aria-label="Category" className={sel + ' w-48'} value={f.category} onChange={(e) => setF({ ...f, category: e.target.value })}><option value="">All categories</option>{Object.keys(TAXONOMY).map((k) => <option key={k}>{k}</option>)}</select>
            <select aria-label="Regierungsbezirk" className={sel + ' w-44'} value={f.bezirk} onChange={(e) => setF({ ...f, bezirk: e.target.value })}><option value="">All regions</option>{[...BEZIRKE, 'Franconia (unspecified)', 'Unknown'].map((k) => <option key={k}>{k}</option>)}</select>
            <select aria-label="Score band" className={sel + ' w-44'} value={f.band} onChange={(e) => setF({ ...f, band: e.target.value })}><option value="">All scores</option>{Object.entries(BANDS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}<option value="unscored">Not yet scored</option></select>
            <Button size="sm" className="ml-auto" onClick={() => setEditing('new')}>Add candidate</Button>
          </div>
          <Card><CardContent className="p-0">
            {isLoading ? <p className="p-4 text-sm text-muted-foreground">Loading…</p> : (
              <table className="w-full text-sm">
                <thead><tr className="text-left text-muted-foreground border-b"><th className="p-3">Maker</th><th>Category</th><th>Region</th><th>Status</th><th>Origin</th><th className="text-right p-3">Score</th></tr></thead>
                <tbody>
                  {rows.map((c) => { const t = totalScore(c); const b = band(t); return (
                    <tr key={c.id} className="border-b last:border-0 hover:bg-muted/40 cursor-pointer" onClick={() => setEditing(c)}>
                      <td className="p-3"><div className="font-medium">{c.name}</div><div className="text-xs text-muted-foreground">{c.source}{c.brand_id ? ' · published' : ''}{c.exclusions.length ? ' · exclusion flagged' : ''}</div></td>
                      <td>{c.category || '—'}</td><td>{bezirkOf(c)}</td><td>{statusLabel(c.status)}</td>
                      <td>{c.origin_label ? ORIGIN_LABELS[c.origin_label as keyof typeof ORIGIN_LABELS]?.en : '—'}</td>
                      <td className="text-right p-3">{t == null ? <span className="text-muted-foreground">—</span> : <><span className="font-semibold">{t}</span><div className="text-xs text-muted-foreground">{b && BANDS[b]}</div></>}</td>
                    </tr>); })}
                  {rows.length === 0 && <tr><td colSpan={6} className="p-4 text-muted-foreground">No candidates match.</td></tr>}
                </tbody>
              </table>
            )}
          </CardContent></Card>
        </TabsContent>

        <TabsContent value="growth"><Growth candidates={candidates} brands={brands} views={data?.views || []} clicks={data?.clicks || []} /></TabsContent>
        <TabsContent value="framework"><Framework /></TabsContent>
      </Tabs>
      {editing && <Editor candidate={editing === 'new' ? null : editing} brands={brands} onClose={() => setEditing(null)} />}
    </AdminLayout>
  );
}

function Stat({ label, value, note }: { label: string; value: string | number; note?: string }) {
  return <Card><CardContent className="p-4"><p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p><p className="font-display text-3xl font-semibold">{value}</p>{note && <p className="text-xs text-muted-foreground">{note}</p>}</CardContent></Card>;
}

function Growth({ candidates, brands, views, clicks }: { candidates: Candidate[]; brands: Brand[]; views: { content_id: string }[]; clicks: { brand_id: string | null }[] }) {
  const selected = candidates.filter((c) => SELECTED_STATUSES.includes(c.status));
  const scores = candidates.map(totalScore).filter((n): n is number => n != null);
  const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null;
  const madeIn = brands.filter((b) => b.is_active && b.origin_label === 'made_in_bavaria' && b.origin_note?.trim()).length;
  const pipeline = candidates.filter((c) => ['candidate', 'researching', 'needs_verification'].includes(c.status)).length;
  const review = candidates.filter((c) => c.status === 'reviewed' || band(totalScore(c)) === 'review').length;

  const coverage = Object.entries(COVERAGE_GROUPS).map(([g, bz]) => ({ g, n: selected.filter((c) => bz.includes(bezirkOf(c)) || (g === 'Franconia' && bezirkOf(c).startsWith('Franconia'))).length }));
  const unknownLoc = selected.filter((c) => bezirkOf(c) === 'Unknown').length;
  const cats = Object.keys(TAXONOMY).map((k) => {
    const n = selected.filter((c) => c.category === k).length;
    const p = candidates.filter((c) => c.category === k && !SELECTED_STATUSES.includes(c.status) && c.status !== 'rejected').length;
    return { k, n, p, level: n === 0 ? 'High opportunity' : n <= 2 ? 'Opportunity' : n >= 6 ? 'Strong coverage' : 'Covered' };
  });
  const commercial = candidates.filter((c) => c.opportunity_flags.length >= 3 && !['rejected', 'onboarded'].includes(c.status))
    .sort((a, b) => b.opportunity_flags.length - a.opportunity_flags.length || (totalScore(b) || 0) - (totalScore(a) || 0)).slice(0, 10);
  const nextContact = candidates.filter((c) => ['reviewed', 'selected'].includes(c.status) && !c.brand_id).sort((a, b) => (totalScore(b) || 0) - (totalScore(a) || 0)).slice(0, 8);

  const vm = new Map<string, number>(); views.forEach((v) => vm.set(v.content_id, (vm.get(v.content_id) || 0) + 1));
  const cm = new Map<string, number>(); clicks.forEach((c) => c.brand_id && cm.set(c.brand_id, (cm.get(c.brand_id) || 0) + 1));
  const interest = brands.filter((b) => b.is_active).map((b) => ({ name: b.name, v: vm.get(b.id) || 0, c: cm.get(b.id) || 0 })).filter((r) => r.v || r.c).sort((a, b) => b.c - a.c || b.v - a.v).slice(0, 10);

  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground">Goal: {GROWTH_TARGET} carefully selected makers across Bavaria — quality first, no forced balance. Internal only.</p>
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-3">
        <Stat label="Selected" value={`${selected.length} / ${GROWTH_TARGET}`} note="Selected → Onboarded" />
        <Stat label="Published makers" value={brands.filter((b) => b.is_active).length} />
        <Stat label="In research" value={pipeline} />
        <Stat label="Under review" value={review} />
        <Stat label="Avg. score" value={avg ?? '—'} note={`${scores.length} scored`} />
        <Stat label="Verified Made in Bavaria" value={madeIn} />
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <Card><CardHeader><CardTitle className="text-lg">Current maker coverage</CardTitle></CardHeader><CardContent>
          <table className="w-full text-sm"><tbody>{coverage.map((r) => <tr key={r.g} className="border-t"><td className="py-1.5">{r.g}</td><td className="text-right font-semibold">{r.n}</td><td className="text-right text-xs text-muted-foreground w-36">{r.n === 0 ? 'Underrepresented' : r.n <= 2 ? 'Opportunity' : ''}</td></tr>)}
            {unknownLoc > 0 && <tr className="border-t"><td className="py-1.5 text-muted-foreground">Location unknown</td><td className="text-right">{unknownLoc}</td><td /></tr>}</tbody></table>
          <p className="text-xs text-muted-foreground mt-3">City / rural: {selected.filter((c) => c.area_type === 'city').length} city · {selected.filter((c) => c.area_type === 'rural').length} rural · {selected.filter((c) => !c.area_type).length} not set</p>
        </CardContent></Card>
        <Card><CardHeader><CardTitle className="text-lg">Category opportunities</CardTitle></CardHeader><CardContent>
          <table className="w-full text-sm"><thead><tr className="text-left text-muted-foreground"><th>Category</th><th className="text-right">Selected</th><th className="text-right">In pipeline</th><th className="text-right">Status</th></tr></thead>
            <tbody>{cats.map((r) => <tr key={r.k} className="border-t"><td className="py-1.5">{r.k}</td><td className="text-right">{r.n}</td><td className="text-right">{r.p}</td><td className="text-right text-xs">{r.level}</td></tr>)}</tbody></table>
        </CardContent></Card>
        <Card><CardHeader><CardTitle className="text-lg">Contact next</CardTitle><p className="text-xs text-muted-foreground">Reviewed or selected, not yet published, by score.</p></CardHeader><CardContent>
          {nextContact.length === 0 ? <p className="text-sm text-muted-foreground">None yet.</p> : <ul className="text-sm space-y-1">{nextContact.map((c) => <li key={c.id} className="flex justify-between"><span>{c.name}</span><span className="text-muted-foreground">{totalScore(c) ?? '—'}</span></li>)}</ul>}
        </CardContent></Card>
        <Card><CardHeader><CardTitle className="text-lg">Commercial opportunities</CardTitle><p className="text-xs text-muted-foreground">Three or more opportunity flags.</p></CardHeader><CardContent>
          {commercial.length === 0 ? <p className="text-sm text-muted-foreground">Flag candidates in the editor to populate this.</p> : <ul className="text-sm space-y-1">{commercial.map((c) => <li key={c.id}><span className="font-medium">{c.name}</span> <span className="text-xs text-muted-foreground">{c.opportunity_flags.map((k) => OPPORTUNITY_FLAGS.find(([x]) => x === k)?.[1]).join(', ')}</span></li>)}</ul>}
        </CardContent></Card>
        <Card className="lg:col-span-2"><CardHeader><CardTitle className="text-lg">Maker interest (90 days)</CardTitle></CardHeader><CardContent>
          {interest.length === 0 ? <p className="text-sm text-muted-foreground">No data yet.</p> : <table className="w-full text-sm"><thead><tr className="text-left text-muted-foreground"><th>Maker</th><th className="text-right">Page views</th><th className="text-right">Shop clicks</th></tr></thead><tbody>{interest.map((r) => <tr key={r.name} className="border-t"><td className="py-1.5">{r.name}</td><td className="text-right">{r.v}</td><td className="text-right">{r.c}</td></tr>)}</tbody></table>}
        </CardContent></Card>
      </div>
    </div>
  );
}

function Framework() {
  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <Card><CardHeader><CardTitle className="text-lg">Weighted criteria (0–5 each)</CardTitle></CardHeader><CardContent className="space-y-2 text-sm">
        {CRITERIA.map((c) => <div key={c.key}><span className="font-medium">{c.label} — {c.weight}%</span><p className="text-muted-foreground text-xs">{c.hint}</p></div>)}
        <p className="pt-2 text-xs">80–100 Selected · 70–79 Review · 60–69 Watchlist · below 60 Do not select (manual override only).</p>
      </CardContent></Card>
      <Card><CardHeader><CardTitle className="text-lg">Rules</CardTitle></CardHeader><CardContent className="space-y-3 text-sm">
        <p><span className="font-medium">Hard exclusions:</span> {EXCLUSIONS.map(([, l]) => l).join(' · ')}. Some production outside Bavaria is not an exclusion — transparency is.</p>
        <p><span className="font-medium">Origin labels:</span> Made in Bavaria (produced here, supportable) · Designed in Bavaria (design here, made elsewhere) · Bavarian Origin (ingredients, materials, craft, heritage). Never interchangeable; shown publicly only with a verification note.</p>
        <p><span className="font-medium">Editorial independence:</span> paying never makes a maker “Selected”; not paying never removes a selected maker.</p>
        <p><span className="font-medium">Unknown facts:</span> mark “Needs Verification” — never guess.</p>
      </CardContent></Card>
    </div>
  );
}

function Editor({ candidate, brands, onClose }: { candidate: Candidate | null; brands: Brand[]; onClose: () => void }) {
  const qc = useQueryClient();
  const [c, setC] = useState<Partial<Candidate>>(candidate || { name: '', status: 'candidate', source: 'manual', exclusions: [], qc_checks: [], opportunity_flags: [], source_urls: [] });
  const linked = brands.find((b) => b.id === c.brand_id);
  const [pub, setPub] = useState({ origin_label: linked?.origin_label || '', origin_note: linked?.origin_note || '', why_en: linked?.why_selected_en || '', why_de: linked?.why_selected_de || '', selected: !!linked?.editorial_selected });
  const total = totalScore(c);
  const b = band(total);
  const set = (k: keyof Candidate, v: unknown) => setC((p) => ({ ...p, [k]: v }));
  const toggle = (k: 'exclusions' | 'qc_checks' | 'opportunity_flags', v: string) => set(k, (c[k] || []).includes(v) ? (c[k] || []).filter((x) => x !== v) : [...(c[k] || []), v]);
  const qcDone = QC_CHECKS.every(([k]) => (c.qc_checks || []).includes(k)) && !!c.why_selected?.trim();
  const blocked = (c.exclusions || []).length > 0 && !c.override_reason?.trim();
  const wantsSelected = SELECTED_STATUSES.includes(c.status || '');
  const lowScore = b === 'reject' && !c.override_reason?.trim();

  const save = async () => {
    if (!c.name?.trim()) return toast.error('Name is required');
    if (wantsSelected && (blocked || lowScore)) return toast.error('Exclusion flagged or score below 60 — add a manual override reason first.');
    if (wantsSelected && !qcDone) return toast.error('Complete the quality checklist and “Why selected” before selecting.');
    const payload = { ...c, source_urls: (c.source_urls || []).filter(Boolean) } as Candidate;
    delete (payload as Partial<Candidate>).created_at; delete (payload as Partial<Candidate>).updated_at;
    const { error } = candidate ? await supabase.from('maker_candidates').update(payload).eq('id', candidate.id) : await supabase.from('maker_candidates').insert(payload);
    if (error) return toast.error(error.message);
    toast.success('Saved');
    qc.invalidateQueries({ queryKey: ['maker-pipeline'] });
    onClose();
  };

  const publish = async () => {
    if (!linked) return;
    if (pub.origin_label && !pub.origin_note.trim()) return toast.error('An origin label needs a verification note.');
    if (pub.selected && (!qcDone || !SELECTED_STATUSES.includes(candidate?.status || ''))) return toast.error('Save this candidate as Selected (with full checklist) before marking the maker page as selected.');
    const { error } = await supabase.from('brands').update({
      origin_label: pub.origin_label || null, origin_note: pub.origin_note.trim() || null,
      why_selected_en: pub.why_en.trim() || null, why_selected_de: pub.why_de.trim() || null, editorial_selected: pub.selected,
    }).eq('id', linked.id);
    if (error) return toast.error(error.message);
    toast.success('Maker page updated');
    qc.invalidateQueries();
  };

  const remove = async () => {
    if (!candidate || !confirm('Delete this candidate?')) return;
    await supabase.from('maker_candidates').delete().eq('id', candidate.id);
    qc.invalidateQueries({ queryKey: ['maker-pipeline'] }); onClose();
  };

  const txt = (k: keyof Candidate, label: string, area = false) => (
    <div className={area ? 'space-y-1 sm:col-span-2' : 'space-y-1'}>
      <Label className="text-xs">{label}</Label>
      {area ? <Textarea rows={2} value={(c[k] as string) || ''} onChange={(e) => set(k, e.target.value || null)} /> : <Input className="h-9" value={(c[k] as string) || ''} onChange={(e) => set(k, e.target.value || null)} />}
    </div>
  );
  const subs = useMemo(() => (c.category ? TAXONOMY[c.category] || [] : []), [c.category]);

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader><DialogTitle className="font-display text-2xl">{candidate ? c.name : 'New candidate'}</DialogTitle></DialogHeader>
        {c.recommender_reason && <p className="text-sm border-l-2 border-primary pl-3">Recommendation: {c.recommender_reason}</p>}
        <section className="grid sm:grid-cols-3 gap-3">
          <div className="space-y-1"><Label className="text-xs">Status</Label><select className={sel} value={c.status} onChange={(e) => set('status', e.target.value)}>{STATUSES.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></div>
          <div className="space-y-1"><Label className="text-xs">Linked published maker</Label><select className={sel} value={c.brand_id || ''} onChange={(e) => set('brand_id', e.target.value || null)}><option value="">— none —</option>{brands.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</select></div>
          <div className="space-y-1"><Label className="text-xs">Score</Label><p className="h-9 flex items-center font-semibold">{total ?? 'Incomplete'} {b && <span className="ml-2 text-xs font-normal text-muted-foreground">{BANDS[b]}</span>}</p></div>
        </section>
        {linked && <p className="text-xs text-muted-foreground">Commercial plan: <span className="font-medium">{linked.partner_plan}</span> — independent of editorial selection.</p>}

        <h3 className="font-display text-lg font-semibold mt-2">Research</h3>
        <section className="grid sm:grid-cols-2 gap-3">
          {txt('name', 'Name *')}{txt('website', 'Website')}{txt('shop_url', 'Shop URL')}{txt('location', 'Location')}{txt('municipality', 'Municipality')}
          <div className="space-y-1"><Label className="text-xs">Site region</Label><select className={sel} value={c.region_key || ''} onChange={(e) => set('region_key', e.target.value || null)}><option value="">—</option>{REGIONS.map((r) => <option key={r.key} value={r.key}>{r.nameEn}</option>)}</select></div>
          <div className="space-y-1"><Label className="text-xs">Regierungsbezirk</Label><select className={sel} value={c.regierungsbezirk || ''} onChange={(e) => set('regierungsbezirk', e.target.value || null)}><option value="">Derive from region</option>{BEZIRKE.map((r) => <option key={r}>{r}</option>)}</select></div>
          <div className="space-y-1"><Label className="text-xs">City / rural</Label><select className={sel} value={c.area_type || ''} onChange={(e) => set('area_type', e.target.value || null)}><option value="">—</option><option value="city">City</option><option value="rural">Rural</option></select></div>
          <div className="space-y-1"><Label className="text-xs">Category</Label><select className={sel} value={c.category || ''} onChange={(e) => set('category', e.target.value || null)}><option value="">—</option>{Object.keys(TAXONOMY).map((k) => <option key={k}>{k}</option>)}{c.category && !TAXONOMY[c.category] && <option>{c.category}</option>}</select></div>
          <div className="space-y-1"><Label className="text-xs">Subcategory</Label><Input className="h-9" list="subcats" value={c.subcategory || ''} onChange={(e) => set('subcategory', e.target.value || null)} /><datalist id="subcats">{subs.map((s) => <option key={s} value={s} />)}</datalist></div>
          {txt('founder_info', 'Founder / company', true)}{txt('short_description', 'Short description', true)}{txt('products', 'Products', true)}
          {txt('production_location', 'Production location')}
          <div className="space-y-1"><Label className="text-xs">Origin classification</Label><select className={sel} value={c.origin_label || ''} onChange={(e) => set('origin_label', e.target.value || null)}><option value="">Not determined</option>{Object.entries(ORIGIN_LABELS).map(([k, v]) => <option key={k} value={k}>{v.en}</option>)}</select></div>
          {txt('bavarian_connection', 'Bavarian connection', true)}{txt('quality_notes', 'Quality notes', true)}{txt('craftsmanship_notes', 'Craftsmanship notes', true)}
          {txt('sustainability_notes', 'Sustainability notes (evidence only)', true)}{txt('story_potential', 'Story potential', true)}
          <div className="space-y-1 sm:col-span-2"><Label className="text-xs">Source URLs (one per line)</Label><Textarea rows={2} value={(c.source_urls || []).join('\n')} onChange={(e) => set('source_urls', e.target.value.split('\n'))} /></div>
          {txt('verification_notes', 'Verification notes', true)}{txt('contact_email', 'Contact email')}
        </section>

        <h3 className="font-display text-lg font-semibold mt-2">Score</h3>
        <section className="grid sm:grid-cols-2 gap-3">
          {CRITERIA.map((k) => (
            <div key={k.key} className="space-y-1">
              <Label className="text-xs">{k.label} ({k.weight}%)</Label>
              <div className="flex gap-1">{[0, 1, 2, 3, 4, 5].map((n) => (
                <button type="button" key={n} onClick={() => set(k.key, c[k.key] === n ? null : n)} className={`h-8 w-8 rounded border text-sm ${c[k.key] === n ? 'bg-primary text-primary-foreground border-primary' : 'border-input'}`}>{n}</button>
              ))}</div>
              <p className="text-[11px] text-muted-foreground">{k.hint}</p>
            </div>
          ))}
        </section>

        <div className="grid sm:grid-cols-3 gap-6 mt-2">
          <div><h3 className="font-semibold text-sm mb-2">Hard exclusions</h3>{EXCLUSIONS.map(([k, l]) => <label key={k} className="flex gap-2 text-sm items-center"><input type="checkbox" checked={(c.exclusions || []).includes(k)} onChange={() => toggle('exclusions', k)} />{l}</label>)}</div>
          <div><h3 className="font-semibold text-sm mb-2">Quality control</h3>{QC_CHECKS.map(([k, l]) => <label key={k} className="flex gap-2 text-sm items-center"><input type="checkbox" checked={(c.qc_checks || []).includes(k)} onChange={() => toggle('qc_checks', k)} />{l}</label>)}</div>
          <div><h3 className="font-semibold text-sm mb-2">Opportunity flags</h3>{OPPORTUNITY_FLAGS.map(([k, l]) => <label key={k} className="flex gap-2 text-sm items-center"><input type="checkbox" checked={(c.opportunity_flags || []).includes(k)} onChange={() => toggle('opportunity_flags', k)} />{l}</label>)}</div>
        </div>
        {((c.exclusions || []).length > 0 || b === 'reject') && txt('override_reason', 'Manual override reason (required to select despite exclusion / low score)', true)}
        <div className="space-y-1"><Label className="text-xs">Why BayernOriginal selected this maker (internal)</Label>
          <Textarea rows={4} placeholder="What makes them special · what is genuinely local · evidence of quality · the story · which product to discover first" value={c.why_selected || ''} onChange={(e) => set('why_selected', e.target.value || null)} /></div>

        <div className="flex gap-2 justify-between">
          {candidate ? <Button variant="ghost" className="text-destructive" onClick={remove}>Delete</Button> : <span />}
          <div className="flex gap-2"><Button variant="outline" onClick={onClose}>Cancel</Button><Button onClick={save}>Save candidate</Button></div>
        </div>

        {linked && candidate && (
          <Card className="mt-4"><CardHeader><CardTitle className="text-lg">Public maker page — {linked.name}</CardTitle><p className="text-xs text-muted-foreground">Only what you enter here appears publicly. Scores and notes above never do.</p></CardHeader>
            <CardContent className="grid sm:grid-cols-2 gap-3">
              <div className="space-y-1"><Label className="text-xs">Origin label</Label><select className={sel} value={pub.origin_label} onChange={(e) => setPub({ ...pub, origin_label: e.target.value })}><option value="">None shown</option>{Object.entries(ORIGIN_LABELS).map(([k, v]) => <option key={k} value={k}>{v.en}</option>)}</select></div>
              <div className="space-y-1"><Label className="text-xs">Origin verification note (required)</Label><Input className="h-9" value={pub.origin_note} onChange={(e) => setPub({ ...pub, origin_note: e.target.value })} /></div>
              <div className="space-y-1"><Label className="text-xs">Why we selected them (EN)</Label><Textarea rows={3} value={pub.why_en} onChange={(e) => setPub({ ...pub, why_en: e.target.value })} /></div>
              <div className="space-y-1"><Label className="text-xs">Warum wir sie ausgewählt haben (DE)</Label><Textarea rows={3} value={pub.why_de} onChange={(e) => setPub({ ...pub, why_de: e.target.value })} /></div>
              <label className="flex gap-2 text-sm items-center sm:col-span-2"><input type="checkbox" checked={pub.selected} onChange={(e) => setPub({ ...pub, selected: e.target.checked })} />Editorially selected (shows “Why we selected them”)</label>
              <div className="sm:col-span-2"><Button variant="outline" onClick={publish}>Update maker page</Button></div>
            </CardContent></Card>
        )}
      </DialogContent>
    </Dialog>
  );
}
