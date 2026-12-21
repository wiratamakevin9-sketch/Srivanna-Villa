import { Eyebrow } from "./Eyebrow";
import { rich } from "@/lib/rich";

/** Header band for inner pages. */
export function PageHeader({ label, title, text }: { label: string; title: string; text?: string }) {
  return (
    <section className="bg-forest pb-20 pt-40 text-offwhite lg:pb-28 lg:pt-52">
      <div className="container-page">
        <Eyebrow light>{label}</Eyebrow>
        <h1 className="display mt-8 max-w-4xl !text-offwhite">{rich(title, "text-gold-light")}</h1>
        {text && <p className="mt-8 max-w-xl text-lg text-beige/90">{text}</p>}
      </div>
    </section>
  );
}
