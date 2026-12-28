import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { getPublicCmsData, revalidatePublicSite } from "@/lib/cms";
import { mutateDatabase } from "@/lib/db";
import type { GalleryItem } from "@/lib/types";

export async function GET() {
  const data = await getPublicCmsData();
  return NextResponse.json({ gallery: data.gallery });
}

export async function POST(request: NextRequest) {
  const session = await requireAdminApi();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<GalleryItem>;
    if (!body.title?.trim() || !body.category || !body.imageUrl?.trim()) {
      return NextResponse.json(
        { error: "Title, category, and image URL are required." },
        { status: 400 }
      );
    }

    const item: GalleryItem = {
      id: crypto.randomUUID(),
      title: body.title.trim(),
      category: body.category,
      caption: body.caption?.trim() ?? "",
      imageUrl: body.imageUrl.trim(),
      dateLabel: body.dateLabel?.trim() || "Portfolio Archive",
      location: body.location?.trim() || "Odisha",
      isGenuinePhoto: Boolean(body.isGenuinePhoto),
      sortOrder: Number(body.sortOrder) || 1,
    };

    await mutateDatabase((db) => {
      db.gallery.push(item);
    });
    revalidatePublicSite();
    return NextResponse.json({ item }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to add gallery item." },
      { status: 500 }
    );
  }
}
