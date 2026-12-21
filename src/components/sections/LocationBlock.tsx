import { MapPin } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";
import type { Dictionary } from "@/i18n/dictionaries";

export function LocationBlock({ t, number = "08" }: { t: Dictionary["home"]["location"]; number?: string }) {
  const a = site.address;
  return (
    <section id="location" className="section-pad">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-5">
          <SectionHeading number={number} label={t.label} title={t.title}>{t.text}</SectionHeading>
          <div className="mt-10 flex gap-4">
            <MapPin size={22} strokeWidth={1.25} aria-hidden className="mt-1 shrink-0 text-gold" />
            <div>
              <h3 className="eyebrow !font-sans text-forest">{t.address}</h3>
              <address className="mt-2 not-italic text-charcoal/80">
                {a.street}<br />{a.locality}, {a.region}, {a.country}
              </address>
            </div>
          </div>
          <p className="mt-8 text-sm text-charcoal/75"><span className="eyebrow mr-2 text-forest">{t.nearby}</span>{t.nearbyTbc}</p>
          <Button external href={site.mapDirectionsUrl} className="mt-10">{t.directions}</Button>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="aspect-[4/3] w-full overflow-hidden bg-beige lg:aspect-[5/4]">
            <iframe title={t.mapTitle} src={site.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full w-full border-0" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
