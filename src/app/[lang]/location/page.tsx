import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { LocationBlock } from "@/components/sections/LocationBlock";
import { FinalCTA } from "@/components/sections/FinalCTA";

export async function generateMetadata({ params }: PageProps<"/[lang]/location">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang).pages.location;
  return buildMetadata({ locale: lang, segments: ["location"], title: t.metaTitle, description: t.metaDescription });
}

export default async function LocationPage({ params }: PageProps<"/[lang]/location">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDictionary(lang);
  const t = d.pages.location;
  return (
    <>
      <PageHeader label={t.label} title={t.title} text={t.text} />
      <LocationBlock t={d.home.location} number="" />
      <FinalCTA locale={lang} t={d.home.finalCta} disclaimer={d.booking.disclaimer} />
    </>
  );
}
