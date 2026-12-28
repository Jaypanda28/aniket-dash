import type { MetadataRoute } from "next";
import { getPublicCmsData } from "@/lib/cms";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const cms = await getPublicCmsData();
  const baseUrl = (
    cms.seo.canonicalBaseUrl || "https://draniketdash.in"
  ).replace(/\/$/, "");

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api/admin"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
