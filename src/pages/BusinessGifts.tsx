import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Loader2 } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { z } from 'zod';
import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';

import genussImg from '@/assets/gifts/genuss.jpg';
import premiumImg from '@/assets/gifts/premium.jpg';
import signatureImg from '@/assets/gifts/signature.jpg';

const IMAGES: Record<string, string> = { genuss: genussImg, premium: premiumImg, signature: signatureImg };

export const GIFT_PATH = '/firmenpraesente';

const PERSONALISATION = ['card', 'branding', 'packaging', 'selection'] as const;

const copy = {
  de: {
    seoTitle: 'Firmenpräsente aus Bayern – kuratiert von BayernOriginal',
    seoDesc: 'Besondere Firmenpräsente mit ausgewählten Produkten bayerischer Macher – abgestimmt auf Budget, Anlass, Menge und Personalisierung. Jetzt unverbindlich anfragen.',
    crumb: 'Firmenpräsente',
    title: 'Besondere Firmenpräsente aus Bayern',
    intro: 'BayernOriginal stellt durchdachte Firmengeschenke mit ausgewählten Produkten bayerischer Macher zusammen – abgestimmt auf Ihr Budget, Ihren Anlass, die Menge und Ihre Wünsche zur Personalisierung.',
    cta: 'Firmenpräsente anfragen',
    occasions: ['Mitarbeitergeschenke', 'Kundengeschenke', 'Weihnachtsgeschenke', 'Geschäftspartner', 'Events & Konferenzen'],
    choose: 'Dieses Konzept anfragen', chosen: 'Ausgewählt', imgNote: 'Beispielbild – der tatsächliche Inhalt wird individuell zusammengestellt.',
    conceptsTitle: 'Beispielhafte Geschenkkonzepte',
    conceptsNote: 'Die Budgets sind unverbindliche Planungswerte, keine bestätigten Angebote. Verfügbarkeit, Inhalt, Lieferung und Preis werden für jede Anfrage individuell bestätigt.',
    concepts: [
      ['genuss', 'Bayerische Genussbox', 'Richtwert ca. 35 € pro Empfänger', 'Eine kleine Auswahl bayerischer Spezialitäten – ideal als Dankeschön für Teams oder Gäste.'],
      ['premium', 'Bayern Original Premium', 'Richtwert ca. 65 € pro Empfänger', 'Eine kuratierte Mischung aus Genuss und Handwerk ausgewählter bayerischer Macher.'],
      ['signature', 'Bayern Original Signature', 'Richtwert ca. 100 € pro Empfänger', 'Ein individuell zusammengestelltes Präsent für besondere Kunden und Partner.'],
    ],
    persTitle: 'Personalisierung',
    persNote: 'Welche Optionen möglich sind, hängt von den beteiligten Machern ab und wird im Angebot bestätigt.',
    pers: { card: ['Grußkarten', 'Persönliche Botschaft im Namen Ihres Unternehmens.'], branding: ['Firmenbranding', 'Logo auf Karte, Banderole oder Verpackung – sofern umsetzbar.'], packaging: ['Verpackung', 'Abgestimmte Geschenkverpackung für Ihren Anlass.'], selection: ['Eigene Produktauswahl', 'Zusammenstellung nach Ihren Vorgaben und Vorlieben.'] },
    processTitle: 'So läuft es ab',
    process: [['Anfrage', 'Sie nennen Anlass, Menge, Budget und Termin.'], ['Kuratierung', 'Wir wählen passende Produkte bayerischer Macher aus.'], ['Angebot', 'Sie erhalten ein Konzept mit bestätigten Preisen.'], ['Freigabe', 'Sie geben Inhalt, Personalisierung und Termin frei.'], ['Umsetzung', 'Macher bzw. Fulfilment-Partner liefern nach Absprache.']],
    benefitsTitle: 'Warum BayernOriginal',
    benefits: [['Kuratierte Auswahl', 'Produkte von Machern, die wir nach unseren veröffentlichten Kriterien auswählen.'], ['Ein Ansprechpartner', 'Wir koordinieren Auswahl, Angebot und Abstimmung mit den Machern.'], ['Passend zum Budget', 'Konzepte für unterschiedliche Budgets und Mengen.'], ['Transparent', 'Richtwerte vorab, verbindliche Preise erst im individuellen Angebot.']],
    formTitle: 'Firmenpräsente anfragen',
    formIntro: 'Pflichtfelder sind mit * markiert. Alle anderen Angaben sind optional – je mehr wir wissen, desto genauer das Angebot.',
    occasion: 'Anlass', occasionPh: 'z. B. Weihnachten, Kundengeschenk', concept: 'Geschenkkonzept', conceptNone: 'Noch offen',
    recipients: 'Geschätzte Menge (Empfänger)', budget: 'Budget pro Empfänger (Richtwert)', personalisation: 'Personalisierung',
    delivery: 'Lieferung', deliveryOpts: { one: 'An eine Adresse', multiple: 'An mehrere Adressen', undecided: 'Noch offen' },
    date: 'Gewünschter Liefertermin', company: 'Unternehmen *', name: 'Ansprechperson *', email: 'Geschäftliche E-Mail *', phone: 'Telefon (optional)',
    message: 'Weitere Wünsche', dateNote: 'Termine werden erst nach Rückmeldung der Macher bestätigt.',
    privacy: 'Wir verwenden Ihre Angaben ausschließlich zur Bearbeitung dieser Anfrage. Details in der', privacyLink: 'Datenschutzerklärung', imprint: 'Impressum',
    sent: 'Vielen Dank – Ihre Anfrage ist eingegangen. Wir melden uns per E-Mail mit den nächsten Schritten.',
    error: 'Die Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie an contact@bayernoriginal.de.',
    errName: 'Bitte geben Sie Ihren Namen an.', errCompany: 'Bitte geben Sie Ihr Unternehmen an.', errEmail: 'Bitte geben Sie eine gültige E-Mail-Adresse an.',
    faqTitle: 'Häufige Fragen',
    faq: [
      ['Gibt es eine Mindestmenge?', 'Eine feste Mindestmenge legen wir nicht pauschal fest. Sie hängt von den beteiligten Machern und der Personalisierung ab und wird im Angebot genannt.'],
      ['Wie viel Vorlauf brauchen Sie?', 'Je früher, desto besser – besonders vor Weihnachten. Realistische Termine bestätigen wir erst nach Rückmeldung der Macher.'],
      ['Ist Personalisierung möglich?', 'Grußkarten, Branding, Verpackung und eine eigene Auswahl sind je nach Macher möglich. Was umsetzbar ist, steht im Angebot.'],
      ['Wie wird geliefert?', 'An eine zentrale Adresse oder an mehrere Empfänger, je nach Absprache. Versand erfolgt durch die Macher oder Fulfilment-Partner.'],
      ['Sind die Preise verbindlich?', 'Nein. Die genannten Budgets sind Richtwerte. Verbindliche Preise, Inhalte und Liefertermine erhalten Sie im individuellen Angebot.'],
      ['Verkauft BayernOriginal die Produkte selbst?', 'BayernOriginal kuratiert und koordiniert. Die Produkte stammen von den teilnehmenden Machern oder Fulfilment-Partnern.'],
    ],
    finalTitle: 'Bereit für Ihr Firmenpräsent?', finalText: 'Erzählen Sie uns von Ihrem Vorhaben – unverbindlich und kostenlos.',
  },
  en: {
    seoTitle: 'Corporate gifts from Bavaria – curated by BayernOriginal',
    seoDesc: 'Distinctive corporate gifts with selected products from Bavarian makers, tailored to budget, occasion, quantity and personalisation. Request a free proposal.',
    crumb: 'Corporate gifts',
    title: 'Distinctive corporate gifts from Bavaria',
    intro: 'BayernOriginal puts together thoughtful corporate gifts using selected products from Bavarian makers – tailored to your budget, occasion, quantity and personalisation needs.',
    cta: 'Request corporate gifts',
    occasions: ['Employee gifts', 'Client gifts', 'Christmas gifts', 'Business partners', 'Events & conferences'],
    choose: 'Request this concept', chosen: 'Selected', imgNote: 'Example image – actual contents are assembled individually.',
    conceptsTitle: 'Sample gift concepts',
    conceptsNote: 'Budgets are indicative planning values, not confirmed offers. Availability, contents, delivery and price are confirmed individually for every enquiry.',
    concepts: [
      ['genuss', 'Bavarian Taste Box', 'Indicative approx. €35 per recipient', 'A small selection of Bavarian specialities – a thank-you for teams or guests.'],
      ['premium', 'Bayern Original Premium', 'Indicative approx. €65 per recipient', 'A curated mix of food and craft from selected Bavarian makers.'],
      ['signature', 'Bayern Original Signature', 'Indicative approx. €100 per recipient', 'An individually assembled gift for key clients and partners.'],
    ],
    persTitle: 'Personalisation',
    persNote: 'Which options are possible depends on the makers involved and is confirmed in the proposal.',
    pers: { card: ['Greeting cards', 'A personal message on behalf of your company.'], branding: ['Company branding', 'Logo on card, sleeve or packaging – where feasible.'], packaging: ['Packaging', 'Gift packaging matched to your occasion.'], selection: ['Custom selection', 'Assembled to your brief and preferences.'] },
    processTitle: 'How it works',
    process: [['Enquiry', 'Tell us occasion, quantity, budget and timing.'], ['Curation', 'We select suitable products from Bavarian makers.'], ['Proposal', 'You receive a concept with confirmed prices.'], ['Approval', 'You approve contents, personalisation and date.'], ['Fulfilment', 'Makers or fulfilment partners deliver as agreed.']],
    benefitsTitle: 'Why BayernOriginal',
    benefits: [['Curated selection', 'Products from makers chosen against our published criteria.'], ['One contact', 'We coordinate selection, proposal and alignment with the makers.'], ['Fits your budget', 'Concepts for different budgets and quantities.'], ['Transparent', 'Indicative budgets up front, binding prices only in your proposal.']],
    formTitle: 'Request corporate gifts',
    formIntro: 'Required fields are marked *. Everything else is optional – the more we know, the more precise the proposal.',
    occasion: 'Occasion', occasionPh: 'e.g. Christmas, client gift', concept: 'Gift concept', conceptNone: 'Not decided',
    recipients: 'Estimated quantity (recipients)', budget: 'Budget per recipient (indicative)', personalisation: 'Personalisation',
    delivery: 'Delivery', deliveryOpts: { one: 'To one address', multiple: 'To multiple addresses', undecided: 'Not decided' },
    date: 'Preferred delivery date', company: 'Company *', name: 'Contact person *', email: 'Business email *', phone: 'Phone (optional)',
    message: 'Additional requirements', dateNote: 'Dates are only confirmed once makers have responded.',
    privacy: 'We use your details only to handle this enquiry. See our', privacyLink: 'privacy policy', imprint: 'Legal notice',
    sent: 'Thank you – your enquiry has been received. We will email you with next steps.',
    error: 'Your enquiry could not be sent. Please try again or write to contact@bayernoriginal.de.',
    errName: 'Please enter your name.', errCompany: 'Please enter your company.', errEmail: 'Please enter a valid email address.',
    faqTitle: 'Frequently asked questions',
    faq: [
      ['Is there a minimum quantity?', 'We don’t set a blanket minimum. It depends on the makers involved and the personalisation, and is stated in the proposal.'],
      ['How much lead time do you need?', 'The earlier the better – especially before Christmas. We confirm realistic dates only after makers respond.'],
      ['Is personalisation possible?', 'Greeting cards, branding, packaging and custom selections are possible depending on the maker. What’s feasible is stated in the proposal.'],
      ['How is delivery handled?', 'To one central address or to multiple recipients, as agreed. Shipping is handled by makers or fulfilment partners.'],
      ['Are the prices binding?', 'No. The budgets shown are indicative. Binding prices, contents and dates come with your individual proposal.'],
      ['Does BayernOriginal sell the products itself?', 'BayernOriginal curates and coordinates. Products come from participating makers or fulfilment partners.'],
    ],
    finalTitle: 'Ready to plan your corporate gift?', finalText: 'Tell us about your project – free and without obligation.',
  },
};

const Schema = z.object({
  company: z.string().trim().min(1).max(200),
  name: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(320),
});

const BusinessGifts = () => {
  const { language } = useLanguage();
  const de = language === 'de';
  const c = copy[de ? 'de' : 'en'];
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const idRef = useRef<string | null>(null);
  const [concept, setConcept] = useState('');
  const pick = (key: string) => {
    setConcept(key);
    document.getElementById('anfrage')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => document.getElementById('concept')?.focus({ preventScroll: true }), 600);
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;
    const f = new FormData(e.currentTarget);
    const s = (k: string) => (String(f.get(k) ?? '').trim() || null);
    const v = Schema.safeParse({ company: s('company') ?? '', name: s('name') ?? '', email: s('email') ?? '' });
    if (!v.success) {
      const errs: Record<string, string> = {};
      for (const i of v.error.issues) errs[String(i.path[0])] = i.path[0] === 'email' ? c.errEmail : i.path[0] === 'name' ? c.errName : c.errCompany;
      setErrors(errs);
      document.getElementById(Object.keys(errs)[0])?.focus();
      return;
    }
    setErrors({});
    setStatus('sending');
    // Stable id per form session: a retried submit can't create a duplicate row.
    idRef.current ??= crypto.randomUUID();
    const id = idRef.current;
    const recipients = s('recipients');
    const { error } = await supabase.from('business_gift_enquiries').insert({
      id,
      company: v.data.company,
      contact_name: v.data.name,
      email: v.data.email,
      phone: s('phone'),
      recipients: recipients ? Math.max(1, Math.min(100000, Math.round(Number(recipients)))) || null : null,
      budget_per_person: s('budget'),
      gift_concept: c.concepts.find(([k]) => k === concept)?.[1] ?? null,
      personalisation: f.getAll('personalisation').map(String).filter((p) => (PERSONALISATION as readonly string[]).includes(p)),
      custom_branding: f.getAll('personalisation').includes('branding'),
      delivery_preference: s('delivery'),
      delivery_date: s('date'),
      occasion: s('occasion'),
      message: s('message'),
      language: de ? 'de' : 'en',
    });
    if (error && error.code !== '23505') { setStatus('error'); return; }
    setStatus('sent');
    supabase.functions.invoke('notify-maker-submission', { body: { kind: 'gift', id } }).catch(() => {});
  };

  const faqLd = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: c.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };

  return (
    <Layout>
      <SEO title={c.seoTitle} description={c.seoDesc} url={GIFT_PATH} locale={de ? 'de_DE' : 'en_US'} />
      <Helmet><script type="application/ld+json">{JSON.stringify(faqLd)}</script></Helmet>
      <BreadcrumbJsonLd items={[{ name: de ? 'Startseite' : 'Home', path: '/' }, { name: c.crumb, path: GIFT_PATH }]} />

      <section className="bg-card border-b border-border">
        <div className="container-wide py-14 md:py-24 max-w-3xl">
          <h1 className="font-display text-3xl md:text-5xl font-semibold mb-5 leading-tight">{c.title}</h1>
          <p className="text-lg text-muted-foreground mb-8">{c.intro}</p>
          <Button asChild size="lg" className="rounded-sm"><a href="#anfrage">{c.cta}</a></Button>
          <ul className="flex flex-wrap gap-2 mt-8">{c.occasions.map((o) => <li key={o} className="badge-category">{o}</li>)}</ul>
        </div>
      </section>

      <section className="container-wide py-12 md:py-16">
        <h2 className="font-display text-2xl md:text-3xl font-semibold mb-2">{c.conceptsTitle}</h2>
        <p className="text-sm text-muted-foreground mb-8 max-w-2xl">{c.conceptsNote}</p>
        <div className="grid md:grid-cols-3 gap-6">
          {c.concepts.map(([k, n, p, d]) => (
            <article key={k} className={`border bg-background flex flex-col overflow-hidden transition-shadow hover:shadow-md ${concept === k ? 'border-primary ring-1 ring-primary' : 'border-border'}`}>
              <img src={IMAGES[k]} alt={n} width={1024} height={768} loading="lazy" className="w-full aspect-[4/3] object-cover" />
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-display text-xl font-semibold">{n}</h3>
                <p className="text-sm font-medium text-primary mt-1 mb-3">{p}</p>
                <p className="text-sm text-muted-foreground mb-6">{d}</p>
                <Button type="button" variant={concept === k ? 'default' : 'outline'} className="rounded-sm mt-auto gap-2" onClick={() => pick(k)} aria-pressed={concept === k}>
                  {concept === k && <Check className="h-4 w-4" />}{concept === k ? c.chosen : c.choose}
                </Button>
              </div>
            </article>
          ))}
        </div>
        <p className="text-xs text-muted-foreground mt-4">{c.imgNote}</p>
      </section>

      <section className="bg-card border-y border-border">
        <div className="container-wide py-12 md:py-16">
          <h2 className="font-display text-2xl md:text-3xl font-semibold mb-2">{c.persTitle}</h2>
          <p className="text-sm text-muted-foreground mb-8">{c.persNote}</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PERSONALISATION.map((k) => (
              <div key={k} className="border-l-2 border-primary pl-4">
                <h3 className="font-semibold mb-1">{c.pers[k][0]}</h3>
                <p className="text-sm text-muted-foreground">{c.pers[k][1]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-wide py-12 md:py-16">
        <h2 className="font-display text-2xl md:text-3xl font-semibold mb-8">{c.processTitle}</h2>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {c.process.map(([t, d], i) => (
            <li key={t} className="border border-border p-5 bg-background">
              <span className="font-display text-3xl text-primary">{i + 1}</span>
              <h3 className="font-semibold mt-2 mb-1">{t}</h3>
              <p className="text-sm text-muted-foreground">{d}</p>
            </li>
          ))}
        </ol>
        <h2 className="font-display text-2xl md:text-3xl font-semibold mt-14 mb-8">{c.benefitsTitle}</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {c.benefits.map(([t, d]) => (
            <div key={t}><h3 className="font-semibold mb-1">{t}</h3><p className="text-sm text-muted-foreground">{d}</p></div>
          ))}
        </div>
      </section>

      <section id="anfrage" className="bg-card border-y border-border scroll-mt-24">
        <div className="container-wide py-12 md:py-16 max-w-2xl">
          <h2 className="font-display text-2xl md:text-3xl font-semibold mb-2">{c.formTitle}</h2>
          <p className="text-sm text-muted-foreground mb-6">{c.formIntro}</p>
          {status === 'sent' ? (
            <p role="status" className="flex gap-2 border border-border p-6 bg-background"><Check className="h-5 w-5 text-primary shrink-0" />{c.sent}</p>
          ) : (
            <form onSubmit={onSubmit} noValidate className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5"><Label htmlFor="occasion">{c.occasion}</Label><Input id="occasion" name="occasion" maxLength={100} placeholder={c.occasionPh} /></div>
              <div className="space-y-1.5"><Label htmlFor="concept">{c.concept}</Label>
                <select id="concept" name="concept" value={concept} onChange={(e) => setConcept(e.target.value)} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                  <option value="">{c.conceptNone}</option>
                  {c.concepts.map(([k, n]) => <option key={k} value={k}>{n}</option>)}
                </select>
              </div>
              <div className="space-y-1.5"><Label htmlFor="recipients">{c.recipients}</Label><Input id="recipients" name="recipients" type="number" inputMode="numeric" min={1} max={100000} /></div>
              <div className="space-y-1.5"><Label htmlFor="budget">{c.budget}</Label><Input id="budget" name="budget" maxLength={50} placeholder="€" /></div>
              <fieldset className="sm:col-span-2 space-y-2">
                <legend className="text-sm font-medium mb-1">{c.personalisation}</legend>
                <div className="grid sm:grid-cols-2 gap-2">
                  {PERSONALISATION.map((k) => (
                    <label key={k} className="flex items-center gap-2 text-sm"><input type="checkbox" name="personalisation" value={k} className="h-4 w-4 accent-primary" />{c.pers[k][0]}</label>
                  ))}
                </div>
              </fieldset>
              <fieldset className="sm:col-span-2 space-y-2">
                <legend className="text-sm font-medium mb-1">{c.delivery}</legend>
                <div className="flex flex-wrap gap-4">
                  {(['one', 'multiple', 'undecided'] as const).map((k) => (
                    <label key={k} className="flex items-center gap-2 text-sm"><input type="radio" name="delivery" value={k} className="h-4 w-4 accent-primary" />{c.deliveryOpts[k]}</label>
                  ))}
                </div>
              </fieldset>
              <div className="space-y-1.5 sm:col-span-2"><Label htmlFor="date">{c.date}</Label><Input id="date" name="date" type="date" aria-describedby="date-note" /><p id="date-note" className="text-xs text-muted-foreground">{c.dateNote}</p></div>
              {([['company', c.company, 'text', 200, 'organization'], ['name', c.name, 'text', 200, 'name'], ['email', c.email, 'email', 320, 'email'], ['phone', c.phone, 'tel', 50, 'tel']] as const).map(([k, l, t, m, ac]) => (
                <div key={k} className={`space-y-1.5 ${k === 'email' || k === 'phone' ? '' : ''}`}>
                  <Label htmlFor={k}>{l}</Label>
                  <Input id={k} name={k} type={t} maxLength={m} autoComplete={ac} required={k !== 'phone'}
                    aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `${k}-err` : undefined} />
                  {errors[k] && <p id={`${k}-err`} className="text-xs text-destructive">{errors[k]}</p>}
                </div>
              ))}
              <div className="space-y-1.5 sm:col-span-2"><Label htmlFor="message">{c.message}</Label><Textarea id="message" name="message" maxLength={3000} rows={5} /></div>
              <p className="text-xs text-muted-foreground sm:col-span-2">{c.privacy} <Link to="/privacy" className="underline">{c.privacyLink}</Link> · <Link to="/imprint" className="underline">{c.imprint}</Link></p>
              {status === 'error' && <p role="alert" className="text-sm text-destructive sm:col-span-2">{c.error}</p>}
              <div className="sm:col-span-2">
                <Button type="submit" size="lg" className="rounded-sm" disabled={status === 'sending'}>
                  {status === 'sending' && <Loader2 className="h-4 w-4 animate-spin mr-2" />}{c.cta}
                </Button>
              </div>
            </form>
          )}
        </div>
      </section>

      <section className="container-wide py-12 md:py-16 max-w-3xl">
        <h2 className="font-display text-2xl md:text-3xl font-semibold mb-6">{c.faqTitle}</h2>
        <Accordion type="single" collapsible>
          {c.faq.map(([q, a], i) => (
            <AccordionItem key={q} value={`f${i}`}><AccordionTrigger className="text-left">{q}</AccordionTrigger><AccordionContent className="text-muted-foreground">{a}</AccordionContent></AccordionItem>
          ))}
        </Accordion>
      </section>

      <section className="bg-card border-t border-border">
        <div className="container-wide py-12 md:py-16 text-center max-w-2xl">
          <h2 className="font-display text-2xl md:text-3xl font-semibold mb-3">{c.finalTitle}</h2>
          <p className="text-muted-foreground mb-6">{c.finalText}</p>
          <Button asChild size="lg" className="rounded-sm"><a href="#anfrage">{c.cta}</a></Button>
        </div>
      </section>
    </Layout>
  );
};

export default BusinessGifts;
