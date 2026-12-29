import type { MetadataRoute } from "next";
import { projects, site } from "@/lib/data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...projects.map((p) => `/projects/${p.slug}/`)].map((path) => ({
    url: new URL(path, site.url).toString(),
    lastModified: new Date("2026-12-29"),
  }));
}
