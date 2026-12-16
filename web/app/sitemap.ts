import type { MetadataRoute } from "next";

const BASE_URL = "https://matsa-news.vercel.app";
const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

type Article = {
  slug: string;
  published_at: string;
};

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const homepage: MetadataRoute.Sitemap[number] = {
    url: BASE_URL,
    lastModified: new Date(),
    changeFrequency: "daily",
    priority: 1,
  };

  try {
    const response = await fetch(`${API_URL.replace(/\/$/, "")}/articles`, {
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });

    if (!response.ok) {
      throw new Error(`Articles API returned ${response.status}`);
    }

    const articles: Article[] = await response.json();

    const articleUrls: MetadataRoute.Sitemap = articles
      .filter((article) => typeof article.slug === "string" && article.slug.length > 0)
      .map((article) => {
        const publishedDate = new Date(article.published_at);

        return {
          url: `${BASE_URL}/articles/${encodeURIComponent(article.slug)}`,
          lastModified: Number.isNaN(publishedDate.getTime())
            ? new Date()
            : publishedDate,
          changeFrequency: "weekly",
          priority: 0.8,
        };
      });

    return [homepage, ...articleUrls];
  } catch (error) {
    console.error("Sitemap article fetch failed:", error);
    return [homepage];
  }
}
