import { photos, type PhotoKey } from "@/content/photos";
import { Photo } from "@/components/ui/Photo";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { localePath } from "@/lib/paths";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

const layout = [
  { cls: "lg:col-span-7 lg:row-span-2 aspect-[4/3] lg:aspect-auto", tone: "forest" },
  { cls: "lg:col-span-5 aspect-[4/3]", tone: "beige" },
  { cls: "lg:col-span-5 aspect-[4/3]", tone: "gold" },
  { cls: "lg:col-span-6 aspect-[16/10]", tone: "stone" },
  { cls: "lg:col-span-6 aspect-[16/10]", tone: "forest" },
] as const;

export const experienceImages: PhotoKey[] = ["pool", "pool_terrace", "living_stairs", "bedroom", "living_kitchen"];

export function ExperienceMosaic({ locale, t, ph }: { locale: Locale; t: Dictionary["home"]["experiences"]; ph: string }) {
  return (
    <section className="section-pad bg-forest text-offwhite">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal><SectionHeading light number="05" label={t.label} title={t.title} /></Reveal>
          <Button href={localePath(locale, "experiences")} variant="ghost-light" className="self-start">{t.cta}</Button>
        </div>
        <ul className="mt-16 grid gap-4 lg:grid-cols-12">
          {t.items.map((name, i) => (
            <li key={name} className={layout[i].cls}>
              <ImageReveal className="hover-zoom h-full min-h-56">
                <Photo badge="top" src={photos[experienceImages[i]].src} alt={`${name}: ${photos[experienceImages[i]].alt[locale]}`} tone={layout[i].tone} label={ph} sizes="(min-width:1024px) 50vw, 100vw" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-charcoal/55 to-transparent" />
                <p className="absolute bottom-5 left-5 right-5 flex items-baseline gap-3 font-serif text-2xl text-offwhite sm:text-3xl">
                  <span className="eyebrow text-gold-light">{String(i + 1).padStart(2, "0")}</span>
                  {name}
                </p>
              </ImageReveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
