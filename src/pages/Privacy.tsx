import { Layout } from '@/components/layout/Layout';
import { SEO } from '@/components/SEO';
import { useLanguage } from '@/contexts/LanguageContext';

const Privacy = () => {
  const { language } = useLanguage();
  const isDE = language === 'de';

  return (
    <Layout>
      <SEO
        title={isDE ? 'Datenschutzerklärung' : 'Privacy Policy'}
        description={isDE ? 'Datenschutzerklärung von BayernOriginal.' : 'Privacy Policy for BayernOriginal.'}
        url="/privacy"
        locale={isDE ? 'de_DE' : 'en_US'}
      />
      <div className="container-wide py-16 md:py-24">
        <div className="max-w-3xl mx-auto">

          <h1 className="font-display text-2xl md:text-3xl font-semibold mb-2">
            Datenschutzerklärung
          </h1>

          <p className="text-sm text-muted-foreground mb-8">
            <strong>Stand: März 2026</strong>
          </p>

          <div className="space-y-8 text-sm text-muted-foreground leading-relaxed">

            {/* Intro */}
            <section>
              <p>
                Gemäß Art. 13 und 14 DSGVO informieren wir Sie über die Verarbeitung personenbezogener Daten auf unserer Website <strong>bayernoriginal.de</strong> (im Folgenden „Website"). Als Verantwortlicher i.S.d. DSGVO ist:
              </p>
              <address className="not-italic mt-4 space-y-1">
                <p className="font-medium text-foreground">BayernOriginal</p>
                <p>Adnan Turcinovic</p>
                <p>Hansjakobstrasse 123B, 81825 München</p>
                <p>E-Mail: contact@bayernoriginal.de</p>
                <p>USt-IdNr.:</p>
              </address>
              <p className="mt-4">
                Kontaktdaten des Datenschutzbeauftragten: Der Verantwortliche ist der Datenschutzbeauftragte. (s. oben)
              </p>
            </section>

            {/* 1 */}
            <section>
              <h2 className="font-display text-base font-semibold text-foreground mb-2">1. Allgemeines</h2>
              <p>
                Wir verarbeiten personenbezogene Daten nur rechtmäßig, transparent und beschränkt auf das Notwendige. Rechtsgrundlage ist Art. 6 DSGVO (Einwilligung, Vertragserfüllung, berechtigtes Interesse) oder gesetzliche Pflichten.
              </p>
            </section>

            {/* 2 */}
            <section>
              <h2 className="font-display text-base font-semibold text-foreground mb-2">2. Server-Logfiles</h2>
              <p>
                Beim Aufruf speichern wir automatisch Daten wie IP-Adresse, Datum/Uhrzeit, Browser, Referrer und aufgerufene Seiten (Logfiles) für 7 Tage <strong>auf Servern von Lovable Cloud (lovable.dev), unserem Hosting-Provider</strong>. Zweck: Systemsicherheit, Funktionalität (berechtigtes Interesse, Art. 6 Abs. 1 lit. f DSGVO). Löschung danach automatisch. <strong>Lovable Cloud verarbeitet diese Daten ausschließlich im Auftrag des Verantwortlichen (Art. 28 DSGVO) und hat keinen Zugriff auf personenbezogene Inhalte.</strong>
              </p>
            </section>

            {/* 3 */}
            <section>
              <h2 className="font-display text-base font-semibold text-foreground mb-2">3. Cookies</h2>
              <p className="mb-4">
                Wir setzen essentielle Cookies (z.B. Session-Cookies) für Funktionalität (Art. 6 Abs. 1 lit. b DSGVO). Nicht-essentielle Cookies (z.B. Analyse-) nur mit Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, § 25 TTDSG). Cookie-Banner ermöglicht Verwaltung. Details:
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-xs border border-border">
                  <thead>
                    <tr className="bg-muted">
                      <th className="text-left p-2 border-b border-border font-semibold text-foreground">Cookie-Typ</th>
                      <th className="text-left p-2 border-b border-border font-semibold text-foreground">Anbieter</th>
                      <th className="text-left p-2 border-b border-border font-semibold text-foreground">Zweck</th>
                      <th className="text-left p-2 border-b border-border font-semibold text-foreground">Speicherdauer</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="p-2 border-b border-border">Essentiell</td>
                      <td className="p-2 border-b border-border">BayernOriginal</td>
                      <td className="p-2 border-b border-border">Website-Funktion</td>
                      <td className="p-2 border-b border-border">Session</td>
                    </tr>
                    <tr>
                      <td className="p-2 border-b border-border">Analyse</td>
                      <td className="p-2 border-b border-border">Google Analytics</td>
                      <td className="p-2 border-b border-border">Nutzungsanalyse</td>
                      <td className="p-2 border-b border-border">14 Monate</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-4">
                Widerspruch: Löschen Sie Cookies im Browser oder nutzen Cookie-Banner.
              </p>
            </section>

            {/* 4 */}
            <section>
              <h2 className="font-display text-base font-semibold text-foreground mb-2">4. Analyse-Tools</h2>
              <ul className="list-disc list-inside space-y-2">
                <li>
                  <strong>Google Analytics (GA4)</strong>: IP-anonymisiert, US-Transfer mit Standardvertragsklauseln. Zweck: Nutzungsstatistiken (berechtigtes Interesse, Art. 6 Abs. 1 lit. f DSGVO). Opt-Out:{' '}
                  <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    tools.google.com/dlpage/gaoptout
                  </a>.
                </li>
                <li>Weitere Tools (z.B. Hotjar): Nur bei Einwilligung.</li>
              </ul>
            </section>

            {/* 5 */}
            <section>
              <h2 className="font-display text-base font-semibold text-foreground mb-2">5. Kontaktformular & E-Mail</h2>
              <p>
                Bei Nutzung (z.B. „Contact"-Seite) speichern wir Name, E-Mail, Nachricht für Bearbeitung (Art. 6 Abs. 1 lit. b/f DSGVO). Keine Weitergabe. Löschung nach Abschluss.
              </p>
            </section>

            {/* 6 */}
            <section>
              <h2 className="font-display text-base font-semibold text-foreground mb-2">6. Newsletter</h2>
              <p>
                Über „Abonnieren" erfassen wir E-Mail für Marketing (Art. 6 Abs. 1 lit. a DSGVO). Double-Opt-In, Abmeldung jederzeit per Link. Kein Verkauf von Daten.
              </p>
            </section>

            {/* 7 */}
            <section>
              <h2 className="font-display text-base font-semibold text-foreground mb-2">7. Affiliate-Links & Externe Inhalte</h2>
              <p>
                Produkt-/Marken-Links (z.B. Awin, Idealo) leiten zu Partnern weiter. Wir erfassen keine Daten dabei, Partner haben eigene Datenschutzregeln. Embeds (z.B. Karten): Laden nur bei Einwilligung.
              </p>
            </section>

            {/* 8 */}
            <section>
              <h2 className="font-display text-base font-semibold text-foreground mb-2">8. Ihre Rechte (Art. 15–22 DSGVO)</h2>
              <ul className="list-disc list-inside space-y-1 mb-3">
                <li>Auskunft, Berichtigung, Löschung („Recht auf Vergessenwerden"), Einschränkung, Übertragbarkeit, Widerspruch.</li>
                <li>Widerruf Einwilligung jederzeit (zukünftig).</li>
              </ul>
              <p>
                Kontaktieren Sie uns per E-Mail. Beschwerde bei der Aufsichtsbehörde: Bayerisches Landesamt für Datenschutzaufsicht, Promenade 18, 91522 Ansbach.
              </p>
            </section>

            {/* 9 */}
            <section>
              <h2 className="font-display text-base font-semibold text-foreground mb-2">9. Datensicherheit</h2>
              <p>
                <strong>Die Website wird auf Lovable Cloud (lovable.dev) gehostet, einem Dienst mit SSL/TLS-Verschlüsselung (HTTPS), Zugriffsbeschränkungen und regelmäßigen Sicherheitsupdates.</strong> Keine automatisierte Entscheidung (Art. 22).
              </p>
            </section>

            {/* 10 */}
            <section>
              <h2 className="font-display text-base font-semibold text-foreground mb-2">10. Drittländer-Transfer</h2>
              <p>
                Bei US-Tools (z.B. Google): EU-US Data Privacy Framework oder Standardvertragsklauseln. <strong>Lovable Cloud-Server befinden sich in der EU; keine Transfers.</strong>
              </p>
            </section>

            {/* 11 */}
            <section>
              <h2 className="font-display text-base font-semibold text-foreground mb-2">11. Änderungen</h2>
              <p>
                Wir passen diese Erklärung bei Bedarf an und informieren auf der Website.
              </p>
            </section>

          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Privacy;
