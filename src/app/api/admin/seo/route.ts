import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { revalidatePublicSite } from "@/lib/cms";
import { mutateDatabase } from "@/lib/db";
import type { SeoSettings } from "@/lib/types";

export async function PATCH(request: NextRequest) {
  const session = await requireAdminApi();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as Partial<SeoSettings>;
  const updated = await mutateDatabase((db) => {
    db.seo = { ...db.seo, ...body };
    return db.seo;
  });

  revalidatePublicSite();
  return NextResponse.json({ seo: updated });
}
