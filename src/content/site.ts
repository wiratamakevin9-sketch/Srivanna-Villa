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
    /** PLACEHOLDER: replace with the actual street address. */
    street: "Address to be confirmed",
    locality: "Dalung",
    region: "Bali",
    country: "Indonesia",
  },
  /** PLACEHOLDER: replace with the Google Maps embed URL of the villa. */
  mapEmbedUrl: "https://www.google.com/maps?q=Dalung,+Bali,+Indonesia&output=embed",
  mapDirectionsUrl: "https://www.google.com/maps/search/?api=1&query=Dalung%2C+Bali%2C+Indonesia",
  isPlaceholder: true,
} as const;
