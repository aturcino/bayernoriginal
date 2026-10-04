import { useState } from 'react';
import { Check, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { supabase } from '@/integrations/supabase/client';
import { useLanguage } from '@/contexts/LanguageContext';
import { trackEvent } from '@/lib/analytics';

/** Public "Recommend a maker" form — submissions enter the internal candidate pipeline. */
export function RecommendMaker() {
  const { language } = useLanguage();
  const L = (en: string, de: string) => (language === 'de' ? de : en);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const s = (k: string) => String(f.get(k) ?? '').trim() || null;
    setStatus('sending');
    const id = crypto.randomUUID();
    const { error } = await supabase.from('maker_candidates').insert({
      id, source: 'recommendation', status: 'candidate', name: s('rname')!, website: s('rwebsite'),
      recommender_reason: s('rreason'), contact_email: s('remail'),
    });
    if (error) return setStatus('error');
    supabase.functions.invoke('notify-maker-submission', { body: { kind: 'recommendation', id } }).catch(() => {});
    trackEvent({ name: 'maker_recommendation_submitted', params: { source_page: window.location.pathname } });
    setStatus('sent');
  };

  return (
    <section className="bg-background py-14 md:py-20 border-t border-border">
      <div className="container-wide max-w-3xl">
        <h2 className="font-display text-2xl md:text-3xl font-semibold mb-2">{L('Know a maker we should discover?', 'Kennen Sie einen Macher, den wir entdecken sollten?')}</h2>
        <p className="text-muted-foreground mb-6">{L('Tell us about an authentic Bavarian maker. Our editors review every suggestion.', 'Erzählen Sie uns von einem echten bayerischen Macher. Unsere Redaktion prüft jeden Vorschlag.')}</p>
        {status === 'sent' ? (
          <p role="status" className="flex items-center gap-2"><Check className="h-5 w-5 text-primary" />{L('Thank you — we’ll take a look.', 'Vielen Dank — wir sehen uns das an.')}</p>
        ) : (
          <form onSubmit={onSubmit} className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-1.5"><Label htmlFor="rname">{L('Maker name', 'Name des Machers')} *</Label><Input id="rname" name="rname" required maxLength={200} /></div>
            <div className="space-y-1.5"><Label htmlFor="rwebsite">Website</Label><Input id="rwebsite" name="rwebsite" type="url" maxLength={300} placeholder="https://" /></div>
            <div className="space-y-1.5 sm:col-span-2"><Label htmlFor="rreason">{L('Why should we feature them? (optional)', 'Warum sollten wir sie vorstellen? (optional)')}</Label><Textarea id="rreason" name="rreason" rows={3} maxLength={2000} /></div>
            <div className="space-y-1.5"><Label htmlFor="remail">{L('Your email (optional)', 'Ihre E-Mail (optional)')}</Label><Input id="remail" name="remail" type="email" maxLength={255} /></div>
            <div className="flex items-end">
              <Button type="submit" className="rounded-sm" disabled={status === 'sending'}>
                {status === 'sending' && <Loader2 className="h-4 w-4 animate-spin mr-2" />}{L('Send recommendation', 'Vorschlag senden')}
              </Button>
            </div>
            {status === 'error' && <p role="alert" className="text-sm text-destructive sm:col-span-2">{L('Something went wrong. Please try again.', 'Etwas ist schiefgelaufen. Bitte erneut versuchen.')}</p>}
          </form>
        )}
      </div>
    </section>
  );
}
