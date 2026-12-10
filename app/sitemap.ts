import type { MetadataRoute } from "next";
import { posts } from "@/lib/posts";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const postUrls = posts.map((post) => ({
    url: `${site.url}/blog/${post.slug}`,
    lastModified: post.date,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    {
      url: site.url,
      lastModified: "2026-12-10",
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${site.url}/blog`,
      lastModified: "2026-12-10",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${site.url}/dmca`,
      lastModified: "2026-12-10",
      changeFrequency: "yearly" as const,
      priority: 0.3,
    },
    ...postUrls,
  ];
}
