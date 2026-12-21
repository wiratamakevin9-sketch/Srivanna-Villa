import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo";
import { getVillas } from "@/content/villas";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { VillaCard } from "@/components/villa/VillaCard";
import { FinalCTA } from "@/components/sections/FinalCTA";

const tones = ["stone", "beige", "gold"] as const;

export async function generateMetadata({ params }: PageProps<"/[lang]/villas">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDictionary(lang).villasPage;
  return buildMetadata({ locale: lang, segments: ["villas"], title: d.metaTitle, description: d.metaDescription });
}

export default async function VillasPage({ params }: PageProps<"/[lang]/villas">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDictionary(lang);
  return (
    <>
      <PageHeader label={d.villasPage.label} title={d.villasPage.title} text={d.villasPage.text} />
      <section className="section-pad">
        <div className="container-page grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {getVillas().map((v, i) => (
            <Reveal key={v.slug} delay={i * 0.1} className="h-full">
              <VillaCard as="h2" villa={v} locale={lang} t={d.home.villas} ph={d.placeholder.image} tone={tones[i % 3]} />
            </Reveal>
          ))}
        </div>
      </section>
      <FinalCTA locale={lang} t={d.home.finalCta} disclaimer={d.booking.disclaimer} />
    </>
  );
}
