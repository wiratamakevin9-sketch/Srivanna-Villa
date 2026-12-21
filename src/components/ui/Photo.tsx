import Image from "next/image";

const tones = {
  forest: "bg-forest text-offwhite/80",
  beige: "bg-beige text-forest/70",
  gold: "bg-gold/70 text-offwhite/90",
  stone: "bg-[#cdc5b6] text-forest/70",
} as const;

export type Tone = keyof typeof tones;

/**
 * Renders a real photo when `src` is given, otherwise a clearly labelled placeholder.
 * Parent must be `relative` with a fixed aspect ratio / size.
 */
export function Photo({
  src,
  alt,
  tone = "stone",
  label,
  sizes = "100vw",
  priority,
  badge = "bottom",
  className = "",
}: {
  src?: string;
  alt: string;
  tone?: Tone;
  label: string;
  sizes?: string;
  priority?: boolean;
  /** Where the "temporary photo" tag sits on stock images. */
  badge?: "top" | "bottom";
  className?: string;
}) {
  if (src)
    return (
      <>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} fetchPriority={priority ? "high" : undefined} className={`object-cover ${className}`} />
        {src.includes("/stock/") && (
          <span className={`eyebrow pointer-events-none absolute ${badge === "top" ? "top-3" : "bottom-3"} left-3 z-10 bg-charcoal/60 px-2 py-1 text-[0.6rem] text-offwhite`}>
            {label}
          </span>
        )}
      </>
    );
  return (
    <div role="img" aria-label={alt} className={`absolute inset-0 ${tones[tone]} ${className}`}>
      <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full opacity-[0.12]">
        <path d="M0 68 L30 52 L55 62 L100 40 M0 78 H100" fill="none" stroke="currentColor" strokeWidth="0.35" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="eyebrow absolute bottom-4 left-4 text-[0.65rem] opacity-80">{label}</span>
    </div>
  );
}
