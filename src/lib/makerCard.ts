export function hasMakerLogo(url: string | null | undefined): boolean {
  return !!url && !url.includes('bo-placeholder');
}

/** White or very light logos carry a `#light` suffix on their URL and are shown on a dark box. */
export function isLightMakerLogo(url: string | null | undefined): boolean {
  return !!url && url.endsWith('#light');
}

export function getMakerInitials(name: string): string {
  return name
    .replace(/[()]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter((word) => /[\p{L}\p{N}]/u.test(word))
    .slice(0, 2)
    .map((word) => Array.from(word)[0])
    .join('')
    .toLocaleUpperCase('de');
}
