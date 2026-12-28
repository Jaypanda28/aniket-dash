import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { revalidatePublicSite } from "@/lib/cms";
import { mutateDatabase } from "@/lib/db";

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
    const before = db.gallery.length;
    db.gallery = db.gallery.filter((item) => item.id !== id);
    return db.gallery.length < before;
  });

  if (!removed) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  revalidatePublicSite();
  return NextResponse.json({ deleted: true });
}
