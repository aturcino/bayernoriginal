import { useRef, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { FunctionsHttpError } from '@supabase/supabase-js';
import { Loader2, ScanSearch, Square } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import type { Brand } from '@/hooks/useBrands';

type Result = { id: string; name: string; updated: string[]; notes: string[]; error?: string };
const germanNotes: Record<string, string> = {
  'All fields already present': 'Alle Angaben sind bereits vorhanden',
  'Existing link is a directory, not an official maker website; manual review required': 'Der bestehende Link führt zu einem Verzeichnis; bitte die offizielle Website manuell prüfen',
  'No official website could be verified': 'Keine offizielle Website konnte bestätigt werden',
  'Website did not return HTML': 'Die Website liefert keinen lesbaren Seiteninhalt',
  'Website redirected to a third-party directory': 'Die Website leitet zu einem fremden Verzeichnis weiter',
  'No unambiguous official Instagram profile found': 'Kein eindeutiges offizielles Instagram-Profil gefunden',
  'No clean logo found; monogram preserved': 'Kein geeignetes Logo gefunden; Initialen bleiben erhalten',
};

export function MakerEnrichment({ makers }: { makers: Brand[] }) {
  const { language } = useLanguage();
  const de = language === 'de';
  const queryClient = useQueryClient();
  const stop = useRef(false);
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(0);
  const [total, setTotal] = useState(0);
  const [results, setResults] = useState<Result[]>([]);
  const pending = makers.filter(m => !m.website || !m.logo_url || !m.instagram_url);
  const fieldLabel = (field: string) => field === 'logo_url' ? 'Logo' : field === 'instagram_url' ? 'Instagram' : 'Website';
  const noteLabel = (note: string) => !de ? note : germanNotes[note] || (note.startsWith('Logo candidate skipped:') ? `Logo übersprungen: ${note.slice('Logo candidate skipped:'.length)}` : note);

  const enrich = async () => {
    stop.current = false;
    setRunning(true); setResults([]); setCompleted(0); setTotal(pending.length);
    try {
      for (const maker of pending) {
        if (stop.current) break;
        const { data, error } = await supabase.functions.invoke('enrich-makers', { body: { maker_id: maker.id } });
        if (error) {
          const detail = error instanceof FunctionsHttpError ? await error.context.text() : error.message;
          setResults(prev => [...prev, { id: maker.id, name: maker.name, updated: [], notes: [], error: detail }]);
          // Authorization, setup, or billing failures should not repeat across the whole list.
          if (error instanceof FunctionsHttpError && [401, 402, 403, 503].includes(error.context.status)) stop.current = true;
        } else {
          setResults(prev => [...prev, data as Result]);
        }
        setCompleted(prev => prev + 1);
        await queryClient.invalidateQueries({ queryKey: ['brands'] });
      }
    } catch (error) {
      setResults(prev => [...prev, { id: 'error', name: de ? 'Prüfung' : 'Enrichment', updated: [], notes: [], error: error instanceof Error ? error.message : 'Request failed' }]);
    } finally { setRunning(false); }
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <Button variant="outline" size="sm" disabled={running || !pending.length} onClick={enrich}>
          {running ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <ScanSearch className="mr-2 h-4 w-4" />}
          {de ? 'Fehlende Links & Logos ergänzen' : 'Enrich Missing Links & Logos'}
        </Button>
        {running && <Button variant="ghost" size="sm" onClick={() => { stop.current = true; }}><Square className="mr-2 h-3 w-3" />{de ? 'Stoppen' : 'Stop'}</Button>}
        {total > 0 && <span className="text-sm text-muted-foreground" role="status">{completed}/{total} · {results.filter(r => r.updated.length).length} {de ? 'ergänzt' : 'updated'}</span>}
      </div>
      {running && <Progress value={total ? completed / total * 100 : 0} className="max-w-md" />}
      {results.length > 0 && (
        <details className="text-sm" open={!running}>
          <summary className="cursor-pointer text-muted-foreground">{de ? 'Prüfergebnisse' : 'Enrichment results'}</summary>
          <ul className="mt-2 max-h-64 space-y-2 overflow-y-auto" aria-live="polite">
            {results.map(result => <li key={result.id} className="border-b border-border pb-2"><span className="font-medium">{result.name}</span><span className={result.error ? 'text-destructive' : 'text-muted-foreground'}> — {result.error || (result.updated.length ? result.updated.map(fieldLabel).join(', ') : de ? 'Unverändert' : 'Unchanged')}{result.notes.length > 0 ? ` · ${result.notes.map(noteLabel).join('; ')}` : ''}</span></li>)}
          </ul>
        </details>
      )}
    </div>
  );
}