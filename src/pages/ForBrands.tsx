import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { useLanguage } from '@/contexts/LanguageContext';
import { Check, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ForBrands = () => {
  const { language } = useLanguage();
  const [sent, setSent] = useState(false);

  const c = {
    en: {
      hero: 'Get your brand in front of Bavaria’s most curious audience',
      sub: 'BayernOriginal is read by travellers, food lovers, and design-conscious locals who actively seek out independent Bavarian makers. List your brand and become part of the story.',
      plans: 'Choose your listing',
      tiers: [
        { name: 'Basic', price: 'Free', features: ['Listed in maker directory', 'Maker profile page', 'Direct link to your shop'], cta: 'Get listed' },
        { name: 'Featured', price: '€99/month', features: ['Everything in Basic', 'Homepage placement', 'Category top slot', 'One social media feature per month'], cta: 'Become featured', highlight: true },
        { name: 'Editorial', price: '€299/month', features: ['Everything in Featured', 'Full Journal story about your brand', 'Newsletter feature to all subscribers', 'Quarterly performance report'], cta: 'Apply for editorial' },
      ],
      testimonialsTitle: 'What our makers say',
      testimonials: [
        { quote: '“Within a month of being featured we tripled our direct website traffic from German visitors.”', name: 'Elena, ceramic studio in Chiemgau' },
        { quote: '“The editorial story brought us our first international wholesale order.”', name: 'Markus, Franconian winery' },
      ],
      popular: 'Most popular',
      faqEyebrow: 'Support & FAQ',
      faqTitle: 'Common\nquestions',
      faqIntro: 'Everything you need to know about partnering with BayernOriginal.',
      faqContactLine: "Can't find what you're looking for?",
      faqContactCta: 'Contact our team',
      faqGroups: [
        {
          id: 'membership',
          label: 'Membership & Plans',
          items: [
            { q: 'How long is the commitment?', tag: 'Flexibility', a: 'Monthly, cancel anytime. No long-term contracts — you stay because it works, not because you have to.' },
            { q: 'Can I upgrade or downgrade my plan?', tag: 'Plans', a: 'Yes, anytime. Just get in touch and the change takes effect from your next billing cycle.' },
          ],
        },
        {
          id: 'visibility',
          label: 'Visibility & Reach',
          items: [
            { q: 'How much traffic does BayernOriginal get?', tag: 'Audience', a: "We're growing fast. Contact us for current numbers and the referral data we share with partners." },
            { q: 'What does "featured" placement mean?', tag: 'Placement', a: 'Your brand appears at the top of the homepage makers section and at the top of the category you belong to.' },
          ],
        },
        {
          id: 'content',
          label: 'Content & Trust',
          items: [
            { q: 'Who writes the editorial story?', tag: 'Editorial', a: 'We do — based on a short briefing from you. No drafts to write, no effort on your side beyond a conversation.' },
            { q: 'Are the testimonials from real makers?', tag: 'Trust', a: "These are illustrative examples. We'll happily connect you with current partners on request." },
          ],
        },
      ],
      formTitle: 'Tell us about your brand',
      sentMsg: 'Thanks — we’ll be in touch within 48 hours.',
      labels: { name: 'Your name', brand: 'Brand name', email: 'Email', message: 'About your craft', send: 'Send inquiry' },
    },
    de: {
      hero: 'Bringen Sie Ihre Marke vor Bayerns neugierigstes Publikum',
      sub: 'BayernOriginal wird von Reisenden, Genießern und designbewussten Einheimischen gelesen, die gezielt unabhängige bayerische Macher suchen. Listen Sie Ihre Marke und werden Sie Teil der Geschichte.',
      plans: 'Wählen Sie Ihre Listung',
      tiers: [
        { name: 'Basic', price: 'Kostenlos', features: ['Eintrag im Macher-Verzeichnis', 'Profilseite Ihrer Marke', 'Direktlink zu Ihrem Shop'], cta: 'Eintragen' },
        { name: 'Featured', price: '99 €/Monat', features: ['Alles aus Basic', 'Platzierung auf der Startseite', 'Top-Platz in der Kategorie', 'Ein Social-Media-Feature pro Monat'], cta: 'Featured werden', highlight: true },
        { name: 'Editorial', price: '299 €/Monat', features: ['Alles aus Featured', 'Eigene Journal-Story über Ihre Marke', 'Newsletter-Feature an alle Abonnenten', 'Quartalsweiser Performance-Report'], cta: 'Editorial anfragen' },
      ],
      testimonialsTitle: 'Was unsere Macher sagen',
      testimonials: [
        { quote: '„Innerhalb eines Monats nach unserem Feature hat sich unser deutscher Direkt-Traffic verdreifacht.“', name: 'Elena, Keramikstudio im Chiemgau' },
        { quote: '„Die Editorial-Story brachte uns unsere erste internationale Großhandelsbestellung.“', name: 'Markus, Fränkisches Weingut' },
      ],
      popular: 'Am beliebtesten',
      faqEyebrow: 'Support & FAQ',
      faqTitle: 'Häufige\nFragen',
      faqIntro: 'Alles, was Sie über eine Partnerschaft mit BayernOriginal wissen müssen.',
      faqContactLine: 'Nicht das gefunden, was Sie suchen?',
      faqContactCta: 'Kontaktieren Sie uns',
      faqGroups: [
        {
          id: 'membership',
          label: 'Mitgliedschaft & Pläne',
          items: [
            { q: 'Wie lange ist die Laufzeit?', tag: 'Flexibilität', a: 'Monatlich, jederzeit kündbar. Keine Langzeitverträge — Sie bleiben, weil es funktioniert.' },
            { q: 'Kann ich meinen Plan upgraden oder downgraden?', tag: 'Pläne', a: 'Ja, jederzeit. Melden Sie sich einfach bei uns; die Änderung gilt ab dem nächsten Abrechnungszeitraum.' },
          ],
        },
        {
          id: 'visibility',
          label: 'Sichtbarkeit & Reichweite',
          items: [
            { q: 'Wie viel Traffic hat BayernOriginal?', tag: 'Publikum', a: 'Wir wachsen schnell. Kontaktieren Sie uns für aktuelle Zahlen und die Referral-Daten, die wir mit Partnern teilen.' },
            { q: 'Was bedeutet „Featured"-Platzierung?', tag: 'Platzierung', a: 'Ihre Marke erscheint oben im Macher-Bereich der Startseite und oben in Ihrer Kategorie.' },
          ],
        },
        {
          id: 'content',
          label: 'Inhalt & Vertrauen',
          items: [
            { q: 'Wer schreibt die Editorial-Story?', tag: 'Redaktion', a: 'Wir — auf Basis eines kurzen Briefings von Ihnen. Keine Entwürfe, kein Aufwand außer einem Gespräch.' },
            { q: 'Sind die Testimonials von echten Machern?', tag: 'Vertrauen', a: 'Es handelt sich um illustrative Beispiele. Gerne stellen wir auf Anfrage Kontakt zu aktuellen Partnern her.' },
          ],
        },
      ],
      formTitle: 'Erzählen Sie uns von Ihrer Marke',
      sentMsg: 'Danke — wir melden uns innerhalb von 48 Stunden.',
      labels: { name: 'Ihr Name', brand: 'Markenname', email: 'E-Mail', message: 'Über Ihr Handwerk', send: 'Anfrage senden' },
    },
  }[language];

  return (
    <Layout>
      <SEO
        title={language === 'de' ? 'Für Marken' : 'For Brands'}
        description={language === 'de'
          ? 'Listen Sie Ihre bayerische Marke auf BayernOriginal — Verzeichnis, Featured-Platzierungen und redaktionelle Geschichten.'
          : "List your Bavarian brand on BayernOriginal — directory, featured placements, and editorial stories."
        }
        url="/for-brands"
        locale={language === 'de' ? 'de_DE' : 'en_US'}
      />

      {/* Hero */}
      <section className="py-16 md:py-24 bg-background border-b border-border">
        <div className="container-wide max-w-4xl">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.05] tracking-tight mb-6">
            {c.hero}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl">
            {c.sub}
          </p>
        </div>
      </section>

      {/* Tiers */}
      <section className="py-16 md:py-24 section-alt">
        <div className="container-wide">
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-10 md:mb-14 tracking-tight">{c.plans}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {c.tiers.map((tier) => (
              <div
                key={tier.name}
                className={`relative flex flex-col p-8 bg-card border ${tier.highlight ? 'border-primary ring-1 ring-primary' : 'border-border'}`}
              >
                {tier.highlight && (
                  <span className="absolute -top-3 left-8 inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-wider rounded-full">
                    {c.popular}
                  </span>
                )}
                <h3 className="font-display text-2xl font-semibold mb-2">{tier.name}</h3>
                <p className="font-display text-3xl text-primary mb-6">{tier.price}</p>
                <ul className="space-y-3 mb-8 flex-1">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  className={`w-full rounded-sm ${tier.highlight ? 'bg-primary text-primary-foreground' : 'bg-transparent border border-primary text-primary hover:bg-primary hover:text-primary-foreground'}`}
                  variant={tier.highlight ? 'default' : 'outline'}
                >
                  <a href="#contact">{tier.cta}</a>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-background border-t border-border">
        <div className="container-wide max-w-5xl">
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-10 tracking-tight">{c.testimonialsTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {c.testimonials.map((t) => (
              <blockquote key={t.name} className="p-8 bg-card border border-border">
                <p className="font-display text-xl md:text-2xl leading-snug mb-4">{t.quote}</p>
                <footer className="text-sm text-muted-foreground uppercase tracking-wider">— {t.name}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 bg-background border-t border-border">
        <div className="container-wide max-w-3xl">
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-10 tracking-tight">{c.faqTitle}</h2>
          <dl className="divide-y divide-border border-y border-border">
            {c.faq.map((item) => (
              <div key={item.q} className="py-6">
                <dt className="font-display text-lg md:text-xl font-semibold mb-2">{item.q}</dt>
                <dd className="text-muted-foreground leading-relaxed">{item.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Contact form */}
      <section id="contact" className="py-16 md:py-24 section-alt border-t border-border">
        <div className="container-wide max-w-2xl">
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-8 tracking-tight">{c.formTitle}</h2>
          {sent ? (
            <div className="p-8 bg-primary/10 border border-primary text-primary text-center font-medium">
              {c.sentMsg}
            </div>
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              className="space-y-4"
            >
              <input required placeholder={c.labels.name} className="w-full px-4 py-3 bg-background border border-border rounded-sm focus:outline-none focus:border-primary" />
              <input required placeholder={c.labels.brand} className="w-full px-4 py-3 bg-background border border-border rounded-sm focus:outline-none focus:border-primary" />
              <input required type="email" placeholder={c.labels.email} className="w-full px-4 py-3 bg-background border border-border rounded-sm focus:outline-none focus:border-primary" />
              <textarea required rows={5} placeholder={c.labels.message} className="w-full px-4 py-3 bg-background border border-border rounded-sm focus:outline-none focus:border-primary resize-y" />
              <Button type="submit" size="lg" className="rounded-sm bg-primary hover:bg-alpine-green-dark text-primary-foreground gap-2">
                <Mail className="h-4 w-4" />
                {c.labels.send}
              </Button>
            </form>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default ForBrands;
