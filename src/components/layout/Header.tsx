"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { localePath } from "@/lib/paths";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { getVilla } from "@/content/villas";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

const items = ["about", "villas", "experiences", "gallery", "location", "contact"] as const;

export function Header({
  locale,
  t,
}: {
  locale: Locale;
  t: Dictionary["nav"];
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const slug = pathname.match(/^\/[a-z]{2}\/villas\/([^/]+)\/?$/)?.[1];
  const bookingUrl = buildWhatsAppUrl(locale, { villaName: slug ? getVilla(slug)?.name : undefined });
  const isHome = pathname === `/${locale}/` || pathname === `/${locale}`;
  const solid = scrolled || open || !isHome;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const tone = solid ? "text-forest" : "text-offwhite";

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${
        solid ? "bg-offwhite/95 backdrop-blur border-b border-beige" : "bg-transparent"
      }`}
    >
      <div className={`container-page flex h-20 items-center justify-between ${tone}`}>
        <Logo locale={locale} tone={solid ? "dark" : "light"} />

        <nav aria-label="Primary" className="eyebrow hidden items-center gap-9 lg:flex">
          {items.map((k) => (
            <Link
              key={k}
              href={localePath(locale, k)}
              aria-current={pathname.startsWith(localePath(locale, k)) ? "page" : undefined}
              className="relative py-2 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-500 hover:after:scale-x-100 aria-[current=page]:after:scale-x-100"
            >
              {t[k]}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-6">
          <div className="hidden lg:block">
            <LanguageSwitcher locale={locale} label={t.language} activeClass={solid ? "text-gold-deep" : "text-gold-light"} />
          </div>
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`eyebrow hidden border px-5 py-3 transition-colors duration-500 lg:inline-block ${
              solid
                ? "border-forest hover:bg-forest hover:text-offwhite"
                : "border-offwhite/70 hover:bg-offwhite hover:text-forest"
            }`}
          >
            {t.book}
          </a>
          <button
            type="button"
            className="-mr-2 p-2 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.close : t.menu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={26} strokeWidth={1.25} /> : <Menu size={26} strokeWidth={1.25} />}
          </button>
        </div>
      </div>

    </header>
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-20 z-30 overflow-y-auto bg-offwhite text-forest lg:hidden"
      >
        <nav aria-label="Mobile" className="container-page flex min-h-full flex-col justify-between pb-28 pt-10">
          <ul className="space-y-1">
            {(["home", ...items] as const).map((k) => (
              <li key={k} className="border-b border-beige">
                <Link
                  href={localePath(locale, k === "home" ? "" : k)}
                  className="block py-4 font-serif text-4xl"
                >
                  {t[k]}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex items-center justify-between">
            <LanguageSwitcher locale={locale} label={t.languageMenu} />
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="eyebrow border border-forest bg-forest px-6 py-4 text-offwhite"
            >
              {t.book}
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
