import { Lock, Leaf, Sofa, MessageCircle, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/i18n/dictionaries";

const icons: Record<string, LucideIcon> = { lock: Lock, leaf: Leaf, sofa: Sofa, chat: MessageCircle };

export function WhyUs({ t, number = "04" }: { t: Dictionary["home"]["why"]; number?: string }) {
  return (
    <section className="section-pad">
      <div className="container-page">
        <Reveal><SectionHeading number={number} label={t.label} title={t.title} /></Reveal>
        <ul className="mt-16 grid gap-px bg-beige sm:grid-cols-2 lg:grid-cols-4">
          {t.items.map((it, i) => {
            const Icon = icons[it.icon];
            return (
              <li key={it.title} className="bg-offwhite p-8 lg:p-10">
                <Reveal delay={i * 0.1}>
                  <Icon size={30} strokeWidth={1} aria-hidden className="text-gold" />
                  <h3 className="mt-8 text-2xl">{it.title}</h3>
                  <p className="mt-3 text-charcoal/75">{it.text}</p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
