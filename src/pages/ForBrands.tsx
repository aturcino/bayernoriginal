import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { useLanguage } from '@/contexts/LanguageContext';
import { Check, Mail, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ForBrands = () => {
  const { language } = useLanguage();
  const [sent, setSent] = useState(false);

  const c = {
    en: {
      hero: 'Get your brand in front of Bavaria’s most curious audience',
      sub: 'BayernOriginal is read by travellers, food lovers, and design-conscious locals who actively seek out independent Bavarian makers. List your brand and become part of the story.',
      founding: {
        eyebrow: 'Founding Maker Programme · 10 spots',
        title: 'Six months free — for the makers who help us launch.',
        body: "We're looking for ten Bavarian makers to anchor the platform. In return for your story, you get our full Featured tier free for six months.",
        giveLabel: 'You give us',
        give: ['Your logo', 'A short quote about your craft', 'One Instagram post tagging @bayern.original'],
        getLabel: 'You get',
        get: ['Featured listing — 6 months free (€474 value)', 'Homepage placement', 'One Journal feature', 'Direct shop link'],
        cta: 'Apply as a founding maker',
        footnote: 'First 10 verified makers. Limited to one slot per category.',
      },
      plans: 'Choose your listing',
      tiers: [
        { name: 'Basic', price: 'Free', features: ['Listed in maker directory', 'Maker profile page', 'Direct link to your shop'], cta: 'Get listed' },
        { name: 'Featured', price: '€79/month', features: ['Everything in Basic', 'Homepage placement', 'Category top slot', 'One social media feature per month'], cta: 'Become featured', highlight: true },
        { name: 'Editorial', price: '€199/month', features: ['Everything in Featured', 'Full Journal story about your brand', 'Newsletter feature to all subscribers', 'Quarterly performance report'], cta: 'Apply for editorial' },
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
            
          ],
        },
      ],
      formTitle: 'Tell us about your brand',
      sentMsg: 'Thanks — we’ll be in touch within 48 hours.',
      labels: { name: 'Your name', brand: 'Brand name', website: 'Your website', email: 'Email', message: 'About your craft', send: 'Send inquiry' },
      placeholders: { website: 'yourwebsite.com' },
    },
    de: {
      hero: 'Bringen Sie Ihre Marke vor Bayerns neugierigstes Publikum',
      sub: 'BayernOriginal wird von Reisenden, Genießern und designbewussten Einheimischen gelesen, die gezielt unabhängige bayerische Macher suchen. Listen Sie Ihre Marke und werden Sie Teil der Geschichte.',
      founding: {
        eyebrow: 'Gründungs-Macher · 10 Plätze',
        title: 'Sechs Monate kostenlos — für die Macher, die uns starten helfen.',
        body: 'Wir suchen zehn bayerische Macher, die unsere Plattform mit prägen. Im Gegenzug für Ihre Geschichte erhalten Sie unseren Featured-Tarif sechs Monate kostenlos.',
        giveLabel: 'Sie geben uns',
        give: ['Ihr Logo', 'Ein kurzes Zitat über Ihr Handwerk', 'Einen Instagram-Beitrag mit @bayern.original'],
        getLabel: 'Sie bekommen',
        get: ['Featured-Listung — 6 Monate kostenlos (Wert 474 €)', 'Platzierung auf der Startseite', 'Ein Journal-Feature', 'Direktlink zum Shop'],
        cta: 'Als Gründungs-Macher bewerben',
        footnote: 'Erste 10 geprüfte Macher. Maximal ein Platz pro Kategorie.',
      },
      plans: 'Wählen Sie Ihre Listung',
      tiers: [
        { name: 'Basic', price: 'Kostenlos', features: ['Eintrag im Macher-Verzeichnis', 'Profilseite Ihrer Marke', 'Direktlink zu Ihrem Shop'], cta: 'Eintragen' },
        { name: 'Featured', price: '79 €/Monat', features: ['Alles aus Basic', 'Platzierung auf der Startseite', 'Top-Platz in der Kategorie', 'Ein Social-Media-Feature pro Monat'], cta: 'Featured werden', highlight: true },
        { name: 'Editorial', price: '199 €/Monat', features: ['Alles aus Featured', 'Eigene Journal-Story über Ihre Marke', 'Newsletter-Feature an alle Abonnenten', 'Quartalsweiser Performance-Report'], cta: 'Editorial anfragen' },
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
            
          ],
        },
      ],
      formTitle: 'Erzählen Sie uns von Ihrer Marke',
      sentMsg: 'Danke — wir melden uns innerhalb von 48 Stunden.',
      labels: { name: 'Ihr Name', brand: 'Markenname', website: 'Ihre Website', email: 'E-Mail', message: 'Über Ihr Handwerk', send: 'Anfrage senden' },
      placeholders: { website: 'ihrewebsite.de' },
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

      {/* Founding Maker programme — limited-time launch offer */}
      <section className="py-16 md:py-20 bg-primary text-primary-foreground border-b border-primary">
        <div className="container-wide max-w-5xl">
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="h-4 w-4" />
            <span className="text-[11px] font-bold uppercase tracking-[0.18em]">
              {c.founding.eyebrow}
            </span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.1] tracking-tight mb-5 max-w-3xl">
            {c.founding.title}
          </h2>
          <p className="text-base md:text-lg text-primary-foreground/85 leading-relaxed max-w-2xl mb-10">
            {c.founding.body}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-10 pt-8 border-t border-primary-foreground/20">
            <div>
              <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary-foreground/70 mb-4">
                {c.founding.giveLabel}
              </h3>
              <ul className="space-y-3">
                {c.founding.give.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base">
                    <span className="mt-2 w-1 h-1 rounded-full bg-primary-foreground/60 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary-foreground/70 mb-4">
                {c.founding.getLabel}
              </h3>
              <ul className="space-y-3">
                {c.founding.get.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base">
                    <Check className="h-4 w-4 mt-1 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <Button
              asChild
              size="lg"
              className="rounded-sm bg-primary-foreground text-primary hover:bg-primary-foreground/90"
            >
              <a href="#contact">{c.founding.cta}</a>
            </Button>
            <p className="text-xs text-primary-foreground/70 italic">
              {c.founding.footnote}
            </p>
          </div>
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


      {/* FAQ — editorial side-nav layout */}
      <section id="faq" className="py-20 md:py-28 bg-background border-t border-border">
        <div className="container-wide max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-20">
            {/* Sticky sidebar */}
            <aside className="md:col-span-4 lg:col-span-3">
              <div className="md:sticky md:top-24 space-y-8">
                <div className="space-y-3">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary/70">
                    {c.faqEyebrow}
                  </span>
                  <h2 className="font-display text-4xl md:text-5xl font-semibold text-primary leading-[1.05] tracking-tight whitespace-pre-line">
                    {c.faqTitle}
                  </h2>
                  <p className="text-muted-foreground text-base leading-relaxed pt-2">
                    {c.faqIntro}
                  </p>
                </div>

                <nav className="flex flex-col space-y-4 pt-8 border-t border-border">
                  {c.faqGroups.map((g) => (
                    <a
                      key={g.id}
                      href={`#${g.id}`}
                      className="group inline-flex items-center gap-3 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-60 group-hover:opacity-100 group-hover:scale-125 transition-all" />
                      {g.label}
                    </a>
                  ))}
                </nav>

                <div className="pt-8 border-t border-border">
                  <p className="text-xs italic text-muted-foreground">{c.faqContactLine}</p>
                  <a
                    href="#contact"
                    className="inline-block mt-2 text-sm font-semibold text-primary border-b border-primary pb-0.5 hover:border-transparent transition-all"
                  >
                    {c.faqContactCta}
                  </a>
                </div>
              </div>
            </aside>

            {/* Q&A column */}
            <div className="md:col-span-8 lg:col-span-9 space-y-16">
              {c.faqGroups.map((group, gIdx) => (
                <div
                  key={group.id}
                  id={group.id}
                  className={`space-y-12 scroll-mt-24 ${gIdx > 0 ? 'border-t border-border pt-16' : ''}`}
                >
                  {group.items.map((item) => (
                    <div key={item.q} className="flex flex-col gap-5">
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-display text-2xl md:text-3xl font-medium text-primary leading-tight">
                          {item.q}
                        </h3>
                        <span className="text-[10px] font-bold uppercase tracking-tight text-muted-foreground px-2 py-1 border border-border rounded shrink-0">
                          {item.tag}
                        </span>
                      </div>
                      <p className="text-lg text-foreground/80 leading-relaxed max-w-2xl">
                        {item.a}
                      </p>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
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
              <input type="url" placeholder={c.placeholders.website} aria-label={c.labels.website} className="w-full px-4 py-3 bg-background border border-border rounded-sm focus:outline-none focus:border-primary" />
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
