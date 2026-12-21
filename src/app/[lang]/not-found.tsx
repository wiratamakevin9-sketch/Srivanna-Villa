import Link from "next/link";

/** Language-neutral 404 so it works for any locale (shown for unknown villa slugs etc.). */
export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center bg-forest pt-24 text-offwhite">
      <div className="container-page">
        <p className="eyebrow text-gold-light">404</p>
        <h1 className="display mt-6 !text-offwhite">
          Page not found <span className="mt-2 block font-light italic text-gold-light">Halaman tidak ditemukan</span>
        </h1>
        <div className="eyebrow mt-10 flex gap-8">
          <Link href="/en/" className="border-b border-gold pb-1">English</Link>
          <Link href="/id/" className="border-b border-gold pb-1">Bahasa Indonesia</Link>
        </div>
      </div>
    </section>
  );
}
