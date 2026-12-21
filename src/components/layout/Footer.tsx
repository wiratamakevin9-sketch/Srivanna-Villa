import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { site } from "@/content/site";
import { buildPhoneUrl } from "@/lib/whatsapp";
import { localePath } from "@/lib/paths";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

const links = ["about", "villas", "experiences", "gallery", "location", "faq", "contact"] as const;

export function Footer({
  locale,
  dict,
  whatsappUrl,
}: {
  locale: Locale;
  dict: Dictionary;
  whatsappUrl: string;
}) {
  const { footer: f, nav, brand } = dict;
  const addr = `${site.address.street}, ${site.address.locality}, ${site.address.region}, ${site.address.country}`;
  return (
    <footer className="bg-charcoal text-offwhite">
      <div className="container-page grid gap-14 py-20 lg:grid-cols-[1.4fr_1fr_1.2fr]">
        <div className="max-w-sm">
          <Logo locale={locale} tone="light" />
          <p className="mt-6 text-beige/80">{brand.footerBlurb}</p>
        </div>
        <div>
          <h2 className="eyebrow !font-sans text-gold">{f.explore}</h2>
          <ul className="mt-6 space-y-3">
            {links.map((k) => (
              <li key={k}>
                <Link href={localePath(locale, k)} className="text-beige/80 transition-colors hover:text-offwhite">
                  {nav[k]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="eyebrow !font-sans text-gold">{f.contact}</h2>
          <ul className="mt-6 space-y-3 text-beige/80">
            <li>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-offwhite">
                {f.whatsapp}
              </a>
            </li>
            <li>
              <a href={buildPhoneUrl()} className="hover:text-offwhite">{site.phoneDisplay}</a>
            </li>
            {site.email && (
              <li>
                <a href={`mailto:${site.email}`} className="hover:text-offwhite">{site.email}</a>
              </li>
            )}
            {site.instagram && (
              <li>
                <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="hover:text-offwhite">
                  {f.instagram} @{site.instagram.handle}
                </a>
              </li>
            )}
            <li>{addr}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-offwhite/10">
        <div className="container-page flex flex-col items-start justify-between gap-4 py-6 text-sm text-beige/85 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Srivana Villa. {f.rights}</p>
          <LanguageSwitcher locale={locale} label={nav.languageFooter} activeClass="text-gold-light" />
        </div>
      </div>
    </footer>
  );
}
