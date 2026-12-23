import type { MetadataRoute } from "next";
import { PROJECTS } from "@/lib/data";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/resume", ...PROJECTS.map((p) => `/work/${p.slug}`)].map((path) => ({ url: `${SITE_URL}${path}` }));
}
