/**
 * Central, editable site settings.
 * Every value marked PLACEHOLDER must be replaced with confirmed information.
 */
export const site = {
  name: "Srivana Villa",
  /** PLACEHOLDER: replace with the production domain. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com",
  /** Owner-supplied number, international format, digits only (0812... -> 62812...). */
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "6281237554063",
  whatsappConfirmed: true,
  /** Phone number as shown on the site (same line as WhatsApp). */
  phoneDisplay: "0812-3755-4063",
  /** Not available yet. Set a string to show it in the footer and on the contact page. */
  email: null as string | null,
  /** Not available yet. Set { handle, url } to show it. */
  instagram: null as { handle: string; url: string } | null,
  address: {
    street: "Perumahan Pesona Dalung No. C.1, Jalan Pandu",
    locality: "Desa Dalung, Kuta Utara, Badung",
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
