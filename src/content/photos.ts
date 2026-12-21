/**
 * Property photography supplied by the owner (Katalog Srivana Villa 2026).
 * The catalog shows representative photos, not a per-unit set.
 */
export interface Photo {
  src: string;
  alt: { en: string; id: string };
}

export const photos = {
  exterior_night: { src: "/images/villa/exterior-night.jpg", alt: { en: "Three adjoining two-storey villas lit up at night", id: "Tiga villa dua lantai yang berdampingan, menyala di malam hari" } },
  living_stairs: { src: "/images/villa/living-stairs.jpg", alt: { en: "Double-height living room with sofa, TV and staircase", id: "Ruang tamu double-height dengan sofa, TV, dan tangga" } },
  pool_terrace: { src: "/images/villa/pool-terrace.jpg", alt: { en: "Private pool and stone terrace beside large glass windows", id: "Kolam renang pribadi dan teras batu di samping jendela kaca besar" } },
  bedroom: { src: "/images/villa/bedroom.jpg", alt: { en: "Air-conditioned bedroom with bed and teak door", id: "Kamar tidur ber-AC dengan tempat tidur dan pintu kayu jati" } },
  bathroom: { src: "/images/villa/bathroom.jpg", alt: { en: "Bathroom with rain shower and stone wall", id: "Kamar mandi dengan rain shower dan dinding batu" } },
  living_kitchen: { src: "/images/villa/living-kitchen.jpg", alt: { en: "Living room and kitchen area with fridge and dispenser", id: "Ruang tamu dan area dapur dengan kulkas dan dispenser" } },
  pool: { src: "/images/villa/pool.jpg", alt: { en: "Private pool with garden planting and teak gate", id: "Kolam renang pribadi dengan taman dan gerbang kayu jati" } },
  glass_windows: { src: "/images/villa/glass-windows.jpg", alt: { en: "Two-storey glass windows with sheer curtains", id: "Jendela kaca dua lantai dengan tirai tipis" } },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;
