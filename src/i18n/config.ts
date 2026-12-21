export const locales = ["en", "id"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const isLocale = (v: string): v is Locale =>
  (locales as readonly string[]).includes(v);

export const localeNames: Record<Locale, string> = { en: "EN", id: "ID" };
export const htmlLang: Record<Locale, string> = { en: "en", id: "id" };
export const ogLocale: Record<Locale, string> = { en: "en_US", id: "id_ID" };

/** Route slugs shared across languages (same URL structure per the brief). */
export const routes = [
  "", "about", "villas", "experiences", "gallery", "location", "faq", "contact",
] as const;
export type RouteKey = (typeof routes)[number];
