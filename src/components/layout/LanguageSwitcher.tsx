"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, localeNames, type Locale } from "@/i18n/config";
import { switchLocalePath } from "@/lib/paths";

export function LanguageSwitcher({ locale, label, activeClass = "text-gold-deep" }: { locale: Locale; label: string; activeClass?: string }) {
  const pathname = usePathname() ?? "/";
  return (
    <nav aria-label={label} className="eyebrow flex items-center gap-2">
      {locales.map((l, i) => (
        <span key={l} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden className="opacity-40">/</span>}
          <Link
            href={switchLocalePath(pathname, l)}
            hrefLang={l}
            lang={l}
            aria-current={l === locale ? "true" : undefined}
            className={l === locale ? activeClass : "opacity-85 hover:opacity-100"}
          >
            {localeNames[l]}
          </Link>
        </span>
      ))}
    </nav>
  );
}
