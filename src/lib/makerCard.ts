export function hasMakerLogo(url: string | null | undefined): boolean {
  return !!url && !url.includes('bo-placeholder');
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
