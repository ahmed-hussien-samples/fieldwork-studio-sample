export const locales = ['en', 'ar'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export type Bi = { en: string; ar: string };

export function t(value: Bi, locale: Locale): string {
  return value[locale];
}
