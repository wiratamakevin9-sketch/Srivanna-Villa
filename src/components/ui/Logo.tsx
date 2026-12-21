import Link from "next/link";
import { localePath } from "@/lib/paths";
import type { Locale } from "@/i18n/config";

/** Wordmark placeholder. Replace with the final logo when supplied. */
export function Logo({ locale, tone = "dark" }: { locale: Locale; tone?: "dark" | "light" }) {
  return (
    <Link
      href={localePath(locale)}
      aria-label="Srivana Villa"
      className={`inline-flex flex-col leading-none ${tone === "light" ? "text-offwhite" : "text-forest"}`}
    >
      <span className="font-serif text-[1.65rem] tracking-[0.04em]">Srivana</span>
      <span className="eyebrow mt-1 text-[0.6rem] tracking-[0.5em] opacity-80">Villa</span>
    </Link>
  );
}
