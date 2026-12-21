import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { buildPhoneUrl } from "@/lib/whatsapp";
import { BookingCTA } from "@/components/booking/BookingCTA";
import { rich } from "@/lib/rich";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export function FinalCTA({ locale, t, disclaimer }: { locale: Locale; t: Dictionary["home"]["finalCta"]; disclaimer: string }) {
  return (
    <section className="section-pad bg-forest text-center text-offwhite">
      <Reveal className="container-page">
        <span aria-hidden className="hairline mx-auto" />
        <h2 className="display mx-auto mt-8 max-w-4xl !text-offwhite">{rich(t.title, "text-gold-light")}</h2>
        <p className="mx-auto mt-8 max-w-xl text-lg text-beige/90">{t.text}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <BookingCTA locale={locale} label={t.cta} variant="light" />
          <Button external={false} href={buildPhoneUrl()} variant="ghost-light">{t.call}</Button>
        </div>
        <p className="mt-6 text-sm text-beige/85">{disclaimer}</p>
      </Reveal>
    </section>
  );
}
