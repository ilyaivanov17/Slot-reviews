export const defaultLocale = 'en' as const;

export const languageEditions = [
  { code: 'en', label: 'English', status: 'published' },
  { code: 'de', label: 'Deutsch', status: 'planned' },
  { code: 'es', label: 'Español', status: 'planned' },
  { code: 'fr', label: 'Français', status: 'planned' },
  { code: 'ru', label: 'Русский', status: 'planned' }
] as const;

export type LocaleCode = (typeof languageEditions)[number]['code'];

/**
 * Locale routes are language editions, not country landing pages.
 * Location-specific legal and availability details belong inside each casino review.
 */
export function isPublishedLocale(code: string): code is 'en' {
  return languageEditions.some((edition) => edition.code === code && edition.status === 'published');
}
