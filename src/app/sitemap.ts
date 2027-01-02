import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog";
import { allCases } from "@/lib/case-studies";
import { portfolioFolders } from "@/lib/portfolio";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // The day the main pages last changed. Update it with the content, so search engines can trust it.
  const lastModified = new Date("2027-01-02");
  return [
    {
      url: siteConfig.url,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/book`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${siteConfig.url}/blogs`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...blogPosts
      .filter((post) => !post.noindex)
      .map((post) => ({
      url: `${siteConfig.url}/blogs/${post.slug}`,
      lastModified: new Date(post.updatedAt),
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
    {
      url: `${siteConfig.url}/services`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/systems`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/who-i-help`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/constraints`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteConfig.url}/portfolio`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    ...allCases.map(({ slug }) => ({
      url: `${siteConfig.url}/case-studies/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...["privacy", "terms", "disclaimer"].map((page) => ({
      url: `${siteConfig.url}/${page}`,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
    ...portfolioFolders
      .filter((folder) => folder.index !== false)
      .map((folder) => ({
      url: `${siteConfig.url}/portfolio/${folder.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
