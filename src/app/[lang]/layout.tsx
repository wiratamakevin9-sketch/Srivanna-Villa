import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { htmlLang, isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { buildMetadata } from "@/lib/seo";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BookingChrome } from "@/components/booking/BookingChrome";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = { themeColor: "#34483D" };

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDictionary(lang);
  return buildMetadata({ locale: lang, title: d.meta.defaultTitle, description: d.meta.defaultDescription });
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const waUrl = buildWhatsAppUrl(lang);

  return (
    <html lang={htmlLang[lang]}>
      <body>
        <a
          href="#main"
          className="eyebrow sr-only z-50 bg-offwhite px-4 py-3 text-forest focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          {dict.nav.skip}
        </a>
        <Header locale={lang} t={dict.nav} />
        <main id="main">{children}</main>
        <Footer locale={lang} dict={dict} whatsappUrl={waUrl} />
        <BookingChrome locale={lang} floatingLabel={dict.booking.floating} stickyLabel={dict.booking.stickyLabel} villaStickyLabel={dict.villa.sticky} cta={dict.booking.bookNow} callLabel={dict.booking.call} />
      </body>
    </html>
  );
}
