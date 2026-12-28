import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { revalidatePublicSite } from "@/lib/cms";
import { mutateDatabase } from "@/lib/db";
import type { ExpertiseArea } from "@/lib/types";

export async function PUT(request: NextRequest) {
  const session = await requireAdminApi();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as { expertise?: ExpertiseArea[] };
  if (!Array.isArray(body.expertise)) {
    return NextResponse.json(
      { error: "expertise array is required." },
      { status: 400 }
    );
  }

  const updated = await mutateDatabase((db) => {
    db.expertise = body.expertise!;
    return db.expertise;
  });

  revalidatePublicSite();
  return NextResponse.json({ expertise: updated });
}
