import { stock } from "@/content/stock";
import { Photo } from "@/components/ui/Photo";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { localePath } from "@/lib/paths";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export function AboutIntro({ locale, t, ph }: { locale: Locale; t: Dictionary["home"]["about"]; ph: string }) {
  return (
    <section className="section-pad">
      <div className="container-page grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="relative lg:col-span-7">
          <ImageReveal className="aspect-[4/5] sm:aspect-[5/6]">
            <Photo src={stock.villa_entrance.src} alt={stock.villa_entrance.alt[locale]} tone="beige" label={ph} sizes="(min-width:1024px) 58vw, 100vw" />
          </ImageReveal>
          <ImageReveal className="absolute -bottom-10 right-4 hidden aspect-square w-[42%] border-[10px] border-offwhite sm:block lg:-right-10">
            <Photo src={stock.pool_garden.src} alt={stock.pool_garden.alt[locale]} tone="forest" label={ph} sizes="25vw" />
          </ImageReveal>
        </div>
        <Reveal className="lg:col-span-5">
          <SectionHeading number="02" label={t.label} title={t.title}>{t.text}</SectionHeading>
          <Button href={localePath(locale, "about")} variant="outline" className="mt-10">{t.cta}</Button>
        </Reveal>
      </div>
    </section>
  );
}
