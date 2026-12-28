import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { revalidatePublicSite } from "@/lib/cms";
import { mutateDatabase } from "@/lib/db";
import type { BlogPost } from "@/lib/types";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await requireAdminApi();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const body = (await request.json()) as Partial<BlogPost>;

  const updated = await mutateDatabase((db) => {
    const idx = db.blogPosts.findIndex((p) => p.id === id);
    if (idx === -1) return null;
    db.blogPosts[idx] = { ...db.blogPosts[idx], ...body, id };
    return db.blogPosts[idx];
  });

  if (!updated) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  revalidatePublicSite();
  return NextResponse.json({ post: updated });
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await requireAdminApi();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const removed = await mutateDatabase((db) => {
    const before = db.blogPosts.length;
    db.blogPosts = db.blogPosts.filter((p) => p.id !== id);
    return db.blogPosts.length < before;
  });

  if (!removed) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  revalidatePublicSite();
  return NextResponse.json({ deleted: true });
}
