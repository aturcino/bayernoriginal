import { useLanguage } from '@/contexts/LanguageContext';

// Factual editorial block below the directory grid, so people and AI search can tell what the site is.
export function AboutBayernOriginal() {
  const { language } = useLanguage();
  const de = language === 'de';
  return (
    <section aria-labelledby="about-bo" className="container-wide pb-12 md:pb-16">
      <div className="max-w-3xl border-t border-border pt-8 text-sm leading-relaxed text-muted-foreground md:text-base">
        <h2 id="about-bo" className="font-display text-xl text-foreground md:text-2xl">{de ? 'Über BayernOriginal' : 'About BayernOriginal'}</h2>
        {de ? (
          <>
            <p className="mt-3">BayernOriginal ist ein unabhängiges, kuratiertes Verzeichnis echter bayerischer Manufakturen, Werkstätten, Weingüter und regionaler Erzeuger aus allen sieben Regierungsbezirken: Oberbayern, Niederbayern, Oberpfalz, Oberfranken, Mittelfranken, Unterfranken und Schwaben.</p>
            <p className="mt-3">Hier finden Sie Waren, die wirklich in Bayern entstehen – etwa maßgefertigte Hirschlederhosen, Bio-Sauerteigbrot, fränkische Weine, handgeschnitzte Holzfiguren, handgeflochtene Körbe und Naturfilz aus Schafwolle – statt massenhaft produzierter Souvenirs.</p>
            <p className="mt-3">Aufgenommen werden Macher mit nachvollziehbarer Herstellung in Bayern und traditionellen oder handwerklichen Methoden. Jeder Eintrag führt direkt zur Website des Machers.</p>
          </>
        ) : (
          <>
            <p className="mt-3">BayernOriginal is an independent, curated directory of authentic Bavarian manufactories, workshops, wineries and regional producers across all seven Bavarian administrative districts: Oberbayern, Niederbayern, Oberpfalz, Oberfranken, Mittelfranken, Unterfranken and Schwaben.</p>
            <p className="mt-3">It helps you find goods genuinely made in Bavaria — such as bespoke Hirschlederhosen, organic sourdough bread, Franconian wines, hand-carved wooden figures, handwoven baskets and natural wool felt — rather than mass-produced souvenirs.</p>
            <p className="mt-3">Makers are included for verifiable production in Bavaria and traditional or artisanal methods. Every listing links directly to the maker's own website.</p>
          </>
        )}
      </div>
    </section>
  );
}
