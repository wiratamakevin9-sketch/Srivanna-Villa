import type { ReactNode } from "react";
import { Eyebrow } from "./Eyebrow";
import { rich } from "@/lib/rich";

export function SectionHeading({
  number, label, title, children, light, className = "",
}: {
  number: string; label: string; title: string; children?: ReactNode; light?: boolean; className?: string;
}) {
  return (
    <div className={className}>
      <Eyebrow number={number} light={light}>{label}</Eyebrow>
      <h2 className={`h2 mt-6 ${light ? "!text-offwhite" : ""}`}>{rich(title, light ? "text-gold-light" : "text-gold-deep")}</h2>
      {children && <p className={`mt-6 max-w-xl text-lg ${light ? "text-beige/90" : "text-charcoal/80"}`}>{children}</p>}
    </div>
  );
}
