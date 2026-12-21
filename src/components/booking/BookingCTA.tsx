import { Button } from "@/components/ui/Button";
import { buildWhatsAppUrl, type BookingDetails } from "@/lib/whatsapp";
import type { Locale } from "@/i18n/config";

/** Reusable WhatsApp booking button with contextual, localized pre-filled message. */
export function BookingCTA({
  locale, label, details, variant = "solid", className,
}: {
  locale: Locale; label: string; details?: BookingDetails;
  variant?: "solid" | "outline" | "light" | "ghost-light"; className?: string;
}) {
  return (
    <Button external href={buildWhatsAppUrl(locale, details)} variant={variant} className={className}>
      {label}
    </Button>
  );
}
