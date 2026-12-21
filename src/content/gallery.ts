import type { L10n } from "./villas";
import { stock, type StockKey } from "./stock";

export type GalleryCategory = "exterior" | "interior" | "bedroom" | "bathroom" | "pool";

export interface GalleryItem {
  id: string;
  category: GalleryCategory;
  /** Real photo path under /public. Omit to render a labelled placeholder. */
  src?: string;
  alt: L10n;
  tone: "forest" | "beige" | "gold" | "stone";
  aspect: "portrait" | "landscape" | "square";
}

const mk = (
  id: string, category: GalleryCategory, key: StockKey,
  tone: GalleryItem["tone"], aspect: GalleryItem["aspect"],
): GalleryItem => ({ id, category, src: stock[key].src, alt: stock[key].alt, tone, aspect });

/** TEMPORARY: stock photos. Swap `mk(...)` entries for the villa's own photos. */
export const gallery: GalleryItem[] = [
  mk("g1", "exterior", "villa_entrance", "forest", "landscape"),
  mk("g2", "pool", "pool_a", "stone", "portrait"),
  mk("g3", "bedroom", "bedroom_a", "beige", "portrait"),
  mk("g4", "interior", "pavilion_b", "gold", "landscape"),
  mk("g5", "bathroom", "bath_a", "stone", "square"),
  mk("g6", "exterior", "pavilion_a", "forest", "portrait"),
  mk("g7", "pool", "pool_b", "beige", "landscape"),
  mk("g8", "bedroom", "bedroom_c", "gold", "square"),
  mk("g9", "interior", "bedroom_b", "stone", "portrait"),
  mk("g10", "bathroom", "bath_garden", "forest", "landscape"),
  mk("g11", "exterior", "pool_garden", "gold", "landscape"),
];
