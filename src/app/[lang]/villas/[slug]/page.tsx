import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BedDouble, Bath, Users, Ruler, Check } from "lucide-react";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo";
import { localePath } from "@/lib/paths";
import { getVilla, getVillas } from "@/content/villas";
import { gallery } from "@/content/gallery";
import { Photo } from "@/components/ui/Photo";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { BookingCTA } from "@/components/booking/BookingCTA";
import { BookingForm } from "@/components/booking/BookingForm";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { LocationBlock } from "@/components/sections/LocationBlock";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { villaSchema } from "@/lib/schema";
import { Accordion } from "@/components/ui/Accordion";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => getVillas().map((v) => ({ lang, slug: v.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/villas/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const villa = getVilla(slug);
  if (!isLocale(lang) || !villa) return {};
  const t = getDictionary(lang).villa;
  return buildMetadata({
    locale: lang,
    segments: ["villas", slug],
    title: t.metaTitle.replace("{name}", villa.name),
    description: villa.overview?.[lang] ?? t.metaDescription.replace("{name}", villa.name),
    image: villa.image,
  });
}

export default async function VillaPage({ params }: PageProps<"/[lang]/villas/[slug]">) {
  const { lang, slug } = await params;
  const villa = getVilla(slug);
  if (!isLocale(lang) || !villa) notFound();
  const d = getDictionary(lang);
  const t = d.villa;
  const ph = d.placeholder.image;
  const tbc = d.home.villas.tbc;
  const idx = getVillas().indexOf(villa);
  const photos = gallery.slice(idx, idx + 6).concat(gallery).slice(0, 6);

  const stats = [
    { icon: BedDouble, label: villa.bedrooms === 1 ? t.bedroom : t.bedrooms, value: villa.bedrooms },
    { icon: Bath, label: t.bathrooms, value: villa.bathrooms },
    { icon: Users, label: t.maxGuests, value: villa.maxGuests },
    { icon: Ruler, label: t.size, value: villa.sizeSqm ? `${villa.sizeSqm} ${t.sqm}` : null },
  ];

  return (
    <>
      <JsonLd data={villaSchema(lang, villa, villa.overview?.[lang] ?? villa.shortDescription[lang])} />
      {/* 1-2. Hero + name/introduction */}
      <section className="relative isolate flex min-h-[80svh] items-end overflow-hidden bg-forest text-offwhite">
        <div className="absolute inset-0 -z-10">
          <Photo src={villa.image} alt={villa.imageAlt[lang]} tone="forest" label={ph} priority sizes="100vw" />
        </div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal/85 via-charcoal/55 to-charcoal/60" />
        <div className="container-page pb-16 pt-40 lg:pb-24">
          <nav aria-label="Breadcrumb" className="eyebrow rise flex items-center gap-3 text-beige">
            <Link href={localePath(lang, "villas")} className="hover:text-offwhite">{t.breadcrumb}</Link>
            <span aria-hidden>/</span>
            <span aria-current="page">{villa.name}</span>
          </nav>
          <h1 className="display rise mt-6 !text-offwhite" style={{ "--d": "0.2s" } as React.CSSProperties}>{villa.name}</h1>
          <p className="rise mt-6 max-w-xl text-lg text-offwhite/90" style={{ "--d": "0.4s" } as React.CSSProperties}>
            {villa.shortDescription[lang]}
          </p>
          <div className="rise mt-10" style={{ "--d": "0.6s" } as React.CSSProperties}>
            <BookingCTA locale={lang} label={t.bookNow} details={{ villaName: villa.name }} variant="light" />
          </div>
        </div>
      </section>

      {/* 4, 6. Overview + capacity */}
      <section className="section-pad">
        <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-7">
            <Eyebrow number="01">{t.overview}</Eyebrow>
            <p className="mt-8 font-serif text-3xl leading-snug text-forest lg:text-4xl">
              {villa.overview?.[lang] ?? t.overviewTbc}
            </p>
            <dl className="mt-14 grid grid-cols-2 gap-px bg-beige sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="bg-offwhite py-6 pr-4">
                  <s.icon size={24} strokeWidth={1} aria-hidden className="text-gold" />
                  <dt className="eyebrow mt-4 text-charcoal/75">{s.label}</dt>
                  <dd className="mt-1 font-serif text-3xl text-forest">{s.value ?? tbc}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          {/* 11. Booking */}
          <aside className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <BookingForm locale={lang} villaName={villa.name} maxGuests={villa.maxGuests} t={t} />
          </aside>
        </div>
      </section>

      {/* 3. Gallery */}
      <section className="section-pad bg-beige/40">
        <div className="container-page">
          <Eyebrow number="02">{t.gallery}</Eyebrow>
          <div className="mt-10">
            <GalleryGrid items={photos} locale={lang} t={d.home.gallery} ph={ph} />
          </div>
        </div>
      </section>

      {/* 5. Bedrooms & bathrooms, 7. Facilities, 8. Highlights */}
      <section className="section-pad">
        <div className="container-page grid gap-16 lg:grid-cols-3">
          <Reveal>
            <Eyebrow number="03">{t.bedBath}</Eyebrow>
            <p className="mt-6 text-charcoal/80">
              {villa.bedrooms !== null || villa.bathrooms !== null
                ? `${t.bedrooms}: ${villa.bedrooms ?? tbc} · ${t.bathrooms}: ${villa.bathrooms ?? tbc}`
                : t.bedBathTbc}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <Eyebrow number="04">{t.facilities}</Eyebrow>
            {villa.facilities.length ? (
              <ul className="mt-6 space-y-3">
                {villa.facilities.map((f) => (
                  <li key={f.en} className="flex gap-3"><Check size={18} strokeWidth={1.5} aria-hidden className="mt-1 shrink-0 text-gold" />{f[lang]}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-6 text-charcoal/80">{t.facilitiesTbc}</p>
            )}
          </Reveal>
          <Reveal delay={0.2}>
            <Eyebrow number="05">{t.highlights}</Eyebrow>
            {villa.highlights.length ? (
              <ul className="mt-6 space-y-3">
                {villa.highlights.map((h) => (
                  <li key={h.en} className="flex gap-3"><Check size={18} strokeWidth={1.5} aria-hidden className="mt-1 shrink-0 text-gold" />{h[lang]}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-6 text-charcoal/80">{t.highlightsTbc}</p>
            )}
          </Reveal>
        </div>
        <p className="container-page mt-12 text-sm text-charcoal/75">{d.placeholder.notice}</p>
      </section>

      {/* 9. Location */}
      <div className="bg-beige/40">
        <LocationBlock t={d.home.location} number="06" />
      </div>

      {/* 10. FAQ */}
      <section className="section-pad">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow number="07">FAQ</Eyebrow>
            <h2 className="h2 mt-6">{t.faqTitle}</h2>
          </div>
          <div className="lg:col-span-8">
            <Accordion items={t.faqs} />
          </div>
        </div>
      </section>

      {/* 11. Final booking CTA */}
      <section className="bg-forest py-20 text-center text-offwhite lg:py-28">
        <div className="container-page">
          <h2 className="h2 mx-auto max-w-2xl !text-offwhite">{villa.name}</h2>
          <p className="mx-auto mt-4 max-w-md text-beige/90">{d.booking.disclaimer}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <BookingCTA locale={lang} label={t.bookNow} details={{ villaName: villa.name }} variant="light" />
            <Button href={localePath(lang, "villas")} variant="ghost-light">{t.back}</Button>
          </div>
        </div>
      </section>
    </>
  );
}
