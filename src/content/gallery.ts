import type { L10n } from "./villas";
import { photos, type PhotoKey } from "./photos";

export type GalleryCategory = "exterior" | "interior" | "bedroom" | "bathroom" | "pool";

export interface GalleryItem {
  id: string;
  category: GalleryCategory;
  /** Photo path under /public. Omit to render a labelled placeholder. */
  src?: string;
  alt: L10n;
  tone: "forest" | "beige" | "gold" | "stone";
  aspect: "portrait" | "landscape" | "square";
}

const mk = (
  id: string, category: GalleryCategory, key: PhotoKey,
  tone: GalleryItem["tone"], aspect: GalleryItem["aspect"],
): GalleryItem => ({ id, category, src: photos[key].src, alt: photos[key].alt, tone, aspect });

export const gallery: GalleryItem[] = [
  mk("g1", "exterior", "exterior_night", "forest", "landscape"),
  mk("g2", "pool", "pool_terrace", "stone", "portrait"),
  mk("g3", "interior", "living_stairs", "beige", "landscape"),
  mk("g4", "bedroom", "bedroom", "gold", "landscape"),
  mk("g5", "bathroom", "bathroom", "stone", "portrait"),
  mk("g6", "exterior", "glass_windows", "forest", "portrait"),
  mk("g7", "pool", "pool", "beige", "landscape"),
  mk("g8", "interior", "living_kitchen", "gold", "landscape"),
];
