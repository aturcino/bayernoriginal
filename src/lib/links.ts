// A shop link is usable only when it is an absolute http(s) URL and not flagged broken.
export function isUsableUrl(url: string | null | undefined, status?: string | null) {
  if (!url || status === 'broken') return false;
  try {
    const u = new URL(url);
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}
