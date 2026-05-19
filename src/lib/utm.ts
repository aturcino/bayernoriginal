// Append BayernOriginal UTM parameters to outbound maker links.
export function withMakerUtm(url: string | null | undefined, campaign = 'maker-page'): string | undefined {
  if (!url) return undefined;
  try {
    const u = new URL(url);
    u.searchParams.set('utm_source', 'bayernoriginal');
    u.searchParams.set('utm_medium', 'referral');
    u.searchParams.set('utm_campaign', campaign);
    return u.toString();
  } catch {
    return url;
  }
}
