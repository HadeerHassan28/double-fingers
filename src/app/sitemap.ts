import { MetadataRoute } from "next";
import { siteUrl } from "@/utils/seo";
import { projectsData } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/services", "/projects", "/contact"];
  const locales = ["ar", "en"];
  const now = new Date();

  const entries: MetadataRoute.Sitemap = [];

  // Static routes
  for (const route of routes) {
    for (const locale of locales) {
      entries.push({
        url: `${siteUrl}/${locale}${route}`,
        lastModified: now,
        changeFrequency: route === "" ? "weekly" : "monthly",
        priority: route === "" ? 1.0 : 0.8,
        alternates: {
          languages: {
            ar: `${siteUrl}/ar${route}`,
            en: `${siteUrl}/en${route}`,
          },
        },
      });
    }
  }

  // Dynamic project routes
  for (const project of projectsData) {
    for (const locale of locales) {
      entries.push({
        url: `${siteUrl}/${locale}/projects/${project.id}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: {
          languages: {
            ar: `${siteUrl}/ar/projects/${project.id}`,
            en: `${siteUrl}/en/projects/${project.id}`,
          },
        },
      });
    }
  }

  return entries;
}
