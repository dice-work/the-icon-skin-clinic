import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const languages = { th: site.url, en: `${site.url}/en` };

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(languages).map((url) => ({
    url,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: url === site.url ? 1 : 0.8,
    alternates: { languages },
  }));
}
