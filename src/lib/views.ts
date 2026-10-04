import { supabase } from '@/integrations/supabase/client';

// First-party, anonymous content view counter (no personal data) for the admin commercial report.
const seen = new Set<string>();
export function recordView(contentType: 'product' | 'maker' | 'collection', contentId: string) {
  const key = `${contentType}:${contentId}`;
  if (seen.has(key) || typeof window === 'undefined') return;
  seen.add(key);
  void supabase.from('content_views').insert({ content_type: contentType, content_id: contentId, source_page: window.location.pathname.slice(0, 290) });
}
