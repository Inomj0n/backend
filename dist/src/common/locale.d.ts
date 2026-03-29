export declare const locales: readonly ["ru", "en", "uz"];
export type Locale = (typeof locales)[number];
export declare function getLocale(value?: string): Locale;
