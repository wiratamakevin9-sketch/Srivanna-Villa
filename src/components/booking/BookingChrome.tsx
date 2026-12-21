"use client";
import { usePathname } from "next/navigation";
import { MessageCircle, Phone } from "lucide-react";
import { buildPhoneUrl, buildWhatsAppUrl } from "@/lib/whatsapp";
import { getVilla } from "@/content/villas";
import type { Locale } from "@/i18n/config";

/** Floating WhatsApp button + mobile sticky CTA. On villa pages the message names that villa. */
export function BookingChrome({
  locale, floatingLabel, stickyLabel, villaStickyLabel, cta, callLabel,
}: { locale: Locale; floatingLabel: string; stickyLabel: string; villaStickyLabel: string; cta: string; callLabel: string }) {
  const pathname = usePathname() ?? "";
  const m = pathname.match(/^\/[a-z]{2}\/villas\/([^/]+)\/?$/);
  const villa = m ? getVilla(m[1]) : undefined;
  const href = buildWhatsAppUrl(locale, { villaName: villa?.name });
  const tel = buildPhoneUrl();
  return (
    <aside aria-label={floatingLabel}>
      <a href={tel} aria-label={callLabel}
        className="fixed bottom-24 right-5 z-30 hidden h-14 w-14 items-center justify-center border border-forest bg-offwhite text-forest shadow-lg transition-colors duration-500 hover:bg-beige sm:flex">
        <Phone size={22} strokeWidth={1.5} />
      </a>
      <a href={href} target="_blank" rel="noopener noreferrer" aria-label={floatingLabel}
        className="fixed bottom-5 right-5 z-30 hidden h-14 w-14 items-center justify-center bg-forest text-offwhite shadow-lg transition-colors duration-500 hover:bg-gold sm:flex">
        <MessageCircle size={24} strokeWidth={1.5} />
      </a>
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-4 border-t border-beige bg-offwhite/95 px-5 py-3 backdrop-blur sm:hidden">
        <span className="text-sm text-charcoal/80">{villa ? `${villaStickyLabel}: ${villa.name}` : stickyLabel}</span>
        <div className="flex shrink-0 gap-2">
          <a href={tel} aria-label={callLabel} className="flex items-center border border-forest px-4 text-forest"><Phone size={18} strokeWidth={1.5} /></a>
          <a href={href} target="_blank" rel="noopener noreferrer" className="eyebrow bg-forest px-5 py-3 text-offwhite">{cta}</a>
        </div>
      </div>
    </aside>
  );
}
