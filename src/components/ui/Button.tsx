import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "solid" | "outline" | "light" | "ghost-light";

const base =
  "eyebrow inline-flex items-center justify-center gap-2 px-7 py-4 transition-colors duration-500 ease-soft border";
const variants: Record<Variant, string> = {
  solid: "bg-forest text-offwhite border-forest hover:bg-charcoal hover:border-charcoal",
  outline: "bg-transparent text-forest border-forest hover:bg-forest hover:text-offwhite",
  light: "bg-offwhite text-forest border-offwhite hover:bg-beige hover:border-beige",
  "ghost-light": "bg-transparent text-offwhite border-offwhite/70 hover:bg-offwhite hover:text-forest",
};

export function Button({
  href,
  variant = "solid",
  external,
  children,
  className = "",
  ...rest
}: {
  href: string;
  variant?: Variant;
  external?: boolean;
  children: ReactNode;
  className?: string;
} & Omit<ComponentProps<"a">, "href">) {
  const cls = `${base} ${variants[variant]} ${className}`;
  if (external)
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    );
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}
