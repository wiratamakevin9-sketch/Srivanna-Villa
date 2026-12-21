import { site } from "@/content/site";
import type { Locale } from "@/i18n/config";

export interface BookingDetails {
  villaName?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number | string;
}

const TBC: Record<Locale, string> = { en: "To be confirmed", id: "Akan dikonfirmasi" };

const templates: Record<Locale, (d: Required<Record<keyof BookingDetails, string>>) => string> = {
  en: (d) =>
    [
      "Hello Srivanna Villa!",
      "I am interested in making a reservation.",
      `Villa: ${d.villaName}`,
      `Check-in: ${d.checkIn}`,
      `Check-out: ${d.checkOut}`,
      `Guests: ${d.guests}`,
      "Could you please share the availability and rates?",
      "Thank you!",
    ].join("\n"),
  id: (d) =>
    [
      "Halo Srivanna Villa!",
      "Saya tertarik untuk melakukan reservasi.",
      `Villa: ${d.villaName}`,
      `Check-in: ${d.checkIn}`,
      `Check-out: ${d.checkOut}`,
      `Jumlah tamu: ${d.guests}`,
      "Mohon informasi ketersediaan dan tarifnya.",
      "Terima kasih!",
    ].join("\n"),
};

export function buildBookingMessage(locale: Locale, details: BookingDetails = {}): string {
  const fill = (v: string | number | undefined) =>
    v === undefined || String(v).trim() === "" ? TBC[locale] : String(v).trim();
  return templates[locale]({
    villaName: fill(details.villaName),
    checkIn: fill(details.checkIn),
    checkOut: fill(details.checkOut),
    guests: fill(details.guests),
  });
}

/** Builds a wa.me link with a properly URL-encoded pre-filled message. */
export function buildWhatsAppUrl(locale: Locale, details: BookingDetails = {}): string {
  const number = site.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(buildBookingMessage(locale, details))}`;
}
