import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo";
import { stock } from "@/content/stock";
import { PageHeader } from "@/components/ui/PageHeader";

export async function generateMetadata({ params }: PageProps<"/[lang]/credits">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDictionary(lang).placeholder;
  return { ...buildMetadata({ locale: lang, segments: ["credits"], title: d.credits, description: d.creditsText }), robots: { index: false, follow: true } };
}

export default async function CreditsPage({ params }: PageProps<"/[lang]/credits">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDictionary(lang).placeholder;
  return (
    <>
      <PageHeader label={d.credits} title={d.creditsTitle} text={d.creditsText} />
      <section className="section-pad">
        <ul className="container-page grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {Object.values(stock).map((p) => (
            <li key={p.src} className="border-t border-beige pt-5 text-sm text-charcoal/80">
              <p className="font-serif text-xl text-forest">{p.alt[lang]}</p>
              <p className="mt-2">{d.creditsBy}: {p.author}</p>
              <p>
                {d.creditsLicense}: <a className="underline" href={p.licenseUrl} target="_blank" rel="noopener noreferrer">{p.license}</a>
              </p>
              <p>
                {d.creditsSource}: <a className="underline" href={p.sourceUrl} target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>
              </p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
