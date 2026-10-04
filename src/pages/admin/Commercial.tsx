import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useProducts } from '@/hooks/useProducts';
import { useBrands } from '@/hooks/useBrands';
import { useCollections } from '@/hooks/useCollections';
import { isUsableUrl } from '@/lib/links';

type Row = { label: string; views: number; clicks: number };

function count<T>(rows: T[], key: (r: T) => string | null | undefined) {
  const m = new Map<string, number>();
  rows.forEach((r) => { const k = key(r); if (k) m.set(k, (m.get(k) || 0) + 1); });
  return m;
}

function Table({ title, rows, note }: { title: string; rows: Row[]; note?: string }) {
  return (
    <Card>
      <CardHeader><CardTitle className="text-lg">{title}</CardTitle>{note && <p className="text-xs text-muted-foreground">{note}</p>}</CardHeader>
      <CardContent>
        {rows.length === 0 ? <p className="text-sm text-muted-foreground">No data yet.</p> : (
          <table className="w-full text-sm">
            <thead><tr className="text-left text-muted-foreground"><th className="py-1">Name</th><th className="text-right">Views</th><th className="text-right">Clicks</th><th className="text-right">CTR</th></tr></thead>
            <tbody>
              {rows.slice(0, 10).map((r) => (
                <tr key={r.label} className="border-t border-border">
                  <td className="py-1.5 pr-2">{r.label}</td><td className="text-right">{r.views}</td><td className="text-right">{r.clicks}</td>
                  <td className="text-right">{r.views ? `${Math.round((r.clicks / r.views) * 100)}%` : '–'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </CardContent>
    </Card>
  );
}

export default function AdminCommercial() {
  const since = new Date(Date.now() - 90 * 86400000).toISOString();
  const { data } = useQuery({
    queryKey: ['admin-commercial', since],
    queryFn: async () => {
      const [v, c] = await Promise.all([
        supabase.from('content_views').select('content_type, content_id').gte('created_at', since).limit(10000),
        supabase.from('outbound_clicks').select('brand_id, product_id, source_page').gte('created_at', since).limit(10000),
      ]);
      return { views: v.data || [], clicks: c.data || [] };
    },
  });
  const { data: products } = useProducts();
  const { data: brands } = useBrands();
  const { data: collections } = useCollections();

  const views = data?.views || [];
  const clicks = data?.clicks || [];
  const pv = count(views.filter((v) => v.content_type === 'product'), (v) => v.content_id);
  const mv = count(views.filter((v) => v.content_type === 'maker'), (v) => v.content_id);
  const cv = count(views.filter((v) => v.content_type === 'collection'), (v) => v.content_id);
  const pc = count(clicks, (c) => c.product_id);
  const mc = count(clicks, (c) => c.brand_id);
  const srcClicks = count(clicks, (c) => c.source_page);

  const byClicks = (a: Row, b: Row) => b.clicks - a.clicks || b.views - a.views;
  const productRows = (products || []).map((p) => ({ label: `${p.name_en} — ${p.brands_public?.name || ''}`, views: pv.get(p.id) || 0, clicks: pc.get(p.id) || 0 })).filter((r) => r.views || r.clicks).sort(byClicks);
  const makerRows = (brands || []).map((b) => ({ label: b.name, views: mv.get(b.id) || 0, clicks: mc.get(b.id) || 0 })).filter((r) => r.views || r.clicks).sort(byClicks);
  const collectionRows = (collections || []).map((c) => ({
    label: c.name_en, views: cv.get(c.id) || 0, clicks: clicks.filter((k) => k.source_page === `/collections/${c.slug}`).length,
  })).filter((r) => r.views || r.clicks).sort(byClicks);
  const contentRows = [...srcClicks.entries()].filter(([k]) => k.startsWith('/blog/') || k.startsWith('/guides/') || k.startsWith('/destinations/'))
    .map(([k, n]) => ({ label: k, views: 0, clicks: n })).sort(byClicks);

  const names = count(products || [], (p) => p.name_en.toLowerCase());
  const issues = (products || []).flatMap((p) => {
    const out: string[] = [];
    if (!p.image_url) out.push('missing image');
    if (!p.price || p.price <= 0) out.push('missing price');
    if (!p.brand_id) out.push('no maker');
    if (!p.category_id) out.push('no category');
    if (!isUsableUrl(p.affiliate_url, p.link_status)) out.push('no valid shop link');
    if (!p.description_en || !p.description_de) out.push('missing description');
    if ((names.get(p.name_en.toLowerCase()) || 0) > 1) out.push('duplicate name');
    return out.length ? [{ name: `${p.name_en} — ${p.brands_public?.name || '?'}`, slug: p.slug, out }] : [];
  });

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-display font-semibold">Commercial</h1>
          <p className="text-muted-foreground mt-1">Last 90 days. Views are first-party and counted from Phase 2 onward; clicks come from the /go redirect log.</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-6">
          <Table title="Products" rows={productRows} />
          <Table title="Makers" rows={makerRows} />
          <Table title="Collections" rows={collectionRows} note="Clicks = outbound clicks started on the collection page." />
          <Table title="Content generating clicks" rows={contentRows} note="Journal, guides and destination pages by outbound clicks." />
        </div>
        <Card>
          <CardHeader><CardTitle className="text-lg">Data quality ({issues.length} products flagged)</CardTitle></CardHeader>
          <CardContent>
            {issues.length === 0 ? <p className="text-sm text-muted-foreground">No issues found.</p> : (
              <ul className="text-sm divide-y divide-border">
                {issues.map((i) => <li key={i.slug} className="py-1.5 flex justify-between gap-4"><a href={`/products/${i.slug}`} className="hover:underline">{i.name}</a><span className="text-muted-foreground">{i.out.join(', ')}</span></li>)}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
