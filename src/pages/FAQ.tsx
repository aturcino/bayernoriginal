import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { useLanguage } from '@/contexts/LanguageContext';

const FAQ = () => {
  const { language } = useLanguage();

  const c = {
    en: {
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
            { q: 'How is paid content labelled?', tag: 'Transparency', a: 'Every paid story is visibly marked “Partner feature.” Payment secures the agreed placement and production package, not a favorable opinion.' },
          ],
        },
      ],
    },
    de: {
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
            { q: 'Wie werden bezahlte Inhalte gekennzeichnet?', tag: 'Transparenz', a: 'Jede bezahlte Story wird sichtbar als „Partnerbeitrag“ gekennzeichnet. Die Zahlung gilt für das vereinbarte Paket und die Produktion, nicht für eine positive Bewertung.' },
          ],
        },
      ],
    },
  }[language];

  return (
    <Layout>
      <SEO
        title={language === 'de' ? 'FAQ — Häufige Fragen' : 'FAQ — Common Questions'}
        description={language === 'de'
          ? 'Antworten auf häufige Fragen zur Partnerschaft mit BayernOriginal — Mitgliedschaft, Sichtbarkeit und Inhalte.'
          : 'Answers to common questions about partnering with BayernOriginal — membership, visibility, and content.'}
        url="/faq"
        locale={language === 'de' ? 'de_DE' : 'en_US'}
      />

      <section id="faq" className="py-20 md:py-28 bg-background border-t border-border">
        <div className="container-wide max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-20">
            <aside className="md:col-span-4 lg:col-span-3">
              <div className="md:sticky md:top-24 space-y-8">
                <div className="space-y-3">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary/70">
                    {c.faqEyebrow}
                  </span>
                  <h1 className="font-display text-4xl md:text-5xl font-semibold text-primary leading-[1.05] tracking-tight whitespace-pre-line">
                    {c.faqTitle}
                  </h1>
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
                    href="/for-brands#contact"
                    className="inline-block mt-2 text-sm font-semibold text-primary border-b border-primary pb-0.5 hover:border-transparent transition-all"
                  >
                    {c.faqContactCta}
                  </a>
                </div>
              </div>
            </aside>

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
                        <h2 className="font-display text-2xl md:text-3xl font-medium text-primary leading-tight">
                          {item.q}
                        </h2>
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
    </Layout>
  );
};

export default FAQ;
