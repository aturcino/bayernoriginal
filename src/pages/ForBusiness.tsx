import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, Check, Compass, MousePointerClick, PenLine, Sparkles } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

const copy = {
  en: {
    seoTitle: 'For Business — Partner with BayernOriginal',
    seoDesc: 'Put your Bavarian business in front of people looking for it. Maker listings, partner plans, editorial stories and B2B sourcing.',
    hero: 'Put your Bavarian business in front of people looking for it.',
    sub: 'BayernOriginal connects exceptional Bavarian makers with consumers, visitors and businesses looking for authentic products and experiences.',
    ctaPartner: 'Become a Partner', ctaCampaign: 'Plan a Campaign',
    whyTitle: 'Why work with BayernOriginal?',
    why: [
      ['Get Discovered', 'Reach people actively looking for authentic Bavarian products, makers and places.'],
      ['Tell Your Story', 'Turn your business, craft and heritage into compelling editorial content.'],
      ['Drive Traffic', 'Send interested visitors directly to your website or online shop.'],
      ['Measure Results', 'Understand how many people discover your business and click through from BayernOriginal.'],
    ],
    founding: {
      eyebrow: 'Founding Maker Programme · 10 spots',
      title: 'Three months of Partner, free — for the makers who help us launch.',
      body: 'In return for your logo, a short quote about your craft and one Instagram post tagging @bayern.original, you get the Partner plan free for three months (€147 value).',
      cta: 'Apply as a founding maker',
      footnote: 'First 10 verified makers. Limited to one slot per category.',
    },
    plansTitle: 'Choose how you want to work with BayernOriginal',
    perMonth: '/ month',
    plans: [
      { name: 'Listed', price: 'Free', desc: 'For selected businesses that meet the BayernOriginal editorial criteria.', features: ['Basic maker profile', 'Inclusion in discovery', 'Website link', 'Category', 'Region', 'Eligibility for editorial features'], cta: 'Apply to BayernOriginal', href: '/apply' },
      { name: 'Partner', price: '€49', desc: 'For makers who want more visibility and measurable referrals.', features: ['Enhanced maker profile', 'Featured products', 'BayernOriginal Partner badge', 'Referral/click reporting', 'Priority consideration for relevant campaigns', 'Inclusion in selected commercial collections'], cta: 'Become a Partner', href: '/for-business/contact?interest=partnership', highlight: true },
      { name: 'Featured', price: '€149', desc: 'For makers who want maximum exposure across BayernOriginal.', features: ['Everything in Partner', 'Enhanced homepage exposure', 'Category placement', 'Editorial feature', 'Newsletter inclusion', 'Seasonal campaign opportunities', 'Enhanced performance reporting'], cta: 'Get Featured', href: '/for-business/contact?interest=featured' },
    ],
    independenceTitle: 'Editorial independence matters to us.',
    independence: 'Every maker must meet BayernOriginal’s selection criteria. Paid partnerships provide additional marketing opportunities, but payment does not guarantee editorial inclusion or positive coverage. Paid content is always clearly labelled.',
    storyTitle: 'Tell your story',
    storyText: 'Our editorial team can help exceptional Bavarian businesses turn their products, people and heritage into compelling stories.',
    storyName: 'BayernOriginal Story', storyPrice: 'from €490',
    storyItems: ['Maker interview', 'Editorial article', 'Product presentation', 'Homepage exposure', 'Social/newsletter opportunities'],
    b2bTitle: 'Looking for authentic Bavarian products for your business?',
    b2bText: 'We help companies discover and source exceptional Bavarian products for corporate gifts, events, hospitality and special occasions.',
    b2bCta: 'Talk to BayernOriginal', b2bGifts: 'Corporate gifts',
    faq: 'Questions about plans and partnerships?', faqLink: 'Read the FAQ',
  },
  de: {
    seoTitle: 'Für Unternehmen — Partner von BayernOriginal werden',
    seoDesc: 'Bringen Sie Ihr bayerisches Unternehmen vor die Menschen, die danach suchen. Macher-Einträge, Partner-Pläne, redaktionelle Geschichten und B2B-Beschaffung.',
    hero: 'Bringen Sie Ihr bayerisches Unternehmen vor die Menschen, die danach suchen.',
    sub: 'BayernOriginal verbindet außergewöhnliche bayerische Macher mit Kunden, Besuchern und Unternehmen, die authentische Produkte und Erlebnisse suchen.',
    ctaPartner: 'Partner werden', ctaCampaign: 'Kampagne planen',
    whyTitle: 'Warum mit BayernOriginal arbeiten?',
    why: [
      ['Entdeckt werden', 'Erreichen Sie Menschen, die gezielt authentische bayerische Produkte, Macher und Orte suchen.'],
      ['Ihre Geschichte erzählen', 'Machen Sie aus Ihrem Unternehmen, Handwerk und Ihrer Herkunft überzeugende redaktionelle Inhalte.'],
      ['Besucher gewinnen', 'Leiten Sie interessierte Besucher direkt auf Ihre Website oder in Ihren Onlineshop.'],
      ['Ergebnisse messen', 'Sehen Sie, wie viele Menschen Ihr Unternehmen entdecken und von BayernOriginal aus weiterklicken.'],
    ],
    founding: {
      eyebrow: 'Gründungs-Macher · 10 Plätze',
      title: 'Drei Monate Partner, kostenlos — für die Macher, die uns starten helfen.',
      body: 'Für Ihr Logo, ein kurzes Zitat über Ihr Handwerk und einen Instagram-Beitrag mit @bayern.original erhalten Sie den Partner-Plan drei Monate kostenlos (Wert 147 €).',
      cta: 'Als Gründungs-Macher bewerben',
      footnote: 'Erste 10 geprüfte Macher. Maximal ein Platz pro Kategorie.',
    },
    plansTitle: 'Wählen Sie, wie Sie mit BayernOriginal arbeiten möchten',
    perMonth: '/ Monat',
    plans: [
      { name: 'Gelistet', price: 'Kostenlos', desc: 'Für ausgewählte Unternehmen, die die redaktionellen Kriterien von BayernOriginal erfüllen.', features: ['Basis-Macherprofil', 'Aufnahme in die Entdeckung', 'Link zur Website', 'Kategorie', 'Region', 'Berücksichtigung für redaktionelle Beiträge'], cta: 'Bei BayernOriginal bewerben', href: '/apply' },
      { name: 'Partner', price: '49 €', desc: 'Für Macher, die mehr Sichtbarkeit und messbare Weiterleitungen möchten.', features: ['Erweitertes Macherprofil', 'Hervorgehobene Produkte', 'BayernOriginal-Partner-Abzeichen', 'Klick- und Weiterleitungsberichte', 'Bevorzugte Berücksichtigung für passende Kampagnen', 'Aufnahme in ausgewählte Kollektionen'], cta: 'Partner werden', href: '/for-business/contact?interest=partnership', highlight: true },
      { name: 'Featured', price: '149 €', desc: 'Für Macher, die maximale Sichtbarkeit auf BayernOriginal möchten.', features: ['Alles aus Partner', 'Mehr Präsenz auf der Startseite', 'Platzierung in der Kategorie', 'Redaktioneller Beitrag', 'Aufnahme in den Newsletter', 'Saisonale Kampagnen', 'Erweiterte Leistungsberichte'], cta: 'Featured werden', href: '/for-business/contact?interest=featured' },
    ],
    independenceTitle: 'Redaktionelle Unabhängigkeit ist uns wichtig.',
    independence: 'Jeder Macher muss die Auswahlkriterien von BayernOriginal erfüllen. Bezahlte Partnerschaften bieten zusätzliche Marketingmöglichkeiten, garantieren aber weder eine redaktionelle Aufnahme noch eine positive Berichterstattung. Bezahlte Inhalte sind immer klar gekennzeichnet.',
    storyTitle: 'Erzählen Sie Ihre Geschichte',
    storyText: 'Unsere Redaktion hilft außergewöhnlichen bayerischen Unternehmen, ihre Produkte, Menschen und Herkunft in überzeugende Geschichten zu verwandeln.',
    storyName: 'BayernOriginal Story', storyPrice: 'ab 490 €',
    storyItems: ['Interview mit dem Macher', 'Redaktioneller Artikel', 'Produktpräsentation', 'Präsenz auf der Startseite', 'Social-Media- und Newsletter-Möglichkeiten'],
    b2bTitle: 'Sie suchen authentische bayerische Produkte für Ihr Unternehmen?',
    b2bText: 'Wir helfen Unternehmen, außergewöhnliche bayerische Produkte für Firmengeschenke, Events, Gastronomie und besondere Anlässe zu finden.',
    b2bCta: 'Mit BayernOriginal sprechen', b2bGifts: 'Firmengeschenke',
    faq: 'Fragen zu Plänen und Partnerschaften?', faqLink: 'Zu den FAQ',
  },
};

const whyIcons = [Compass, PenLine, MousePointerClick, BarChart3];

const ForBusiness = () => {
  const { language } = useLanguage();
  const c = copy[language === 'de' ? 'de' : 'en'];
  const cta = (name: string) => () => trackEvent({ name: 'business_cta_click', params: { cta: name, source_page: '/for-business' } });

  return (
    <Layout>
      <SEO title={c.seoTitle} description={c.seoDesc} url="/for-business" locale={language === 'de' ? 'de_DE' : 'en_US'} />
      <BreadcrumbJsonLd items={[{ name: language === 'de' ? 'Startseite' : 'Home', path: '/' }, { name: language === 'de' ? 'Für Unternehmen' : 'For Business', path: '/for-business' }]} />

      <section className="py-16 md:py-24 bg-background border-b border-border">
        <div className="container-wide max-w-4xl">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.05] tracking-tight mb-6">{c.hero}</h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mb-8">{c.sub}</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button asChild size="lg" className="rounded-sm gap-2"><a href="#plans" onClick={cta('become_partner_hero')}>{c.ctaPartner}<ArrowRight className="h-4 w-4" /></a></Button>
            <Button asChild size="lg" variant="outline" className="rounded-sm"><Link to="/for-business/contact?interest=campaign" onClick={cta('plan_campaign_hero')}>{c.ctaCampaign}</Link></Button>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-secondary">
        <div className="container-wide">
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-10">{c.whyTitle}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {c.why.map(([t, d], i) => {
              const Icon = whyIcons[i];
              return (
                <div key={t} className="bg-background border border-border p-6">
                  <Icon className="h-5 w-5 text-primary mb-4" aria-hidden="true" />
                  <h3 className="font-display text-xl font-semibold mb-2">{t}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{d}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-14 md:py-16 bg-primary text-primary-foreground">
        <div className="container-wide max-w-4xl">
          <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] mb-4"><Sparkles className="h-4 w-4" />{c.founding.eyebrow}</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold leading-tight mb-4">{c.founding.title}</h2>
          <p className="text-primary-foreground/85 mb-6 max-w-2xl">{c.founding.body}</p>
          <Button asChild size="lg" variant="secondary" className="rounded-sm"><Link to="/apply?programme=founding" onClick={cta('founding_maker')}>{c.founding.cta}</Link></Button>
          <p className="text-xs text-primary-foreground/70 mt-4">{c.founding.footnote}</p>
        </div>
      </section>

      <section id="plans" className="py-14 md:py-20 scroll-mt-24">
        <div className="container-wide">
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-10 max-w-2xl">{c.plansTitle}</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {c.plans.map((p) => (
              <div key={p.name} className={cn('flex flex-col border p-6 md:p-8 bg-background', p.highlight ? 'border-primary border-2' : 'border-border')}>
                <h3 className="font-display text-2xl font-semibold">{p.name}</h3>
                <p className="mt-2 mb-3"><span className="font-display text-3xl font-semibold">{p.price}</span>{p.href !== '/apply' && <span className="text-sm text-muted-foreground"> {c.perMonth}</span>}</p>
                <p className="text-sm text-muted-foreground mb-6">{p.desc}</p>
                <ul className="space-y-2.5 mb-8 text-sm">
                  {p.features.map((f) => <li key={f} className="flex gap-2"><Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />{f}</li>)}
                </ul>
                <Button asChild variant={p.highlight ? 'default' : 'outline'} className="mt-auto rounded-sm">
                  <Link to={p.href} onClick={cta(`plan_${p.href === '/apply' ? 'listed' : p.href.split('=')[1]}`)}>{p.cta}</Link>
                </Button>
              </div>
            ))}
          </div>

          <blockquote className="mt-12 max-w-3xl border-l-[3px] border-primary pl-6">
            <p className="font-display text-xl font-semibold mb-2">{c.independenceTitle}</p>
            <p className="text-muted-foreground leading-relaxed">{c.independence}</p>
          </blockquote>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-secondary">
        <div className="container-wide grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">{c.storyTitle}</h2>
            <p className="text-muted-foreground mb-6">{c.storyText}</p>
            <Button asChild size="lg" className="rounded-sm"><Link to="/for-business/contact?interest=campaign" onClick={cta('plan_campaign_story')}>{c.ctaCampaign}</Link></Button>
          </div>
          <div className="bg-background border border-border p-6 md:p-8">
            <h3 className="font-display text-2xl font-semibold">{c.storyName}</h3>
            <p className="text-primary font-medium mt-1 mb-5">{c.storyPrice}</p>
            <ul className="space-y-2.5 text-sm">
              {c.storyItems.map((i) => <li key={i} className="flex gap-2"><Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />{i}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="container-wide max-w-3xl">
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">{c.b2bTitle}</h2>
          <p className="text-muted-foreground mb-6">{c.b2bText}</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button asChild size="lg" className="rounded-sm"><Link to="/for-business/contact?interest=sourcing" onClick={cta('talk_b2b')}>{c.b2bCta}</Link></Button>
            <Button asChild size="lg" variant="outline" className="rounded-sm"><Link to="/firmenpraesente">{c.b2bGifts}</Link></Button>
          </div>
          <p className="text-sm text-muted-foreground mt-10">{c.faq} <Link to="/faq" className="text-primary underline">{c.faqLink}</Link></p>
        </div>
      </section>
    </Layout>
  );
};

export default ForBusiness;
