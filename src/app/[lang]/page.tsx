import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { Hero } from "@/components/sections/Hero";
import { AboutIntro } from "@/components/sections/AboutIntro";
import { VillaGrid } from "@/components/sections/VillaGrid";
import { WhyUs } from "@/components/sections/WhyUs";
import { ExperienceMosaic } from "@/components/sections/ExperienceMosaic";
import { GalleryPreview } from "@/components/sections/GalleryPreview";
import { Testimonials } from "@/components/sections/Testimonials";
import { LocationBlock } from "@/components/sections/LocationBlock";
import { JsonLd } from "@/components/seo/JsonLd";
import { lodgingBusinessSchema } from "@/lib/schema";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDictionary(lang);
  const ph = d.placeholder.image;
  return (
    <>
      <JsonLd data={lodgingBusinessSchema(lang, d.meta.defaultDescription)} />
      <Hero locale={lang} t={d.home.hero} ph={ph} />
      <AboutIntro locale={lang} t={d.home.about} ph={ph} />
      <VillaGrid locale={lang} t={d.home.villas} ph={ph} />
      <WhyUs t={d.home.why} />
      <ExperienceMosaic locale={lang} t={d.home.experiences} ph={ph} />
      <GalleryPreview locale={lang} t={d.home.gallery} ph={ph} />
      <Testimonials t={d.home.testimonials} notice={d.placeholder.notice} />
      <LocationBlock t={d.home.location} />
      <FinalCTA locale={lang} t={d.home.finalCta} disclaimer={d.booking.disclaimer} />
    </>
  );
}
