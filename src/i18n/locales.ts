export const locales = { en: 'English', ko: '한국어' };
export type Locale = keyof typeof locales;
export const defaultLocale: Locale = 'en';
export const supportedLocales = Object.keys(locales) as Locale[];

export function localizedPath(locale: Locale, path = '/') {
  return locale === defaultLocale ? path : `/${locale}${path}`;
}
