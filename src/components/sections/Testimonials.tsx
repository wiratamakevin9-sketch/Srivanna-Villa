import { Quote } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/i18n/dictionaries";

export function Testimonials({ t, notice }: { t: Dictionary["home"]["testimonials"]; notice: string }) {
  return (
    <section className="section-pad bg-beige/50">
      <div className="container-page grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5"><SectionHeading number="07" label={t.label} title={t.title} /></Reveal>
        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="border border-dashed border-gold/70 p-10 lg:p-14">
            <Quote size={32} strokeWidth={1} aria-hidden className="text-gold" />
            <p className="mt-6 font-serif text-3xl leading-snug text-forest">{t.placeholder}</p>
            <p className="eyebrow mt-8 text-charcoal/75">{notice}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
