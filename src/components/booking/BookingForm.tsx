"use client";
import { useMemo, useState } from "react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

const fmt = (v: string, locale: Locale) =>
  v ? new Date(`${v}T00:00:00`).toLocaleDateString(locale === "id" ? "id-ID" : "en-GB", { day: "numeric", month: "long", year: "numeric" }) : "";

/** Collects optional dates/guests and builds the pre-filled WhatsApp link. No availability is implied. */
export function BookingForm({
  locale, villaName, maxGuests, t, villaOptions, villaLabel, noPreference, title,
}: {
  locale: Locale; villaName?: string; maxGuests?: number | null; t: Dictionary["villa"];
  /** When given, shows a villa selector (used on the Contact page). */
  villaOptions?: string[]; villaLabel?: string; noPreference?: string; title?: string;
}) {
  const [villa, setVilla] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("");

  const href = useMemo(
    () => buildWhatsAppUrl(locale, { villaName: villaName ?? villa, checkIn: fmt(checkIn, locale), checkOut: fmt(checkOut, locale), guests }),
    [locale, villaName, villa, checkIn, checkOut, guests],
  );
  const field = "mt-2 w-full border border-forest/30 bg-offwhite px-4 py-3 text-charcoal focus:border-forest";

  return (
    <form onSubmit={(e) => e.preventDefault()} className="border border-beige bg-offwhite p-8">
      <h2 className="text-3xl">{title ?? t.enquire}</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
        {villaOptions && (
          <label className="eyebrow block text-forest sm:col-span-2 lg:col-span-1">{villaLabel}
            <select value={villa} onChange={(e) => setVilla(e.target.value)} className={`${field} font-sans normal-case tracking-normal`}>
              <option value="">{noPreference}</option>
              {villaOptions.map((v) => <option key={v} value={v}>{v}</option>)}
            </select>
          </label>
        )}
        <label className="eyebrow block text-forest">{t.checkIn}
          <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className={`${field} font-sans normal-case tracking-normal`} />
        </label>
        <label className="eyebrow block text-forest">{t.checkOut}
          <input type="date" value={checkOut} min={checkIn || undefined} onChange={(e) => setCheckOut(e.target.value)} className={`${field} font-sans normal-case tracking-normal`} />
        </label>
        <label className="eyebrow block text-forest">{t.guests}
          <input type="number" inputMode="numeric" min={1} max={maxGuests ?? undefined} value={guests} onChange={(e) => setGuests(e.target.value)} className={`${field} font-sans normal-case tracking-normal`} />
        </label>
      </div>
      <a href={href} target="_blank" rel="noopener noreferrer" className="eyebrow mt-8 block bg-forest px-7 py-4 text-center text-offwhite transition-colors duration-500 hover:bg-charcoal">
        {t.send}
      </a>
      <p className="mt-4 text-sm text-charcoal/75">{t.formNote}</p>
    </form>
  );
}
