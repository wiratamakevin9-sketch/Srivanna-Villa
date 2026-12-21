import { ImageResponse } from "next/og";
import { isLocale, locales } from "@/i18n/config";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

/** Brand placeholder card used for Open Graph; replace with real photography when available. */
export async function GET(_req: Request, ctx: { params: Promise<{ lang: string }> }) {
  const { lang } = await ctx.params;
  if (!isLocale(lang)) return new Response("Not found", { status: 404 });
  const tagline = lang === "id" ? "Seni Hidup Tropis" : "The Art of Tropical Living";
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#34483D", color: "#F8F6F1" }}>
        <div style={{ fontSize: 26, letterSpacing: 8, color: "#D6BB98", textTransform: "uppercase" }}>Dalung · Bali</div>
        <div style={{ fontSize: 120, marginTop: 24, fontFamily: "serif" }}>Srivanna Villa</div>
        <div style={{ fontSize: 40, marginTop: 16, color: "#E9E1D4", fontFamily: "serif", fontStyle: "italic" }}>{tagline}</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
