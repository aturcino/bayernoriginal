import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { hasDecision, setConsent, CONSENT_CHANGE_EVENT } from '@/lib/consent';
import { CookieSettingsDialog } from './CookieSettingsDialog';

const OPEN_SETTINGS_EVENT = 'bo:open-cookie-settings';

export function openCookieSettings() {
  window.dispatchEvent(new CustomEvent(OPEN_SETTINGS_EVENT));
}

export function CookieBanner() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    setVisible(!hasDecision());
    const onChange = () => setVisible(!hasDecision());
    const onOpen = () => setSettingsOpen(true);
    window.addEventListener(CONSENT_CHANGE_EVENT, onChange);
    window.addEventListener(OPEN_SETTINGS_EVENT, onOpen);
    return () => {
      window.removeEventListener(CONSENT_CHANGE_EVENT, onChange);
      window.removeEventListener(OPEN_SETTINGS_EVENT, onOpen);
    };
  }, []);

  const accept = () => {
    setConsent('granted');
    setVisible(false);
  };
  const reject = () => {
    setConsent('denied');
    setVisible(false);
  };

  return (
    <>
      {visible && (
        <div
          role="dialog"
          aria-label={t('consent.title')}
          className="fixed bottom-0 inset-x-0 z-[100] bg-background border-t border-border shadow-lg"
        >
          <div className="container-wide py-5 md:py-6 flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
            <div className="flex-1 min-w-0">
              <h2 className="font-display text-base font-semibold mb-1 text-foreground">
                {t('consent.title')}
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t('consent.body')}{' '}
                <Link to="/privacy" className="underline hover:text-primary">
                  {t('consent.privacyLink')}
                </Link>
                .
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 shrink-0">
              <Button variant="outline" size="sm" onClick={() => setSettingsOpen(true)}>
                {t('consent.settings')}
              </Button>
              <Button variant="outline" size="sm" onClick={reject}>
                {t('consent.reject')}
              </Button>
              <Button size="sm" onClick={accept}>
                {t('consent.accept')}
              </Button>
            </div>
          </div>
        </div>
      )}
      <CookieSettingsDialog
        open={settingsOpen}
        onOpenChange={setSettingsOpen}
        onSaved={() => setVisible(false)}
      />
    </>
  );
}
