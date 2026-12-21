import type { Locale } from "@/i18n/config";
import { stock } from "./stock";

export type L10n = Record<Locale, string>;

export interface Villa {
  slug: string;
  /** PLACEHOLDER names until the real ones are supplied. */
  name: string;
  shortDescription: L10n;
  /** null = not yet confirmed. Never invent these values. */
  bedrooms: number | null;
  bathrooms: number | null;
  maxGuests: number | null;
  sizeSqm: number | null;
  /** Longer overview; omit until confirmed. */
  overview?: L10n;
  highlights: L10n[];
  facilities: L10n[];
  /** Path under /public when real photography is supplied. */
  image?: string;
  imageAlt: L10n;
  placeholder: boolean;
}

export const villas: Villa[] = [
  {
    slug: "villa-one",
    name: "Villa One",
    shortDescription: {
      en: "Description to be confirmed. A private villa in Dalung, Bali.",
      id: "Deskripsi akan dikonfirmasi. Villa privat di Dalung, Bali.",
    },
    bedrooms: null,
    bathrooms: null,
    maxGuests: null,
    sizeSqm: null,
    highlights: [],
    facilities: [],
    image: stock.pool_a.src,
    imageAlt: stock.pool_a.alt,
    placeholder: true,
  },
  {
    slug: "villa-two",
    name: "Villa Two",
    shortDescription: {
      en: "Description to be confirmed. A private villa in Dalung, Bali.",
      id: "Deskripsi akan dikonfirmasi. Villa privat di Dalung, Bali.",
    },
    bedrooms: null,
    bathrooms: null,
    maxGuests: null,
    sizeSqm: null,
    highlights: [],
    facilities: [],
    image: stock.bedroom_a.src,
    imageAlt: stock.bedroom_a.alt,
    placeholder: true,
  },
  {
    slug: "villa-three",
    name: "Villa Three",
    shortDescription: {
      en: "Description to be confirmed. A private villa in Dalung, Bali.",
      id: "Deskripsi akan dikonfirmasi. Villa privat di Dalung, Bali.",
    },
    bedrooms: null,
    bathrooms: null,
    maxGuests: null,
    sizeSqm: null,
    highlights: [],
    facilities: [],
    image: stock.pavilion_b.src,
    imageAlt: stock.pavilion_b.alt,
    placeholder: true,
  },
];

/** Data access is isolated here so a CMS can replace it later. */
export const getVillas = () => villas;
export const getVilla = (slug: string) => villas.find((v) => v.slug === slug);
