import type { Metadata } from "next";
import { site } from "@/content/site";
import { locales, ogLocale, type Locale } from "@/i18n/config";
import { localePath } from "./paths";

/** Page metadata with canonical, hreflang alternates and Open Graph. */
export function buildMetadata(opts: {
  locale: Locale;
  segments?: string[];
  title: string;
  description: string;
  image?: string;
}): Metadata {
  const segs = opts.segments ?? [];
  const abs = (l: Locale) => new URL(localePath(l, ...segs), site.url).toString();
  const image = opts.image ?? localePath(opts.locale, "og").replace(/\/$/, "") + "/";
  const languages: Record<string, string> = Object.fromEntries(locales.map((l) => [l, abs(l)]));
  languages["x-default"] = abs("en");
  return {
    metadataBase: new URL(site.url),
    title: opts.title,
    description: opts.description,
    alternates: { canonical: abs(opts.locale), languages },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: opts.title,
      description: opts.description,
      url: abs(opts.locale),
      locale: ogLocale[opts.locale],
      alternateLocale: locales.filter((l) => l !== opts.locale).map((l) => ogLocale[l]),
      images: [{ url: image, width: 1200, height: 630, alt: opts.title }],
    },
    twitter: { card: "summary_large_image", title: opts.title, description: opts.description, images: [image] },
  };
}
