export const defaultLocale = 'en' as const;

export const languageEditions = [
  { code: 'en', label: 'English', nativeLabel: 'English', status: 'published' },
  { code: 'de', label: 'German', nativeLabel: 'Deutsch', status: 'published' },
  { code: 'es', label: 'Spanish', nativeLabel: 'Español', status: 'planned' },
  { code: 'fr', label: 'French', nativeLabel: 'Français', status: 'planned' }
] as const;

export type LocaleCode = (typeof languageEditions)[number]['code'];
export type PublishedLocaleCode = Extract<LocaleCode, 'en' | 'de'>;

export const translatedRoutes = [
  '/',
  '/slots/',
  '/providers/',
  '/mechanics/',
  '/slot-methodology/',
  '/providers/pragmatic-play/',
  '/providers/netent/',
  '/providers/play-n-go/',
  '/providers/relax-gaming/',
  '/providers/elk-studios/',
  '/providers/push-gaming/',
  '/providers/thunderkick/',
  '/mechanics/tumble/',
  '/mechanics/multipliers/',
  '/mechanics/free-spins/',
  '/mechanics/pay-anywhere/',
  '/mechanics/wilds/',
  '/mechanics/respins/',
  '/mechanics/paylines/',
  '/mechanics/avalanche/',
  '/mechanics/cascades/',
  '/mechanics/expanding-symbols/',
  '/mechanics/cluster-pays/',
  '/mechanics/scatter-pays/',
  '/mechanics/feature-collectors/',
  '/mechanics/grid-expansion/',
  '/mechanics/symbol-upgrades/',
  '/mechanics/collectors/',
  '/mechanics/rainbow-feature/',
  '/mechanics/mystery-scatter/',
  '/mechanics/symbol-transform/',
  '/mechanics/re-triggers/',
  '/mechanics/sticky-wilds/',
  '/mechanics/sticky-reels/',
  '/mechanics/nudge-reveal/',
  '/slots/gates-of-olympus/',
  '/slots/sweet-bonanza/',
  '/slots/starburst/',
  '/slots/gonzos-quest/',
  '/slots/book-of-dead/',
  '/slots/reactoonz/',
  '/slots/money-train-4/',
  '/slots/pirots-3/',
  '/slots/jammin-jars/',
  '/slots/pink-elephants/',
  '/slots/the-dog-house/',
  '/slots/big-bass-bonanza/',
  '/slots/big-bass-bonanza-1000/',
  '/slots/dead-or-alive/',
  '/slots/rise-of-olympus/',
  '/slots/temple-tumble/',
  '/slots/money-train-3/',
  '/slots/nitropolis-4/',
  '/slots/oxygen-3/',
  '/slots/razor-shark/',
  '/slots/sword-of-khans-reborn/',
  '/slots/midas-golden-touch-2/',
  '/casinos/',
  '/companies/',
  '/regulators/',
  '/regulatory-watch/',
  '/compare/',
  '/markets/',
  '/markets/germany/',
  '/markets/germany/virtual-slots/',
  '/markets/great-britain/',
  '/methodology/',
  '/editorial-standards/',
  '/editorial-updates/',
  '/faq/',
  '/guides/',
  '/glossary/',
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
  '/privacy/',
  '/imprint/'
] as const;

const availableRoutes = new Set<string>(translatedRoutes);

export function stripLocalePrefix(pathname: string): string {
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const withoutLocale = cleanPath.replace(/^\/(?:en|de|es|fr)(?=\/|$)/, '');
  if (!withoutLocale || withoutLocale === '') return '/';
  return withoutLocale.endsWith('/') ? withoutLocale : `${withoutLocale}/`;
}

export function getLocaleFromPath(pathname: string): PublishedLocaleCode {
  const match = pathname.match(/^\/(de)(?:\/|$)/);
  return (match?.[1] as PublishedLocaleCode | undefined) ?? 'en';
}

export function isPublishedLocale(code: string): code is PublishedLocaleCode {
  return code === 'en' || code === 'de';
}

export function hasLocaleRoute(pathname: string, _locale?: PublishedLocaleCode): boolean {
  return availableRoutes.has(stripLocalePrefix(pathname));
}

export function hasGermanRoute(pathname: string): boolean {
  return hasLocaleRoute(pathname, 'de');
}

export function localePath(pathname: string, locale: PublishedLocaleCode): string {
  const cleanPath = stripLocalePrefix(pathname);
  if (locale === 'en') return cleanPath;
  return cleanPath === '/' ? `/${locale}/` : `/${locale}${cleanPath}`;
}
