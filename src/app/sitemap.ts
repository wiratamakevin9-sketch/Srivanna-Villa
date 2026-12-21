import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getVillas } from "@/content/villas";
import { locales, routes } from "@/i18n/config";
import { localePath } from "@/lib/paths";

const abs = (path: string) => new URL(path, site.url).toString();

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const pages: { segs: string[]; priority: number }[] = [
    ...routes.map((r) => ({ segs: r ? [r] : [], priority: r === "" ? 1 : 0.8 })),
    ...getVillas().map((v) => ({ segs: ["villas", v.slug], priority: 0.9 })),
  ];
  return pages.flatMap(({ segs, priority }) =>
    locales.map((l) => ({
      url: abs(localePath(l, ...segs)),
      lastModified,
      changeFrequency: "monthly" as const,
      priority,
      alternates: {
        languages: {
          ...Object.fromEntries(locales.map((x) => [x, abs(localePath(x, ...segs))])),
          "x-default": abs(localePath("en", ...segs)),
        },
      },
    })),
  );
}
