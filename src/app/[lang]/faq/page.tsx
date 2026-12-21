import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { Accordion } from "@/components/ui/Accordion";
import { BookingCTA } from "@/components/booking/BookingCTA";

export async function generateMetadata({ params }: PageProps<"/[lang]/faq">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang).pages.faq;
  return buildMetadata({ locale: lang, segments: ["faq"], title: t.metaTitle, description: t.metaDescription });
}

export default async function FaqPage({ params }: PageProps<"/[lang]/faq">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang).pages.faq;
  return (
    <>
      <PageHeader label={t.label} title={t.title} text={t.text} />
      <section className="section-pad">
        <div className="container-page max-w-4xl">
          <Accordion items={t.items.map((i) => ({ q: i.q, a: i.a }))} />
          <BookingCTA locale={lang} label={t.cta} className="mt-14" />
        </div>
      </section>
    </>
  );
}
