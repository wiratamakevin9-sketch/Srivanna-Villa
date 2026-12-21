/**
 * Central, editable site settings.
 * Every value marked PLACEHOLDER must be replaced with confirmed information.
 */
export const site = {
  name: "Srivanna Villa",
  /** PLACEHOLDER: replace with the production domain. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com",
  /** PLACEHOLDER: international format, digits only (e.g. 62812XXXXXXX). */
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "620000000000",
  /** PLACEHOLDER */
  email: "hello@example.com",
  /** PLACEHOLDER */
  instagram: { handle: "srivannavilla", url: "https://www.instagram.com/srivannavilla/" },
  address: {
    street: "Perumahan Pesona Dalung No. C.1, Jalan Pandu",
    locality: "Desa Dalung",
    region: "Bali",
    country: "Indonesia",
  },
  /** Embed is address-based (no API key). Check the pin; swap for the exact place embed from Google Maps > Share > Embed a map. */
  mapEmbedUrl:
    "https://www.google.com/maps?q=Perumahan+Pesona+Dalung+C.1,+Jalan+Pandu,+Dalung,+Bali,+Indonesia&output=embed",
  /** Owner-supplied Google Maps link. */
  mapDirectionsUrl: "https://maps.app.goo.gl/MuHVnP9oNNL3CpbE8",
  /** Street address confirmed by the owner. */
  addressConfirmed: true,
  isPlaceholder: true,
} as const;
