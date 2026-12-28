import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { revalidatePublicSite } from "@/lib/cms";
import { mutateDatabase } from "@/lib/db";
import type { EducationItem } from "@/lib/types";

export async function PUT(request: NextRequest) {
  const session = await requireAdminApi();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as { education?: EducationItem[] };
  if (!Array.isArray(body.education)) {
    return NextResponse.json(
      { error: "education array is required." },
      { status: 400 }
    );
  }

  const updated = await mutateDatabase((db) => {
    db.education = body.education!;
    return db.education;
  });

  revalidatePublicSite();
  return NextResponse.json({ education: updated });
}
