import type { MetadataRoute } from "next";
import { getNews, getServices } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, news] = await Promise.all([getServices(), getNews()]);
  const base = "https://www.assilaghi.it";
  const staticPaths = ["", "/chi-siamo", "/servizi", "/sedi", "/contatti", "/trasparenza", "/reclami", "/privacy", "/cookie", "/news"];
  return [
    ...staticPaths.map((path) => ({ url: `${base}${path}`, changeFrequency: "weekly" as const, priority: path === "" ? 1 : 0.7 })),
    ...services.map((service) => ({ url: `${base}/servizi/${service.slug}`, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...news.map((item) => ({ url: `${base}/news/${item.slug}`, changeFrequency: "monthly" as const, priority: 0.5 })),
  ];
}
