import { photos } from "@/content/photos";
import { Photo } from "@/components/ui/Photo";
import { Button } from "@/components/ui/Button";
import { rich } from "@/lib/rich";
import { localePath } from "@/lib/paths";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export function Hero({ locale, t, ph }: { locale: Locale; t: Dictionary["home"]["hero"]; ph: string }) {
  return (
    <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-forest text-offwhite">
      <div className="settle absolute inset-0 -z-10">
        <Photo src={photos.exterior_night.src} alt={photos.exterior_night.alt[locale]} tone="forest" label={ph} priority sizes="100vw" />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal/85 via-charcoal/55 to-charcoal/60" />
      <div className="container-page pb-24 pt-40 lg:pb-32">
        <p className="eyebrow rise flex items-center gap-4" style={{ "--d": "0.2s" } as React.CSSProperties}>
          <span aria-hidden className="hairline" />
          {t.label}
        </p>
        <h1 className="display rise mt-8 max-w-5xl !text-offwhite" style={{ "--d": "0.4s" } as React.CSSProperties}>
          {rich(t.title, "text-gold-light")}
        </h1>
        <p className="rise mt-8 max-w-xl text-lg text-offwhite/90" style={{ "--d": "0.7s" } as React.CSSProperties}>
          {t.text}
        </p>
        <div className="rise mt-10 flex flex-col gap-4 sm:flex-row" style={{ "--d": "0.9s" } as React.CSSProperties}>
          <Button href={localePath(locale, "villas")} variant="light">{t.ctaPrimary}</Button>
          <Button href={localePath(locale, "about")} variant="ghost-light">{t.ctaSecondary}</Button>
        </div>
      </div>
      <span aria-hidden className="eyebrow absolute bottom-8 right-6 hidden origin-bottom-right rotate-90 text-[0.65rem] opacity-70 lg:block">
        {t.scroll}
      </span>
    </section>
  );
}
