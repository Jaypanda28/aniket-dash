import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { revalidatePublicSite } from "@/lib/cms";
import { mutateDatabase } from "@/lib/db";
import type { Publication } from "@/lib/types";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await requireAdminApi();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const body = (await request.json()) as Partial<Publication>;

  const updated = await mutateDatabase((db) => {
    const idx = db.publications.findIndex((p) => p.id === id);
    if (idx === -1) return null;
    db.publications[idx] = { ...db.publications[idx], ...body, id };
    return db.publications[idx];
  });

  if (!updated) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  revalidatePublicSite();
  return NextResponse.json({ publication: updated });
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
    const before = db.publications.length;
    db.publications = db.publications.filter((p) => p.id !== id);
    return db.publications.length < before;
  });

  if (!removed) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  revalidatePublicSite();
  return NextResponse.json({ deleted: true });
}
