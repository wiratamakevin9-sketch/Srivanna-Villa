"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import type { GalleryItem } from "@/content/gallery";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

const aspects = { portrait: "aspect-[3/4]", landscape: "aspect-[4/3]", square: "aspect-square" } as const;
const cats = ["all", "exterior", "interior", "bedroom", "bathroom", "pool"] as const;

export function GalleryGrid({
  items, locale, t, ph, limit,
}: {
  items: GalleryItem[]; locale: Locale; t: Dictionary["home"]["gallery"]; ph: string; limit?: number;
}) {
  const [cat, setCat] = useState<(typeof cats)[number]>("all");
  const [open, setOpen] = useState<number | null>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  const filtered = items.filter((i) => cat === "all" || i.category === cat);
  const shown = limit ? filtered.slice(0, limit) : filtered;

  const step = useCallback(
    (d: number) => setOpen((o) => (o === null ? o : (o + d + shown.length) % shown.length)),
    [shown.length],
  );
  const close = useCallback(() => {
    setOpen(null);
    trigger.current?.focus();
  }, []);

  useEffect(() => {
    if (open === null) return;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, step]);

  const current = open !== null ? shown[open] : null;

  return (
    <div>
      <div role="group" aria-label={t.filterLabel} className="eyebrow flex flex-wrap gap-x-8 gap-y-3 border-b border-beige pb-4">
        {cats.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={cat === c}
            onClick={() => setCat(c)}
            className={`py-1 transition-colors ${cat === c ? "border-b border-gold text-forest" : "text-charcoal/75 hover:text-forest"}`}
          >
            {t.categories[c]}
          </button>
        ))}
      </div>

      <ul className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4 [&>li]:break-inside-avoid">
        {shown.map((item, i) => (
          <li key={item.id}>
            <button
              type="button"
              aria-label={`${t.open}: ${item.alt[locale]}`}
              onClick={(e) => {
                trigger.current = e.currentTarget;
                setOpen(i);
              }}
              className={`hover-zoom relative block w-full overflow-hidden ${aspects[item.aspect]}`}
            >
              <Photo src={item.src} alt={item.alt[locale]} tone={item.tone} label={ph} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" />
            </button>
          </li>
        ))}
      </ul>

      {current && (
        <div role="dialog" aria-modal="true" aria-label={current.alt[locale]} className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/95 p-4 sm:p-10">
          <button ref={closeBtn} type="button" onClick={close} aria-label={t.close} className="absolute right-4 top-4 p-3 text-offwhite sm:right-8 sm:top-8">
            <X size={28} strokeWidth={1.25} />
          </button>
          <button type="button" onClick={() => step(-1)} aria-label={t.prev} className="absolute left-2 p-3 text-offwhite sm:left-8">
            <ChevronLeft size={36} strokeWidth={1} />
          </button>
          <button type="button" onClick={() => step(1)} aria-label={t.next} className="absolute right-2 p-3 text-offwhite sm:right-8">
            <ChevronRight size={36} strokeWidth={1} />
          </button>
          <div key={current.id} className={`relative max-h-[80vh] w-full max-w-4xl animate-[rise_0.6s_var(--ease-soft)_both] ${current.aspect === "portrait" ? "aspect-[3/4] max-w-md" : current.aspect === "square" ? "aspect-square max-w-xl" : "aspect-[4/3]"}`}>
            <Photo src={current.src} alt={current.alt[locale]} tone={current.tone} label={ph} sizes="90vw" />
          </div>
          <p className="eyebrow absolute bottom-6 left-0 right-0 text-center text-beige/80" aria-live="polite">
            {t.counter.replace("{n}", String((open ?? 0) + 1)).replace("{total}", String(shown.length))}
          </p>
        </div>
      )}
    </div>
  );
}
