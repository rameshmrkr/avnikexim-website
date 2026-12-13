import type { MetadataRoute } from "next";
import { NAV_LINKS } from "@/lib/data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.avnikexim.com";
  return NAV_LINKS.map((l) => ({
    url: `${base}${l.href}`,
    lastModified: "2026-12-12",
    changeFrequency: "monthly",
    priority: l.href === "/" ? 1 : 0.8,
  }));
}
