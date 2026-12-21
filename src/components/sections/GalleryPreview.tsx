import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { GalleryGrid } from "./GalleryGrid";
import { gallery } from "@/content/gallery";
import { localePath } from "@/lib/paths";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export function GalleryPreview({ locale, t, ph }: { locale: Locale; t: Dictionary["home"]["gallery"]; ph: string }) {
  return (
    <section className="section-pad">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal><SectionHeading number="06" label={t.label} title={t.title} /></Reveal>
          <Button href={localePath(locale, "gallery")} variant="outline" className="self-start">{t.cta}</Button>
        </div>
        <div className="mt-14">
          <GalleryGrid items={gallery} locale={locale} t={t} ph={ph} limit={6} />
        </div>
      </div>
    </section>
  );
}
