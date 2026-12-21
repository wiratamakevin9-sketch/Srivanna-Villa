import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo";
import { photos } from "@/content/photos";
import { experienceImages } from "@/components/sections/ExperienceMosaic";
import { PageHeader } from "@/components/ui/PageHeader";
import { Photo } from "@/components/ui/Photo";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { Reveal } from "@/components/ui/Reveal";
import { BookingCTA } from "@/components/booking/BookingCTA";

const tones = ["forest", "beige", "gold", "stone", "forest"] as const;

export async function generateMetadata({ params }: PageProps<"/[lang]/experiences">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang).pages.experiences;
  return buildMetadata({ locale: lang, segments: ["experiences"], title: t.metaTitle, description: t.metaDescription });
}

export default async function ExperiencesPage({ params }: PageProps<"/[lang]/experiences">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDictionary(lang);
  const t = d.pages.experiences;
  return (
    <>
      <PageHeader label={t.label} title={t.title} text={t.text} />
      <section className="section-pad">
        <ol className="container-page space-y-20 lg:space-y-32">
          {t.items.map((it, i) => (
            <li key={it.name} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-20">
              <ImageReveal className={`aspect-[4/3] lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}>
                <Photo src={photos[experienceImages[i]].src} alt={`${it.name}: ${photos[experienceImages[i]].alt[lang]}`} tone={tones[i]} label={d.placeholder.image} sizes="(min-width:1024px) 58vw, 100vw" />
              </ImageReveal>
              <Reveal className="lg:col-span-5">
                <p className="eyebrow text-gold-deep">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="h2 mt-4">{it.name}</h2>
                <p className="mt-5 max-w-md text-lg text-charcoal/80">{it.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        <p className="container-page mt-20 text-sm text-charcoal/75">{t.notice}</p>
      </section>
      <section className="bg-forest py-20 text-center lg:py-28">
        <div className="container-page">
          <BookingCTA locale={lang} label={t.cta} variant="light" />
        </div>
      </section>
    </>
  );
}
