import type { ReactNode } from "react";

export function Eyebrow({
  number,
  children,
  light,
}: {
  number?: string;
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <p className={`eyebrow flex items-center gap-4 ${light ? "text-beige" : "text-forest"}`}>
      {number && <span className={light ? "text-gold-light" : "text-gold-deep"}>{number}</span>}
      <span aria-hidden className="hairline" />
      <span>{children}</span>
    </p>
  );
}
