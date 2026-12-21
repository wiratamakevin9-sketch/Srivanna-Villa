import type { Locale } from "@/i18n/config";
import { photos } from "./photos";

export type L10n = Record<Locale, string>;

export interface Villa {
  slug: string;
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
  /** Path under /public. */
  image?: string;
  imageAlt: L10n;
  /** True while some details on this villa are still to be confirmed. */
  placeholder: boolean;
}

/** From the owner's catalog: "sudah termasuk" and "bangunan", the same for each villa. */
const facilities: L10n[] = [
  { en: "Private swimming pool and garden", id: "Kolam renang pribadi dan taman" },
  { en: "2 air conditioners (1.5 PK)", id: "2 AC 1,5 PK" },
  { en: "Sofa, coffee table and TV", id: "Sofa, meja kopi, dan TV" },
  { en: "Fridge, water dispenser and kitchen", id: "Kulkas, dispenser, dan dapur" },
  { en: "Bedroom with mattress and nightstand", id: "Kamar tidur dengan kasur dan nakas" },
  { en: "Rain-shower bathroom", id: "Kamar mandi rain shower" },
  { en: "Large parking yard", id: "Parkir halaman luas" },
];

const highlights: L10n[] = [
  { en: "Two storeys with a double-height living room", id: "Dua lantai dengan ruang tamu double-height" },
  { en: "Large glass windows and plenty of natural light", id: "Jendela kaca besar dan banyak cahaya alami" },
  { en: "Teak doors and furniture", id: "Pintu dan furnitur kayu jati" },
  { en: "Closed, private fence", id: "Pagar tertutup dan privat" },
];

const description: L10n = {
  en: "Two-storey, fully furnished villa with a double-height living room and a private pool.",
  id: "Villa dua lantai full furnished dengan ruang tamu double-height dan kolam renang pribadi.",
};

const overview: L10n = {
  en: "A two-storey villa in Perumahan Pesona Dalung, fully furnished and ready to move in. Large glass windows fill the double-height living room with natural light, and a private pool and garden sit behind a closed fence.",
  id: "Villa dua lantai di Perumahan Pesona Dalung, full furnished dan siap huni. Jendela kaca besar menerangi ruang tamu double-height dengan cahaya alami, dengan kolam renang pribadi dan taman di balik pagar tertutup.",
};

const base = { bedrooms: 1, bathrooms: null, maxGuests: null, sizeSqm: null, facilities, highlights, overview, shortDescription: description, placeholder: true };

export const villas: Villa[] = [
  { ...base, slug: "srivanna-1", name: "Srivanna 1", image: photos.pool_terrace.src, imageAlt: photos.pool_terrace.alt },
  { ...base, slug: "srivanna-2", name: "Srivanna 2", image: photos.glass_windows.src, imageAlt: photos.glass_windows.alt },
  { ...base, slug: "srivanna-3", name: "Srivanna 3", image: photos.living_kitchen.src, imageAlt: photos.living_kitchen.alt },
];

/** Data access is isolated here so a CMS can replace it later. */
export const getVillas = () => villas;
export const getVilla = (slug: string) => villas.find((v) => v.slug === slug);
