import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Loader2 } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';

const copy = {
  en: {
    title: 'Corporate gifts from Bavaria',
    intro: 'Curated gifts from authentic Bavarian producers — for clients, employees and business partners.',
    cta: 'Request a proposal',
    how: 'How it works',
    steps: [
      ['Tell us about your project', 'Recipients, budget, occasion and timing.'],
      ['We curate a proposal', 'A gift concept built from selected Bavarian makers.'],
      ['Makers deliver', 'Products come from the producers themselves — no generic souvenir stock.'],
    ],
    occasionsTitle: 'Occasions',
    occasions: ['Employee gifts', 'Christmas gifts', 'Client gifts', 'Conference gifts', 'Welcome packages', 'International visitors', 'Business partners'],
    packagesTitle: 'Example gift concepts',
    packagesNote: 'Indicative ranges only. Every proposal is tailored and quoted individually.',
    packages: [
      ['Bayern Starter', 'from approx. €29 per person', 'Small Bavarian products for employee gifts or events.'],
      ['Bayern Classic', 'approx. €49–69 per person', 'A curated mix of Bavarian food, craft and useful things.'],
      ['Bayern Premium', 'approx. €79–119 per person', 'Higher-end products from selected Bavarian producers.'],
      ['Bayern Signature', 'from approx. €150 per person', 'A fully customised gift experience.'],
    ],
    formTitle: 'Tell us about your gift project',
    company: 'Company', name: 'Your name', email: 'Email', recipients: 'Number of recipients',
    budget: 'Budget per person', date: 'Delivery date', occasion: 'Occasion', branding: 'Custom branding required',
    location: 'Delivery location', message: 'Additional requirements',
    privacy: 'We use your details only to answer this enquiry. See our',
    privacyLink: 'privacy policy',
    sent: 'Thank you — your enquiry has been received. We will get back to you by email.',
    error: 'Something went wrong. Please try again or write to contact@bayernoriginal.de.',
  },
  de: {
    title: 'Firmengeschenke aus Bayern',
    intro: 'Kuratierte Geschenke von authentischen bayerischen Produzenten — für Kunden, Mitarbeitende und Geschäftspartner.',
    cta: 'Angebot anfragen',
    how: 'So funktioniert es',
    steps: [
      ['Erzählen Sie uns von Ihrem Projekt', 'Empfänger, Budget, Anlass und Zeitplan.'],
      ['Wir kuratieren ein Angebot', 'Ein Geschenkkonzept mit ausgewählten bayerischen Machern.'],
      ['Die Macher liefern', 'Die Produkte kommen direkt von den Herstellern — keine austauschbare Souvenirware.'],
    ],
    occasionsTitle: 'Anlässe',
    occasions: ['Mitarbeitergeschenke', 'Weihnachtsgeschenke', 'Kundengeschenke', 'Konferenzgeschenke', 'Willkommenspakete', 'Internationale Gäste', 'Geschäftspartner'],
    packagesTitle: 'Beispielhafte Geschenkkonzepte',
    packagesNote: 'Nur Richtwerte. Jedes Angebot wird individuell zusammengestellt und kalkuliert.',
    packages: [
      ['Bayern Starter', 'ab ca. 29 € pro Person', 'Kleine bayerische Produkte für Mitarbeitergeschenke oder Events.'],
      ['Bayern Classic', 'ca. 49–69 € pro Person', 'Eine kuratierte Mischung aus bayerischem Genuss, Handwerk und Nützlichem.'],
      ['Bayern Premium', 'ca. 79–119 € pro Person', 'Hochwertige Produkte ausgewählter bayerischer Hersteller.'],
      ['Bayern Signature', 'ab ca. 150 € pro Person', 'Ein vollständig individuelles Geschenkerlebnis.'],
    ],
    formTitle: 'Erzählen Sie uns von Ihrem Geschenkprojekt',
    company: 'Unternehmen', name: 'Ihr Name', email: 'E-Mail', recipients: 'Anzahl der Empfänger',
    budget: 'Budget pro Person', date: 'Lieferdatum', occasion: 'Anlass', branding: 'Individuelles Branding gewünscht',
    location: 'Lieferort', message: 'Weitere Wünsche',
    privacy: 'Wir verwenden Ihre Angaben nur zur Beantwortung dieser Anfrage. Siehe unsere',
    privacyLink: 'Datenschutzerklärung',
    sent: 'Vielen Dank — Ihre Anfrage ist eingegangen. Wir melden uns per E-Mail bei Ihnen.',
    error: 'Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut oder schreiben Sie an contact@bayernoriginal.de.',
  },
};

const BusinessGifts = () => {
  const { language } = useLanguage();
  const c = copy[language === 'de' ? 'de' : 'en'];
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const s = (k: string) => (String(f.get(k) ?? '').trim() || null);
    setStatus('sending');
    const recipients = s('recipients');
    const { error } = await supabase.from('business_gift_enquiries').insert({
      company: s('company')!,
      contact_name: s('name')!,
      email: s('email')!,
      recipients: recipients ? Number(recipients) : null,
      budget_per_person: s('budget'),
      delivery_date: s('date'),
      occasion: s('occasion'),
      custom_branding: f.get('branding') === 'on',
      delivery_location: s('location'),
      message: s('message'),
      language: language === 'de' ? 'de' : 'en',
    });
    setStatus(error ? 'error' : 'sent');
  };

  return (
    <Layout>
      <SEO title={c.title} description={c.intro} url="/business-gifts" locale={language === 'de' ? 'de_DE' : 'en_US'} />
      <BreadcrumbJsonLd items={[
        { name: language === 'de' ? 'Startseite' : 'Home', path: '/' },
        { name: c.title, path: '/business-gifts' },
      ]} />

      <section className="bg-card border-b border-border">
        <div className="container-wide py-12 md:py-20 max-w-3xl">
          <h1 className="font-display text-3xl md:text-5xl font-semibold mb-4">{c.title}</h1>
          <p className="text-lg text-muted-foreground mb-8">{c.intro}</p>
          <Button asChild size="lg" className="rounded-sm"><a href="#enquiry">{c.cta}</a></Button>
        </div>
      </section>

      <section className="container-wide py-12 md:py-16">
        <h2 className="font-display text-2xl md:text-3xl font-semibold mb-8">{c.how}</h2>
        <ol className="grid md:grid-cols-3 gap-6">
          {c.steps.map(([t, d], i) => (
            <li key={t} className="border border-border p-6 bg-background">
              <span className="font-display text-3xl text-primary">{i + 1}</span>
              <h3 className="font-semibold mt-2 mb-1">{t}</h3>
              <p className="text-sm text-muted-foreground">{d}</p>
            </li>
          ))}
        </ol>
        <h2 className="font-display text-xl font-semibold mt-12 mb-4">{c.occasionsTitle}</h2>
        <ul className="flex flex-wrap gap-2">
          {c.occasions.map((o) => <li key={o} className="badge-category">{o}</li>)}
        </ul>
      </section>

      <section className="bg-card border-y border-border">
        <div className="container-wide py-12 md:py-16">
          <h2 className="font-display text-2xl md:text-3xl font-semibold mb-2">{c.packagesTitle}</h2>
          <p className="text-sm text-muted-foreground mb-8">{c.packagesNote}</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {c.packages.map(([n, p, d]) => (
              <div key={n} className="border border-border p-6 bg-background">
                <h3 className="font-display text-lg font-semibold">{n}</h3>
                <p className="text-sm text-primary mt-1 mb-3">{p}</p>
                <p className="text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="enquiry" className="container-wide py-12 md:py-16 max-w-2xl scroll-mt-24">
        <h2 className="font-display text-2xl md:text-3xl font-semibold mb-6">{c.formTitle}</h2>
        {status === 'sent' ? (
          <p role="status" className="flex gap-2 border border-border p-6 bg-card"><Check className="h-5 w-5 text-primary shrink-0" />{c.sent}</p>
        ) : (
          <form onSubmit={onSubmit} className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-1.5"><Label htmlFor="company">{c.company} *</Label><Input id="company" name="company" required maxLength={200} /></div>
            <div className="space-y-1.5"><Label htmlFor="name">{c.name} *</Label><Input id="name" name="name" required maxLength={200} /></div>
            <div className="space-y-1.5 sm:col-span-2"><Label htmlFor="email">{c.email} *</Label><Input id="email" name="email" type="email" required maxLength={320} /></div>
            <div className="space-y-1.5"><Label htmlFor="recipients">{c.recipients}</Label><Input id="recipients" name="recipients" type="number" min={1} max={100000} /></div>
            <div className="space-y-1.5"><Label htmlFor="budget">{c.budget}</Label><Input id="budget" name="budget" maxLength={50} placeholder="€" /></div>
            <div className="space-y-1.5"><Label htmlFor="date">{c.date}</Label><Input id="date" name="date" type="date" /></div>
            <div className="space-y-1.5"><Label htmlFor="occasion">{c.occasion}</Label><Input id="occasion" name="occasion" maxLength={100} /></div>
            <div className="space-y-1.5 sm:col-span-2"><Label htmlFor="location">{c.location}</Label><Input id="location" name="location" maxLength={200} /></div>
            <label className="flex items-center gap-2 text-sm sm:col-span-2"><input type="checkbox" name="branding" className="h-4 w-4 accent-primary" />{c.branding}</label>
            <div className="space-y-1.5 sm:col-span-2"><Label htmlFor="message">{c.message}</Label><Textarea id="message" name="message" maxLength={3000} rows={5} /></div>
            <p className="text-xs text-muted-foreground sm:col-span-2">{c.privacy} <Link to="/privacy" className="underline">{c.privacyLink}</Link>.</p>
            {status === 'error' && <p role="alert" className="text-sm text-destructive sm:col-span-2">{c.error}</p>}
            <div className="sm:col-span-2">
              <Button type="submit" size="lg" className="rounded-sm" disabled={status === 'sending'}>
                {status === 'sending' && <Loader2 className="h-4 w-4 animate-spin mr-2" />}{c.cta}
              </Button>
            </div>
          </form>
        )}
      </section>
    </Layout>
  );
};

export default BusinessGifts;
