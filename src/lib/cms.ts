import { cacheTag, revalidatePath, revalidateTag } from "next/cache";
import { readDatabase } from "./db";
import type { CmsDatabase } from "./types";

export async function getPublicCmsData(): Promise<
  Omit<CmsDatabase, "appointments" | "contacts">
> {
  "use cache";
  cacheTag("site-data");

  const db = await readDatabase();
  return {
    profile: db.profile,
    expertise: [...db.expertise].sort((a, b) => a.sortOrder - b.sortOrder),
    education: [...db.education].sort((a, b) => a.sortOrder - b.sortOrder),
    experience: [...db.experience].sort((a, b) => a.sortOrder - b.sortOrder),
    publications: [...db.publications].sort(
      (a, b) => b.year - a.year || a.sortOrder - b.sortOrder
    ),
    academicContributions: [...db.academicContributions].sort(
      (a, b) => a.sortOrder - b.sortOrder
    ),
    gallery: [...db.gallery].sort((a, b) => a.sortOrder - b.sortOrder),
    blogPosts: [...db.blogPosts]
      .filter((post) => post.reviewedAndApproved)
      .sort(
        (a, b) =>
          new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      ),
    seo: db.seo,
    siteContent: db.siteContent,
  };
}

export function revalidatePublicSite(): void {
  revalidateTag("site-data", { expire: 0 });
  revalidatePath("/");
  revalidatePath("/publications");
  revalidatePath("/knowledge-centre");
  revalidatePath("/gallery");
  revalidatePath("/contact");
  revalidatePath("/sitemap.xml");
}
