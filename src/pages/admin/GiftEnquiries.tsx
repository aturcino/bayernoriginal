import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

const STATUSES: [string, string][] = [
  ['new', 'New enquiry'], ['supplier_pricing', 'Supplier pricing requested'], ['preparing', 'Preparing proposal'],
  ['quote_sent', 'Quote sent'], ['approved', 'Approved'], ['fulfilment', 'In fulfilment'], ['completed', 'Completed'], ['declined', 'Declined / cancelled'],
];

type Row = Record<string, any>;

function Editor({ row }: { row: Row }) {
  const qc = useQueryClient();
  const { toast } = useToast();
  const [status, setStatus] = useState(row.status);
  const [notes, setNotes] = useState(row.internal_notes ?? '');
  const [price, setPrice] = useState(row.confirmed_price ?? '');
  const save = async () => {
    const { error } = await supabase.from('business_gift_enquiries')
      .update({ status, internal_notes: notes || null, confirmed_price: price || null }).eq('id', row.id);
    toast({ title: error ? 'Save failed' : 'Saved' });
    qc.invalidateQueries({ queryKey: ['gift-enquiries'] });
  };
  return (
    <div className="grid md:grid-cols-3 gap-3 mt-4">
      <select value={status} onChange={(e) => setStatus(e.target.value)} className="h-10 rounded-md border border-input bg-background px-3 text-sm" aria-label="Status">
        {STATUSES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
      <Input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Confirmed price (after supplier quote)" aria-label="Confirmed price" />
      <Button onClick={save}>Save</Button>
      <Textarea className="md:col-span-3" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Internal notes" rows={3} aria-label="Internal notes" />
    </div>
  );
}

export default function GiftEnquiries() {
  const [filter, setFilter] = useState('');
  const { data = [], isLoading } = useQuery({
    queryKey: ['gift-enquiries'],
    queryFn: async () => {
      const { data, error } = await supabase.from('business_gift_enquiries').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      return data as Row[];
    },
  });
  const rows = filter ? data.filter((r) => r.status === filter) : data;
  const label = (v: string) => STATUSES.find(([k]) => k === v)?.[1] ?? v;

  return (
    <AdminLayout>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h1 className="font-display text-2xl font-semibold">Gift Enquiries</h1>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="h-10 rounded-md border border-input bg-background px-3 text-sm" aria-label="Filter by status">
          <option value="">All statuses ({data.length})</option>
          {STATUSES.map(([v, l]) => <option key={v} value={v}>{l} ({data.filter((r) => r.status === v).length})</option>)}
        </select>
      </div>
      {isLoading ? <p>Loading…</p> : rows.length === 0 ? <p className="text-muted-foreground">No enquiries.</p> : (
        <div className="space-y-4">
          {rows.map((r) => (
            <details key={r.id} className="border border-border bg-card p-4">
              <summary className="cursor-pointer flex flex-wrap gap-x-4 gap-y-1 items-baseline">
                <span className="font-semibold">{r.company || '—'}</span>
                <span className="text-sm">{r.contact_name} · {r.email}</span>
                <span className="text-xs text-muted-foreground">{new Date(r.created_at).toLocaleString()}</span>
                <span className="text-xs border border-border px-2 py-0.5">{label(r.status)}</span>
              </summary>
              <dl className="grid sm:grid-cols-2 gap-x-6 gap-y-1 text-sm mt-4">
                {([['Phone', r.phone], ['Occasion', r.occasion], ['Concept', r.gift_concept], ['Recipients', r.recipients],
                  ['Indicative budget', r.budget_per_person], ['Personalisation', (r.personalisation ?? []).join(', ')],
                  ['Delivery', r.delivery_preference], ['Preferred date', r.delivery_date], ['Location', r.delivery_location],
                  ['Language', r.language], ['Requirements', r.message]] as [string, any][]).filter(([, v]) => v).map(([k, v]) => (
                  <div key={k}><dt className="inline text-muted-foreground">{k}: </dt><dd className="inline whitespace-pre-wrap">{String(v)}</dd></div>
                ))}
              </dl>
              <Editor row={r} />
            </details>
          ))}
        </div>
      )}
    </AdminLayout>
  );
}
