import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo";
import { gallery } from "@/content/gallery";
import { PageHeader } from "@/components/ui/PageHeader";
import { GalleryGrid } from "@/components/sections/GalleryGrid";

export async function generateMetadata({ params }: PageProps<"/[lang]/gallery">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang).pages.gallery;
  return buildMetadata({ locale: lang, segments: ["gallery"], title: t.metaTitle, description: t.metaDescription });
}

export default async function GalleryPage({ params }: PageProps<"/[lang]/gallery">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDictionary(lang);
  const t = d.pages.gallery;
  return (
    <>
      <PageHeader label={t.label} title={t.title} text={t.text} />
      <section className="section-pad">
        <div className="container-page">
          <GalleryGrid items={gallery} locale={lang} t={d.home.gallery} ph={d.placeholder.image} />
        </div>
      </section>
    </>
  );
}
