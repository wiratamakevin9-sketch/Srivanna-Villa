import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo";
import { localePath } from "@/lib/paths";
import { photos } from "@/content/photos";
import { PageHeader } from "@/components/ui/PageHeader";
import { Photo } from "@/components/ui/Photo";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { WhyUs } from "@/components/sections/WhyUs";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang).pages.about;
  return buildMetadata({ locale: lang, segments: ["about"], title: t.metaTitle, description: t.metaDescription });
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDictionary(lang);
  const t = d.pages.about;
  return (
    <>
      <PageHeader label={t.label} title={t.title} />
      <section className="section-pad">
        <div className="container-page grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
          <ImageReveal className="aspect-[4/5] lg:col-span-6">
            <Photo src={photos.exterior_night.src} alt={photos.exterior_night.alt[lang]} tone="beige" label={d.placeholder.image} sizes="(min-width:1024px) 50vw, 100vw" />
          </ImageReveal>
          <Reveal className="lg:col-span-6">
            <SectionHeading number="01" label={t.storyLabel} title={t.storyTitle} />
            <div className="mt-8 max-w-xl space-y-5 text-lg text-charcoal/80">
              {t.paragraphs.map((p) => <p key={p}>{p}</p>)}
            </div>
          </Reveal>
        </div>
      </section>
      <div className="bg-beige/40">
        <WhyUs t={{ ...d.home.why, label: t.valuesLabel, title: t.valuesTitle }} number="02" />
      </div>
      <section className="section-pad bg-forest text-center text-offwhite">
        <Reveal className="container-page">
          <SectionHeading light number="" label={t.label} title={t.ctaTitle} className="flex flex-col items-center [&_p]:justify-center" />
          <Button href={localePath(lang, "villas")} variant="light" className="mt-10">{t.cta}</Button>
        </Reveal>
      </section>
    </>
  );
}
