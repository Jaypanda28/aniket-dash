import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { getPublicCmsData, revalidatePublicSite } from "@/lib/cms";
import { mutateDatabase } from "@/lib/db";
import type { BlogPost } from "@/lib/types";

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export async function GET() {
  const data = await getPublicCmsData();
  return NextResponse.json({ posts: data.blogPosts });
}

export async function POST(request: NextRequest) {
  const session = await requireAdminApi();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<BlogPost>;
    if (!body.title?.trim() || !body.category || !body.excerpt?.trim()) {
      return NextResponse.json(
        { error: "Title, category, and excerpt are required." },
        { status: 400 }
      );
    }

    const baseSlug = slugify(body.slug || body.title);
    const post: BlogPost = {
      id: crypto.randomUUID(),
      slug: baseSlug || `article-${Date.now()}`,
      title: body.title.trim(),
      category: body.category,
      excerpt: body.excerpt.trim(),
      content: Array.isArray(body.content) && body.content.length > 0
        ? body.content
        : [body.excerpt.trim()],
      coverImage:
        body.coverImage?.trim() || "/images/art/mental-wellbeing-editorial.svg",
      authorName: body.authorName?.trim() || "Dr. Aniket Dash",
      authorRole:
        body.authorRole?.trim() ||
        "Assistant Professor (Regular), Psychiatry — SCB Medical College & Hospital",
      readingTimeMinutes: Number(body.readingTimeMinutes) || 4,
      publishedAt:
        body.publishedAt?.trim() || new Date().toISOString().slice(0, 10),
      featured: Boolean(body.featured),
      reviewedAndApproved: body.reviewedAndApproved ?? true,
      medicalReferences: Array.isArray(body.medicalReferences)
        ? body.medicalReferences
        : [],
      tags: Array.isArray(body.tags) ? body.tags : [],
    };

    await mutateDatabase((db) => {
      if (db.blogPosts.some((p) => p.slug === post.slug)) {
        post.slug = `${post.slug}-${Date.now().toString().slice(-4)}`;
      }
      db.blogPosts.unshift(post);
    });
    revalidatePublicSite();
    return NextResponse.json({ post }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to create article." },
      { status: 500 }
    );
  }
}
