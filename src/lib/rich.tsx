import type { ReactNode } from "react";

/** Turns "A *word* here" into text with <em> accents (italic serif). */
export function rich(text: string, accent = "text-gold-deep"): ReactNode[] {
  return text.split(/\*([^*]+)\*/g).map((part, i) =>
    i % 2 === 1 ? (
      <em key={i} className={`font-light italic ${accent}`}>
        {part}
      </em>
    ) : (
      part
    ),
  );
}
