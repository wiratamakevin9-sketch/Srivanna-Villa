"use client";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { getVilla } from "@/content/villas";
import type { Locale } from "@/i18n/config";

/** Floating WhatsApp button + mobile sticky CTA. On villa pages the message names that villa. */
export function BookingChrome({
  locale, floatingLabel, stickyLabel, villaStickyLabel, cta,
}: { locale: Locale; floatingLabel: string; stickyLabel: string; villaStickyLabel: string; cta: string }) {
  const pathname = usePathname() ?? "";
  const m = pathname.match(/^\/[a-z]{2}\/villas\/([^/]+)\/?$/);
  const villa = m ? getVilla(m[1]) : undefined;
  const href = buildWhatsAppUrl(locale, { villaName: villa?.name });
  return (
    <aside aria-label={floatingLabel}>
      <a href={href} target="_blank" rel="noopener noreferrer" aria-label={floatingLabel}
        className="fixed bottom-5 right-5 z-30 hidden h-14 w-14 items-center justify-center bg-forest text-offwhite shadow-lg transition-colors duration-500 hover:bg-gold sm:flex">
        <MessageCircle size={24} strokeWidth={1.5} />
      </a>
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-4 border-t border-beige bg-offwhite/95 px-5 py-3 backdrop-blur sm:hidden">
        <span className="text-sm text-charcoal/80">{villa ? `${villaStickyLabel}: ${villa.name}` : stickyLabel}</span>
        <a href={href} target="_blank" rel="noopener noreferrer" className="eyebrow shrink-0 bg-forest px-5 py-3 text-offwhite">{cta}</a>
      </div>
    </aside>
  );
}
