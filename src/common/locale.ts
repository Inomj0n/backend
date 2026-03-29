export const locales = ['ru', 'en', 'uz'] as const;

export type Locale = (typeof locales)[number];

export function getLocale(value?: string): Locale {
  if (value === 'en' || value === 'uz') {
    return value;
  }

  return 'ru';
}
