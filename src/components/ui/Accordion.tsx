/** Native <details> accordion: accessible, keyboard-friendly, no JS. */
export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div>
      {items.map((f) => (
        <details key={f.q} className="group border-b border-beige py-6 first:border-t">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-serif text-2xl text-forest [&::-webkit-details-marker]:hidden">
            {f.q}
            <span aria-hidden className="text-3xl text-gold-deep transition-transform duration-500 group-open:rotate-45">+</span>
          </summary>
          <p className="mt-4 max-w-2xl text-charcoal/80">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
