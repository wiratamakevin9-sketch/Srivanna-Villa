import { defaultLocale, isLocale, locales, type Locale } from "@/i18n/config";

/** Build a localized path with trailing slash, e.g. localePath("id","villas") -> /id/villas/ */
export function localePath(locale: Locale, ...segments: string[]): string {
  const clean = segments.filter(Boolean).join("/");
  return `/${locale}/${clean ? clean + "/" : ""}`;
}

/** Swap the language of a pathname, preserving the rest of the path. */
export function switchLocalePath(pathname: string, target: Locale): string {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length && isLocale(parts[0])) parts.shift();
  return localePath(target, ...parts);
}

export { defaultLocale, locales };
