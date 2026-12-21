import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VillaCard } from "@/components/villa/VillaCard";
import { getVillas } from "@/content/villas";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

const tones = ["stone", "beige", "gold"] as const;

export function VillaGrid({ locale, t, ph }: { locale: Locale; t: Dictionary["home"]["villas"]; ph: string }) {
  return (
    <section id="villas" className="section-pad bg-beige/40">
      <div className="container-page">
        <Reveal><SectionHeading number="03" label={t.label} title={t.title}>{t.text}</SectionHeading></Reveal>
        <div className="mt-16 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {getVillas().map((v, i) => (
            <Reveal key={v.slug} delay={i * 0.12} className="h-full">
              <VillaCard villa={v} locale={locale} t={t} ph={ph} tone={tones[i % 3]} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
