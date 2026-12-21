import { site } from "@/content/site";
import type { Locale } from "@/i18n/config";

export interface BookingDetails {
  villaName?: string;
  /** Planned move-in date, already formatted for display. */
  startDate?: string;
  occupants?: number | string;
}

const TBC: Record<Locale, string> = { en: "To be confirmed", id: "Akan dikonfirmasi" };

const templates: Record<Locale, (d: Required<Record<keyof BookingDetails, string>>) => string> = {
  en: (d) =>
    [
      "Hello Srivanna Villa!",
      "I am interested in renting a villa on an annual lease.",
      `Villa: ${d.villaName}`,
      `Planned move-in: ${d.startDate}`,
      `Number of occupants: ${d.occupants}`,
      "Could you please share the availability and lease details?",
      "Thank you!",
    ].join("\n"),
  id: (d) =>
    [
      "Halo Srivanna Villa!",
      "Saya tertarik untuk menyewa villa secara tahunan.",
      `Villa: ${d.villaName}`,
      `Rencana mulai sewa: ${d.startDate}`,
      `Jumlah penghuni: ${d.occupants}`,
      "Mohon informasi ketersediaan dan ketentuan sewanya.",
      "Terima kasih!",
    ].join("\n"),
};

export function buildBookingMessage(locale: Locale, details: BookingDetails = {}): string {
  const fill = (v: string | number | undefined) =>
    v === undefined || String(v).trim() === "" ? TBC[locale] : String(v).trim();
  return templates[locale]({
    villaName: fill(details.villaName),
    startDate: fill(details.startDate),
    occupants: fill(details.occupants),
  });
}

/** tel: link for the same number used for WhatsApp. */
export function buildPhoneUrl(): string {
  return `tel:+${site.whatsappNumber.replace(/\D/g, "")}`;
}

/** Builds a wa.me link with a properly URL-encoded pre-filled message. */
export function buildWhatsAppUrl(locale: Locale, details: BookingDetails = {}): string {
  const number = site.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(buildBookingMessage(locale, details))}`;
}
