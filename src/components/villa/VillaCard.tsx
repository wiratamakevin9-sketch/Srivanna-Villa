import Link from "next/link";
import { BedDouble, Users } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { Button } from "@/components/ui/Button";
import { BookingCTA } from "@/components/booking/BookingCTA";
import { localePath } from "@/lib/paths";
import type { Villa } from "@/content/villas";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export function VillaCard({
  villa, locale, t, ph, tone = "stone", as: Heading = "h3",
}: {
  as?: "h2" | "h3";
  villa: Villa; locale: Locale; t: Dictionary["home"]["villas"]; ph: string; tone?: "forest" | "beige" | "gold" | "stone";
}) {
  const href = localePath(locale, "villas", villa.slug);
  return (
    <article className="group flex h-full flex-col">
      <Link href={href} className="hover-zoom relative block aspect-[4/5] overflow-hidden" aria-label={`${t.view}: ${villa.name}`}>
        <Photo src={villa.image} alt={villa.imageAlt[locale]} tone={tone} label={ph} sizes="(min-width:1024px) 30vw, (min-width:640px) 50vw, 85vw" />
      </Link>
      <div className="flex flex-1 flex-col pt-6">
        <Heading className="text-3xl">{villa.name}</Heading>
        <p className="mt-3 text-charcoal/80">{villa.shortDescription[locale]}</p>
        <dl className="mt-5 flex gap-8 border-y border-beige py-4 text-sm">
          <div className="flex items-center gap-2">
            <BedDouble size={18} strokeWidth={1.25} aria-hidden className="text-gold" />
            <dt className="sr-only">{t.bedrooms}</dt>
            <dd>{villa.bedrooms ?? t.tbc} <span className="text-charcoal/75">{villa.bedrooms === 1 ? t.bedroom : t.bedrooms}</span></dd>
          </div>
          <div className="flex items-center gap-2">
            <Users size={18} strokeWidth={1.25} aria-hidden className="text-gold" />
            <dt className="sr-only">{t.guests}</dt>
            <dd>{villa.maxGuests ?? t.tbc} <span className="text-charcoal/75">{t.guests}</span></dd>
          </div>
        </dl>
        <p className="mt-4 text-sm text-charcoal/75">
          {villa.facilities.length ? villa.facilities.slice(0, 3).map((f) => f[locale]).join(" · ") : t.facilityTbc}
        </p>
        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          <Button href={href} variant="outline" className="!px-5 !py-3">{t.view}</Button>
          <BookingCTA locale={locale} label={t.book} details={{ villaName: villa.name }} className="!px-5 !py-3" />
        </div>
      </div>
    </article>
  );
}
