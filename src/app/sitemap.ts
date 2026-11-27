import type { MetadataRoute } from "next";
import { services, site, projects } from "@/lib/content";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/projects",
    ...projects.map((p) => `/projects/${p.slug}`),
    "/services",
    "/stone",
    "/about",
    "/contact",
    ...services.map((s) => `/services/${s.slug}`),
  ].map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.7,
  }));
}
