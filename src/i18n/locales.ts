export const defaultLocale = 'en' as const;

export const languageEditions = [
  { code: 'en', label: 'English', nativeLabel: 'English', status: 'published' },
  { code: 'de', label: 'German', nativeLabel: 'Deutsch', status: 'published' },
  { code: 'es', label: 'Spanish', nativeLabel: 'Español', status: 'planned' },
  { code: 'fr', label: 'French', nativeLabel: 'Français', status: 'planned' }
] as const;

export type LocaleCode = (typeof languageEditions)[number]['code'];
export type PublishedLocaleCode = 'en' | 'de';

const germanRoutes = new Set([
  '/',
  '/casinos/',
  '/compare/',
  '/methodology/',
  '/editorial-standards/',
  '/editorial-updates/',
  '/guides/',
  '/guides/how-to-read-a-casino-review/',
  '/guides/check-casino-licence/',
  '/guides/withdrawal-terms/',
  '/guides/bonus-terms/',
  '/guides/rtp-house-edge-volatility/',
  '/guides/player-protection-tools/',
  '/casinos/888casino/',
  '/casinos/stake/',
  '/casinos/betway/',
  '/casinos/leovegas/',
  '/casinos/unibet/',
  '/casinos/grosvenor/',
  '/roulette/',
  '/privacy/'
]);

export function stripLocalePrefix(pathname: string): string {
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const withoutLocale = cleanPath.replace(/^\/(?:en|de|es|fr)(?=\/|$)/, '');
  if (!withoutLocale || withoutLocale === '') return '/';
  return withoutLocale.endsWith('/') ? withoutLocale : `${withoutLocale}/`;
}

export function getLocaleFromPath(pathname: string): PublishedLocaleCode {
  return /^\/de(?:\/|$)/.test(pathname) ? 'de' : 'en';
}

export function isPublishedLocale(code: string): code is PublishedLocaleCode {
  return code === 'en' || code === 'de';
}

export function hasGermanRoute(pathname: string): boolean {
  return germanRoutes.has(stripLocalePrefix(pathname));
}

export function localePath(pathname: string, locale: PublishedLocaleCode): string {
  const cleanPath = stripLocalePrefix(pathname);
  if (locale === 'en') return cleanPath;
  return cleanPath === '/' ? '/de/' : `/de${cleanPath}`;
}
