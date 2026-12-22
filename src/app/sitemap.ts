import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { work } from "@/content/work";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", ...site.nav.map((item) => item.href), "/contact", "/privacy", ...work.map((item) => `/work/${item.slug}`)];
  return pages.map((path) => ({ url: `${site.url}${path}` }));
}
