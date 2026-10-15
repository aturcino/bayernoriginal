import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Loader2 } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import { trackEvent } from '@/lib/analytics';

const Schema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  company: z.string().trim().max(150),
  message: z.string().trim().max(1000),
});

const COPY = {
  en: {
    title: 'Questions about Christmas gifts?',
    intro: 'Tell us briefly what you are looking for. We reply personally, usually within two working days.',
    private: 'Private', business: 'For my company',
    name: 'Name', email: 'Email', company: 'Company', message: 'Message (optional)',
    send: 'Send enquiry', sending: 'Sending…',
    errName: 'Please enter your name.', errEmail: 'Please enter a valid email address.', errCompany: 'Please enter your company.',
    error: 'Something went wrong. Please try again or email contact@bayernoriginal.de.',
    sent: 'Thank you, your enquiry has been received. We will get back to you soon.',
    corporate: 'Planning gifts for a team? See our corporate gift concepts.',
    faqTitle: 'Good to know',
    faq: [
      ['Who sells the products?', 'Each product is sold by its maker. BayernOriginal curates and links to the maker; we do not sell or ship products ourselves.'],
      ['How do I order?', 'Use "Shop at Maker" on a product to order in the maker\'s own shop. Prices, delivery and returns are set by the maker.'],
      ['Can companies order gifts for employees or clients?', 'Yes. Send a short enquiry or see our corporate gifts page; we coordinate a proposal with the makers.'],
    ],
  },
  de: {
    title: 'Fragen zu Weihnachtsgeschenken?',
    intro: 'Schreiben Sie uns kurz, was Sie suchen. Wir antworten persönlich, meist innerhalb von zwei Werktagen.',
    private: 'Privat', business: 'Für mein Unternehmen',
    name: 'Name', email: 'E-Mail', company: 'Unternehmen', message: 'Nachricht (optional)',
    send: 'Anfrage senden', sending: 'Wird gesendet…',
    errName: 'Bitte geben Sie Ihren Namen ein.', errEmail: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.', errCompany: 'Bitte geben Sie Ihr Unternehmen an.',
    error: 'Etwas ist schiefgelaufen. Bitte erneut versuchen oder an contact@bayernoriginal.de schreiben.',
    sent: 'Vielen Dank, Ihre Anfrage ist eingegangen. Wir melden uns bald.',
    corporate: 'Geschenke für ein Team geplant? Zu unseren Firmenpräsenten.',
    faqTitle: 'Gut zu wissen',
    faq: [
      ['Wer verkauft die Produkte?', 'Jedes Produkt wird vom jeweiligen Macher verkauft. BayernOriginal wählt aus und verlinkt; wir verkaufen oder versenden selbst keine Produkte.'],
      ['Wie bestelle ich?', 'Über „Beim Macher kaufen“ bestellen Sie direkt im Shop des Machers. Preise, Versand und Rückgabe legt der Macher fest.'],
      ['Können Unternehmen Geschenke für Mitarbeitende oder Kunden bestellen?', 'Ja. Senden Sie eine kurze Anfrage oder besuchen Sie unsere Firmenpräsente; wir stimmen ein Angebot mit den Machern ab.'],
    ],
  },
};

export function GuideEnquiry({ guideSlug }: { guideSlug: string }) {
  const { language } = useLanguage();
  const de = language === 'de';
  const c = COPY[de ? 'de' : 'en'];
  const [buyer, setBuyer] = useState<'private' | 'company'>('private');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const idRef = useRef<string | null>(null);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const g = (k: string) => String(f.get(k) ?? '');
    const v = Schema.safeParse({ name: g('name'), email: g('email'), company: g('company'), message: g('message') });
    const errs: Record<string, string> = {};
    if (!v.success) for (const i of v.error.issues) {
      const k = String(i.path[0]);
      errs[k] = k === 'email' ? c.errEmail : k === 'name' ? c.errName : c.errCompany;
    }
    if (v.success && buyer === 'company' && !v.data.company) errs.company = c.errCompany;
    if (Object.keys(errs).length || !v.success) {
      setErrors(errs);
      document.getElementById(`ge-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setErrors({});
    setStatus('sending');
    idRef.current ??= crypto.randomUUID();
    const id = idRef.current;
    const { error } = await supabase.from('business_gift_enquiries').insert({
      id,
      contact_name: v.data.name,
      email: v.data.email,
      company: buyer === 'company' ? v.data.company : null,
      message: v.data.message || null,
      occasion: de ? 'Weihnachten (Guide München)' : 'Christmas (Munich guide)',
      gift_concept: buyer === 'company' ? (de ? 'Firmenanfrage' : 'Company enquiry') : (de ? 'Privatanfrage' : 'Private enquiry'),
      source: guideSlug,
      language: de ? 'de' : 'en',
    });
    if (error && error.code !== '23505') { setStatus('error'); return; }
    setStatus('sent');
    trackEvent({ name: 'christmas_enquiry_submitted', params: { guide_slug: guideSlug, buyer_type: buyer, language: de ? 'de' : 'en' } });
    supabase.functions.invoke('notify-maker-submission', { body: { kind: 'gift', id } }).catch(() => {});
  };

  const faqLd = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: c.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };

  return (
    <section id="guide-enquiry" className="border-t border-border py-12 md:py-20">
      <Helmet><script type="application/ld+json">{JSON.stringify(faqLd)}</script></Helmet>
      <div className="container-wide grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="mb-3">{c.title}</h2>
          <p className="mb-6 text-muted-foreground">{c.intro}</p>
          {status === 'sent' ? (
            <div className="flex items-start gap-3 border border-border bg-muted p-5" role="status">
              <Check className="mt-0.5 h-5 w-5 text-primary" />
              <div>
                <p>{c.sent}</p>
                {buyer === 'company' && <Link to="/firmenpraesente" className="mt-2 inline-block text-sm font-medium text-primary">{c.corporate}</Link>}
              </div>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-4">
              <div role="radiogroup" className="flex gap-2">
                {(['private', 'company'] as const).map((b) => (
                  <Button key={b} type="button" role="radio" aria-checked={buyer === b} variant={buyer === b ? 'default' : 'outline'} onClick={() => setBuyer(b)}>
                    {b === 'private' ? c.private : c.business}
                  </Button>
                ))}
              </div>
              {[
                ['name', c.name, 'text'],
                ['email', c.email, 'email'],
                ...(buyer === 'company' ? [['company', c.company, 'text']] : []),
              ].map(([k, label, type]) => (
                <div key={k}>
                  <Label htmlFor={`ge-${k}`}>{label}</Label>
                  <Input id={`ge-${k}`} name={k} type={type} maxLength={k === 'email' ? 255 : 150} aria-invalid={!!errors[k]} />
                  {errors[k] && <p className="mt-1 text-sm text-destructive">{errors[k]}</p>}
                </div>
              ))}
              <div>
                <Label htmlFor="ge-message">{c.message}</Label>
                <Textarea id="ge-message" name="message" maxLength={1000} rows={4} />
              </div>
              {status === 'error' && <p className="text-sm text-destructive">{c.error}</p>}
              <div className="flex flex-wrap items-center gap-4">
                <Button type="submit" disabled={status === 'sending'}>
                  {status === 'sending' ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />{c.sending}</> : c.send}
                </Button>
                {buyer === 'company' && <Link to="/firmenpraesente" className="text-sm font-medium text-primary">{c.corporate}</Link>}
              </div>
            </form>
          )}
        </div>
        <div>
          <h2 className="mb-3">{c.faqTitle}</h2>
          <Accordion type="single" collapsible>
            {c.faq.map(([q, a]) => (
              <AccordionItem key={q} value={q}>
                <AccordionTrigger className="text-left">{q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
