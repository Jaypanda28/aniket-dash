import type { MetadataRoute } from "next";
import { getPublicCmsData } from "@/lib/cms";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const cms = await getPublicCmsData();
  const baseUrl = (
    cms.seo.canonicalBaseUrl || "https://draniketdash.in"
  ).replace(/\/$/, "");

  const staticRoutes = [
    "",
    "/publications",
    "/gallery",
    "/knowledge-centre",
    "/contact",
    "/legal/privacy-policy",
    "/legal/terms-and-conditions",
    "/legal/medical-disclaimer",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date("2026-12-28"),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const articleRoutes = cms.blogPosts.map((post) => ({
    url: `${baseUrl}/knowledge-centre/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...articleRoutes];
}
