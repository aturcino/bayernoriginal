import { useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Check, Loader2 } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { supabase } from '@/integrations/supabase/client';
import { useLanguage } from '@/contexts/LanguageContext';
import { trackEvent } from '@/lib/analytics';
import { REGIONS } from '@/data/regions';

const OPPS = [
  ['online', 'Online sales', 'Onlineverkauf'],
  ['wholesale', 'Wholesale', 'Großhandel'],
  ['corporate', 'Corporate gifting', 'Firmengeschenke'],
  ['retail', 'Retail partnerships', 'Handelspartnerschaften'],
  ['workshops', 'Workshops / experiences', 'Workshops / Erlebnisse'],
  ['tourism', 'Tourism', 'Tourismus'],
] as const;

const PCATS = [
  ['food-drink', 'Food & Drink', 'Essen & Trinken'],
  ['home-design', 'Home & Design', 'Wohnen & Design'],
  ['fashion', 'Fashion & Accessories', 'Mode & Accessoires'],
  ['outdoor', 'Outdoor & Lifestyle', 'Outdoor & Lifestyle'],
  ['kids', 'Kids & Family', 'Kinder & Familie'],
  ['crafts', 'Traditional Crafts', 'Traditionelles Handwerk'],
] as const;

const Apply = () => {
  const { language } = useLanguage();
  const de = language === 'de';
  const [params] = useSearchParams();
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const started = useRef(false);
  const L = (en: string, deText: string) => (de ? deText : en);

  const onStart = () => {
    if (started.current) return;
    started.current = true;
    trackEvent({ name: 'maker_application_started', params: { source_page: '/apply' } });
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const s = (k: string) => String(f.get(k) ?? '').trim() || null;
    setStatus('sending');
    const programme = params.get('programme') === 'founding' ? ['founding-maker'] : [];
    const id = crypto.randomUUID();
    const { error } = await supabase.from('maker_applications').insert({
      id,
      company: s('company')!, website: s('website'), location: s('location'), region: s('region'), category: s('category'),
      what_you_make: s('what'), main_products: s('products'), price_range: s('price'), shop_url: s('shop'),
      made_where: s('madeWhere'), bavaria_connection: s('connection'), handmade: s('handmade'), independent: s('independent'),
      product_categories: f.getAll('pcats') as string[], why_fit: s('whyFit'),
      opportunities: [...(f.getAll('opps') as string[]), ...programme],
      contact_name: s('name')!, email: s('email')!, phone: s('phone'), language: de ? 'de' : 'en',
    });
    if (error) return setStatus('error');
    supabase.functions.invoke('notify-maker-submission', { body: { kind: 'application', id } }).catch(() => {});
    trackEvent({ name: 'maker_application_submitted', params: { source_page: '/apply', category: String(f.getAll('pcats')[0] || ''), region: s('region') || '' } });
    setStatus('sent');
  };

  const field = (name: string, label: string, opts: { required?: boolean; type?: string; max?: number } = {}) => (
    <div className="space-y-1.5">
      <Label htmlFor={name}>{label}{opts.required && ' *'}</Label>
      <Input id={name} name={name} type={opts.type || 'text'} required={opts.required} maxLength={opts.max || 300} />
    </div>
  );
  const yesNo = (name: string, label: string) => (
    <div className="space-y-1.5">
      <Label htmlFor={name}>{label}</Label>
      <select id={name} name={name} className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm">
        <option value="">—</option>
        <option value="yes">{L('Yes', 'Ja')}</option>
        <option value="partly">{L('Partly', 'Teilweise')}</option>
        <option value="no">{L('No', 'Nein')}</option>
      </select>
    </div>
  );
  const section = (title: string, children: React.ReactNode) => (
    <fieldset className="border-t border-border pt-6 space-y-4">
      <legend className="font-display text-xl font-semibold pr-3">{title}</legend>
      <div className="grid sm:grid-cols-2 gap-4">{children}</div>
    </fieldset>
  );

  return (
    <Layout>
      <SEO
        title={L('Become a BayernOriginal Maker — Apply', 'BayernOriginal-Macher werden — Bewerbung')}
        description={L('Do you make something exceptional in Bavaria? Apply to be featured on BayernOriginal, the curated platform for Bavarian makers.', 'Sie stellen in Bayern etwas Außergewöhnliches her? Bewerben Sie sich bei BayernOriginal, der kuratierten Plattform für bayerische Macher.')}
        url="/apply"
        locale={de ? 'de_DE' : 'en_US'}
      />
      <section className="container-wide max-w-3xl py-12 md:py-20">
        <h1 className="font-display text-3xl md:text-5xl font-semibold mb-4">{L('Become a BayernOriginal Maker', 'BayernOriginal-Macher werden')}</h1>
        <p className="text-lg text-muted-foreground mb-6">{L('Do you make something exceptional in Bavaria? Tell us about your business.', 'Sie stellen in Bayern etwas Außergewöhnliches her? Erzählen Sie uns von Ihrem Unternehmen.')}</p>
        <div className="border-l-2 border-primary pl-4 mb-10 text-sm text-foreground/85">
          {L('BayernOriginal is a curated platform. Submission does not guarantee inclusion. We review makers based on authenticity, quality, local connection and editorial fit. Payment is never a condition for, or a guarantee of, selection.', 'BayernOriginal ist eine kuratierte Plattform. Eine Bewerbung garantiert keine Aufnahme. Wir prüfen Macher nach Authentizität, Qualität, regionaler Verbindung und redaktioneller Passung. Eine Zahlung ist weder Voraussetzung noch Garantie für eine Auswahl.')}
        </div>

        {status === 'sent' ? (
          <div role="status" className="border border-border bg-card p-6 flex gap-3">
            <Check className="h-5 w-5 text-primary shrink-0" />
            <div>
              <p className="font-semibold mb-1">{L('Thank you — your application has been received.', 'Vielen Dank — Ihre Bewerbung ist eingegangen.')}</p>
              <p className="text-sm text-muted-foreground">{L('Our editorial team reviews every application and will reply by email.', 'Unsere Redaktion prüft jede Bewerbung und antwortet per E-Mail.')}</p>
            </div>
          </div>
        ) : (
          <form onSubmit={onSubmit} onFocus={onStart} className="space-y-10">
            {section(L('Business', 'Unternehmen'), <>
              {field('company', L('Company name', 'Firmenname'), { required: true, max: 200 })}
              {field('website', 'Website', { type: 'url' })}
              {field('location', L('Location', 'Ort'))}
              <div className="space-y-1.5">
                <Label htmlFor="region">Region</Label>
                <select id="region" name="region" className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm">
                  <option value="">—</option>
                  {REGIONS.map((r) => <option key={r.key} value={r.key}>{de ? r.nameDe : r.nameEn}</option>)}
                </select>
              </div>
            </>)}
            <fieldset className="border-t border-border pt-6">
              <legend className="font-display text-xl font-semibold pr-3">{L('Product categories', 'Produktkategorien')}</legend>
              <div className="grid sm:grid-cols-2 gap-3 mt-4">
                {PCATS.map(([k, en, d]) => (
                  <label key={k} className="flex items-center gap-2 text-sm"><input type="checkbox" name="pcats" value={k} className="h-4 w-4 accent-primary" />{de ? d : en}</label>
                ))}
              </div>
            </fieldset>
            {section(L('Products', 'Produkte'), <>
              <div className="space-y-1.5 sm:col-span-2"><Label htmlFor="what">{L('What do you make?', 'Was stellen Sie her?')}</Label><Textarea id="what" name="what" maxLength={2000} rows={3} /></div>
              {field('products', L('Your best products', 'Ihre besten Produkte'))}
              {field('price', L('Typical price range', 'Typische Preisspanne'), { max: 100 })}
              {field('shop', L('Online shop URL', 'Onlineshop-URL'), { type: 'url' })}
            </>)}
            {section(L('Bavaria', 'Bayern'), <>
              {field('madeWhere', L('Where are the products produced (town, own workshop or partner)?', 'Wo werden die Produkte hergestellt (Ort, eigene Werkstatt oder Partner)?'))}
              <div className="space-y-1.5 sm:col-span-2"><Label htmlFor="connection">{L('How is the business connected to Bavaria?', 'Wie ist das Unternehmen mit Bayern verbunden?')}</Label><Textarea id="connection" name="connection" maxLength={2000} rows={3} /></div>
              <div className="space-y-1.5 sm:col-span-2"><Label htmlFor="whyFit">{L('Why do you believe you fit BayernOriginal?', 'Warum passen Sie zu BayernOriginal?')}</Label><Textarea id="whyFit" name="whyFit" maxLength={2000} rows={3} /></div>
              {yesNo('handmade', L('Are the products handmade?', 'Sind die Produkte handgemacht?'))}
              {yesNo('independent', L('Is the company independent/family-owned?', 'Ist das Unternehmen unabhängig/familiengeführt?'))}
            </>)}
            <fieldset className="border-t border-border pt-6">
              <legend className="font-display text-xl font-semibold pr-3">{L('Business opportunities', 'Geschäftsmöglichkeiten')}</legend>
              <div className="grid sm:grid-cols-2 gap-3 mt-4">
                {OPPS.map(([k, en, d]) => (
                  <label key={k} className="flex items-center gap-2 text-sm"><input type="checkbox" name="opps" value={k} className="h-4 w-4 accent-primary" />{de ? d : en}</label>
                ))}
              </div>
            </fieldset>
            {section(L('Contact', 'Kontakt'), <>
              {field('name', 'Name', { required: true, max: 200 })}
              {field('email', L('Email', 'E-Mail'), { required: true, type: 'email', max: 255 })}
              {field('phone', L('Phone (optional)', 'Telefon (optional)'), { type: 'tel', max: 50 })}
            </>)}
            <p className="text-xs text-muted-foreground">{L('We only use your details to review this application. See our', 'Wir verwenden Ihre Angaben nur zur Prüfung dieser Bewerbung. Siehe unsere')} <Link to="/privacy" className="underline">{L('privacy policy', 'Datenschutzerklärung')}</Link>.</p>
            {status === 'error' && <p role="alert" className="text-sm text-destructive">{L('Something went wrong. Please try again or email contact@bayernoriginal.de.', 'Etwas ist schiefgelaufen. Bitte erneut versuchen oder an contact@bayernoriginal.de schreiben.')}</p>}
            <Button type="submit" size="lg" className="rounded-sm" disabled={status === 'sending'}>
              {status === 'sending' && <Loader2 className="h-4 w-4 animate-spin mr-2" />}{L('Submit for consideration', 'Zur Prüfung einreichen')}
            </Button>
          </form>
        )}
      </section>
    </Layout>
  );
};

export default Apply;
