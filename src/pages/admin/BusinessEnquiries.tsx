import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { supabase } from '@/integrations/supabase/client';

type Row = Record<string, any>;

export default function BusinessEnquiries() {
  const [filter, setFilter] = useState('');
  const { data = [], isLoading } = useQuery({
    queryKey: ['business-enquiries'],
    queryFn: async () => {
      const { data, error } = await supabase.from('business_enquiries').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      return data as Row[];
    },
  });
  const interests = Array.from(new Set(data.map((r) => r.interest || 'unspecified')));
  const rows = filter ? data.filter((r) => (r.interest || 'unspecified') === filter) : data;

  return (
    <AdminLayout>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h1 className="font-display text-2xl font-semibold">Business Enquiries</h1>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="h-10 rounded-md border border-input bg-background px-3 text-sm" aria-label="Filter by interest">
          <option value="">All interests ({data.length})</option>
          {interests.map((i) => <option key={i} value={i}>{i} ({data.filter((r) => (r.interest || 'unspecified') === i).length})</option>)}
        </select>
      </div>
      {isLoading ? <p>Loading…</p> : rows.length === 0 ? <p className="text-muted-foreground">No enquiries yet.</p> : (
        <div className="space-y-4">
          {rows.map((r) => (
            <article key={r.id} className="border border-border bg-card p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-semibold">{r.contact_name}{r.company && <span className="text-muted-foreground font-normal"> · {r.company}</span>}</h2>
                <span className="text-xs text-muted-foreground">{new Date(r.created_at).toLocaleString('de-DE')} · {r.language?.toUpperCase()}</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                <a href={`mailto:${r.email}`} className="text-primary underline">{r.email}</a>
                {r.phone && <span>{r.phone}</span>}
                {r.website && <span>{r.website}</span>}
                <span className="rounded bg-muted px-2 py-0.5 text-xs">{r.interest || 'unspecified'}</span>
                {r.maker_interest && <span className="rounded bg-primary/10 text-primary px-2 py-0.5 text-xs">Maker: {r.maker_interest}</span>}
              </div>
              {(r.quantity || r.budget || r.desired_date) && (
                <p className="mt-2 text-xs text-muted-foreground">
                  {[r.quantity && `Quantity: ${r.quantity}`, r.budget && `Budget: ${r.budget}`, r.desired_date && `Date: ${r.desired_date}`].filter(Boolean).join(' · ')}
                </p>
              )}
              {r.message && <p className="mt-3 whitespace-pre-wrap text-sm">{r.message}</p>}
            </article>
          ))}
        </div>
      )}
    </AdminLayout>
  );
}
