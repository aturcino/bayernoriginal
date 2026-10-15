import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Check, Loader2 } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { supabase } from '@/integrations/supabase/client';
import { useLanguage } from '@/contexts/LanguageContext';
import { trackEvent } from '@/lib/analytics';

const INTERESTS = [
  ['gifts', 'Corporate gifts', 'Firmengeschenke'],
  ['sourcing', 'Product sourcing', 'Produktbeschaffung'],
  ['partnership', 'BayernOriginal partnership', 'Partnerschaft mit BayernOriginal'],
  ['featured', 'Featured placement', 'Featured-Platzierung'],
  ['campaign', 'Editorial campaign', 'Redaktionelle Kampagne'],
  ['other', 'Other', 'Sonstiges'],
] as const;

const BusinessContact = () => {
  const { language } = useLanguage();
  const de = language === 'de';
  const L = (en: string, d: string) => (de ? d : en);
  const [params] = useSearchParams();
  const preset = INTERESTS.some(([k]) => k === params.get('interest')) ? params.get('interest')! : '';
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const s = (k: string) => String(f.get(k) ?? '').trim() || null;
    setStatus('sending');
    const id = crypto.randomUUID();
    const { error } = await supabase.from('business_enquiries').insert({
      id, contact_name: s('name')!, company: s('company'), email: s('email')!, phone: s('phone'), website: s('website'),
      interest: s('interest'), maker_interest: s('maker'), quantity: s('quantity'), budget: s('budget'), desired_date: s('date'), message: s('message'),
      language: de ? 'de' : 'en',
    });
    if (error) return setStatus('error');
    supabase.functions.invoke('notify-maker-submission', { body: { kind: 'business', id } }).catch(() => {});
    trackEvent({ name: 'business_enquiry_submitted', params: { interest: s('interest') || 'unspecified', source_page: '/for-business/contact', maker_interest: s('maker') || undefined } });
    setStatus('sent');
  };

  const field = (name: string, label: string, opts: { required?: boolean; type?: string; max?: number } = {}) => (
    <div className="space-y-1.5">
      <Label htmlFor={name}>{label}{opts.required && ' *'}</Label>
      <Input id={name} name={name} type={opts.type || 'text'} required={opts.required} maxLength={opts.max || 300} />
    </div>
  );

  return (
    <Layout>
      <SEO
        title={L('Work with BayernOriginal — Business Enquiries', 'Mit BayernOriginal arbeiten — Geschäftsanfragen')}
        description={L('Corporate gifts, product sourcing, partnerships and editorial campaigns with authentic Bavarian makers. Send us your enquiry.', 'Firmengeschenke, Produktbeschaffung, Partnerschaften und redaktionelle Kampagnen mit authentischen bayerischen Machern. Senden Sie uns Ihre Anfrage.')}
        url="/for-business/contact"
        locale={de ? 'de_DE' : 'en_US'}
      />
      <BreadcrumbJsonLd items={[
        { name: L('Home', 'Startseite'), path: '/' },
        { name: L('For Business', 'Für Unternehmen'), path: '/for-business' },
        { name: L('Contact', 'Kontakt'), path: '/for-business/contact' },
      ]} />
      <section className="container-wide max-w-2xl py-12 md:py-20">
        <h1 className="font-display text-3xl md:text-5xl font-semibold mb-4">{L("Let's work together", 'Lassen Sie uns zusammenarbeiten')}</h1>
        <p className="text-lg text-muted-foreground mb-10">{L('Tell us what you have in mind. We reply personally by email.', 'Erzählen Sie uns, was Sie vorhaben. Wir antworten persönlich per E-Mail.')}</p>
        {status === 'sent' ? (
          <p role="status" className="flex gap-2 border border-border p-6 bg-card"><Check className="h-5 w-5 text-primary shrink-0" />{L('Thank you — your enquiry has been received. We will be in touch by email.', 'Vielen Dank — Ihre Anfrage ist eingegangen. Wir melden uns per E-Mail.')}</p>
        ) : (
          <form onSubmit={onSubmit} className="grid sm:grid-cols-2 gap-4">
            {field('name', 'Name', { required: true, max: 200 })}
            {field('company', L('Company', 'Unternehmen'), { max: 200 })}
            {field('email', L('Email', 'E-Mail'), { required: true, type: 'email', max: 255 })}
            {field('phone', L('Phone (optional)', 'Telefon (optional)'), { type: 'tel', max: 50 })}
            <div className="sm:col-span-2">{field('website', L('Company website', 'Website des Unternehmens'), { type: 'url' })}</div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="interest">{L('What are you interested in?', 'Wofür interessieren Sie sich?')}</Label>
              <select id="interest" name="interest" defaultValue={preset} className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm">
                <option value="">—</option>
                {INTERESTS.map(([k, en, d]) => <option key={k} value={k}>{de ? d : en}</option>)}
              </select>
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="maker">{L('Which maker(s) are you interested in? (optional)', 'Für welche Macher interessieren Sie sich? (optional)')}</Label>
              <Input id="maker" name="maker" type="text" maxLength={300} placeholder={L('e.g. LOWA, Alpenhain', 'z. B. LOWA, Alpenhain')} />
            </div>
            {field('quantity', L('Number of recipients / expected quantity', 'Anzahl Empfänger / erwartete Menge'), { max: 100 })}
            {field('budget', L('Approximate budget', 'Ungefähres Budget'), { max: 100 })}
            {field('date', L('Desired date', 'Gewünschtes Datum'), { type: 'date' })}
            <div className="space-y-1.5 sm:col-span-2"><Label htmlFor="message">{L('Message', 'Nachricht')}</Label><Textarea id="message" name="message" maxLength={4000} rows={5} /></div>
            <p className="text-xs text-muted-foreground sm:col-span-2">{L('We only use your details to answer this enquiry. See our', 'Wir verwenden Ihre Angaben nur zur Beantwortung dieser Anfrage. Siehe unsere')} <Link to="/privacy" className="underline">{L('privacy policy', 'Datenschutzerklärung')}</Link>.</p>
            {status === 'error' && <p role="alert" className="text-sm text-destructive sm:col-span-2">{L('Something went wrong. Please try again or email contact@bayernoriginal.de.', 'Etwas ist schiefgelaufen. Bitte erneut versuchen oder an contact@bayernoriginal.de schreiben.')}</p>}
            <div className="sm:col-span-2">
              <Button type="submit" size="lg" className="rounded-sm" disabled={status === 'sending'}>
                {status === 'sending' && <Loader2 className="h-4 w-4 animate-spin mr-2" />}{L('Send enquiry', 'Anfrage senden')}
              </Button>
            </div>
          </form>
        )}
      </section>
    </Layout>
  );
};

export default BusinessContact;
