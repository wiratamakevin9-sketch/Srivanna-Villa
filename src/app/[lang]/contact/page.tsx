import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MessageCircle, Phone, Mail, Camera, MapPin } from "lucide-react";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo";
import { buildPhoneUrl, buildWhatsAppUrl } from "@/lib/whatsapp";
import { getVillas } from "@/content/villas";
import { site } from "@/content/site";
import { PageHeader } from "@/components/ui/PageHeader";
import { BookingCTA } from "@/components/booking/BookingCTA";
import { BookingForm } from "@/components/booking/BookingForm";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang).pages.contact;
  return buildMetadata({ locale: lang, segments: ["contact"], title: t.metaTitle, description: t.metaDescription });
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDictionary(lang);
  const t = d.pages.contact;
  const a = site.address;
  const rows = [
    { icon: MessageCircle, label: t.whatsapp, value: t.whatsappCta, href: buildWhatsAppUrl(lang), external: true },
    { icon: Phone, label: t.phone, value: site.phoneDisplay, href: buildPhoneUrl() },
    ...(site.email ? [{ icon: Mail, label: t.email, value: site.email, href: `mailto:${site.email}` }] : []),
    ...(site.instagram ? [{ icon: Camera, label: t.instagram, value: `@${site.instagram.handle}`, href: site.instagram.url, external: true }] : []),
    { icon: MapPin, label: t.address, value: `${a.street}, ${a.locality}, ${a.region}, ${a.country}` },
  ];
  return (
    <>
      <PageHeader label={t.label} title={t.title} text={t.text} />
      <section className="section-pad">
        <div className="container-page grid gap-16 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-6">
            <ul className="divide-y divide-beige border-y border-beige">
              {rows.map((r) => (
                <li key={r.label} className="flex gap-5 py-6">
                  <r.icon size={22} strokeWidth={1.25} aria-hidden className="mt-1 shrink-0 text-gold" />
                  <div>
                    <p className="eyebrow text-charcoal/75">{r.label}</p>
                    {r.href ? (
                      <a href={r.href} {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="mt-1 block font-serif text-2xl text-forest hover:text-gold">{r.value}</a>
                    ) : (
                      <p className="mt-1 text-lg text-charcoal/80">{r.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <BookingCTA locale={lang} label={t.whatsappCta} className="mt-10" />
            <p className="mt-4 text-sm text-charcoal/75">{d.booking.disclaimer}</p>
          </div>
          <div className="lg:col-span-6">
            <BookingForm
              locale={lang}
              t={d.villa}
              title={t.formTitle}
              villaOptions={getVillas().map((v) => v.name)}
              villaLabel={t.villa}
              noPreference={t.noPreference}
            />
          </div>
        </div>
      </section>
    </>
  );
}
