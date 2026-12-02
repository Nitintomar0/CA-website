import type { MetadataRoute } from "next";
import { getPublishedArticlesCached } from "@/lib/news-db";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://vraassociates.in";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { articles } = await getPublishedArticlesCached();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/services`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/careers`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/news`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
  ];

  const articleRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${SITE_URL}/news/${article.slug}`,
    lastModified: new Date(article.updated_at || article.published_at || Date.now()),
    changeFrequency: "weekly",
    priority: article.featured ? 0.9 : 0.8,
  }));

  return [...staticRoutes, ...articleRoutes];
}
