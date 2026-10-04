// Builds internal tracked outbound paths. The /go page resolves the destination
// from stored maker/product data only, so these paths can never redirect elsewhere.
export function goPath(makerSlug: string, productSlug?: string | null, source?: string, campaign?: string) {
  const params = new URLSearchParams();
  params.set('src', source || (typeof window !== 'undefined' ? window.location.pathname : '/'));
  if (campaign) params.set('c', campaign);
  return `/go/${encodeURIComponent(makerSlug)}${productSlug ? `/${encodeURIComponent(productSlug)}` : ''}?${params.toString()}`;
}
