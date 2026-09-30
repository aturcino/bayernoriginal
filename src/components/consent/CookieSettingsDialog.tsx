import { forwardRef, useEffect, useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useLanguage } from '@/contexts/LanguageContext';
import { getConsent, setConsent } from '@/lib/consent';

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSaved?: () => void;
}

export const CookieSettingsDialog = forwardRef<HTMLDivElement, Props>(function CookieSettingsDialog(
  { open, onOpenChange, onSaved },
  ref,
) {
  const { t } = useLanguage();
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    if (open) {
      setAnalytics(getConsent()?.analytics === 'granted');
    }
  }, [open]);

  const save = () => {
    setConsent(analytics ? 'granted' : 'denied');
    onOpenChange(false);
    onSaved?.();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent ref={ref} className="max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display">{t('consent.settingsTitle')}</DialogTitle>
          <DialogDescription>{t('consent.settingsBody')}</DialogDescription>
        </DialogHeader>

        <div className="space-y-5 py-2">
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-border">
            <div>
              <p className="font-medium text-sm text-foreground">{t('consent.necessary')}</p>
              <p className="text-xs text-muted-foreground mt-1">{t('consent.necessaryDesc')}</p>
            </div>
            <Switch checked disabled aria-label={t('consent.necessary')} />
          </div>

          <div className="flex items-start justify-between gap-4">
            <div>
              <Label htmlFor="analytics-toggle" className="font-medium text-sm text-foreground">
                {t('consent.analytics')}
              </Label>
              <p className="text-xs text-muted-foreground mt-1">{t('consent.analyticsDesc')}</p>
            </div>
            <Switch
              id="analytics-toggle"
              checked={analytics}
              onCheckedChange={setAnalytics}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            {t('consent.cancel')}
          </Button>
          <Button onClick={save}>{t('consent.save')}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
});

CookieSettingsDialog.displayName = 'CookieSettingsDialog';
