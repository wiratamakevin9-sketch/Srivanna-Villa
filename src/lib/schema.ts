import { site } from "@/content/site";
import type { Villa } from "@/content/villas";
import type { Locale } from "@/i18n/config";
import { localePath } from "./paths";

const abs = (p: string) => new URL(p, site.url).toString();

/**
 * Placeholder values (address, phone, e-mail, Instagram) are deliberately left out of
 * structured data until real details replace them in content/site.ts.
 */
export function lodgingBusinessSchema(locale: Locale, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "@id": abs("/#business"),
    name: site.name,
    description,
    url: abs(localePath(locale)),
    inLanguage: locale,
    areaServed: "Dalung, Bali, Indonesia",
    address: {
      "@type": "PostalAddress",
      ...(site.addressConfirmed ? { streetAddress: site.address.street } : {}),
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      addressCountry: "ID",
    },
    ...(site.whatsappConfirmed ? { telephone: `+${site.whatsappNumber}` } : {}),
    ...(site.email ? { email: site.email } : {}),
    ...(site.instagram ? { sameAs: [site.instagram.url] } : {}),
  };
}

export function villaSchema(locale: Locale, villa: Villa, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Accommodation",
    name: villa.name,
    description,
    url: abs(localePath(locale, "villas", villa.slug)),
    containedInPlace: { "@id": abs("/#business") },
    ...(villa.bedrooms !== null ? { numberOfBedrooms: villa.bedrooms } : {}),
    ...(villa.bathrooms !== null ? { numberOfBathroomsTotal: villa.bathrooms } : {}),
    ...(villa.maxGuests !== null
      ? { occupancy: { "@type": "QuantitativeValue", maxValue: villa.maxGuests } }
      : {}),
  };
}
