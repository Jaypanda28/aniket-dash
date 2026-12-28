import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { revalidatePublicSite } from "@/lib/cms";
import { mutateDatabase } from "@/lib/db";
import type { ExperienceItem } from "@/lib/types";

export async function PUT(request: NextRequest) {
  const session = await requireAdminApi();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as { experience?: ExperienceItem[] };
  if (!Array.isArray(body.experience)) {
    return NextResponse.json(
      { error: "experience array is required." },
      { status: 400 }
    );
  }

  const updated = await mutateDatabase((db) => {
    db.experience = body.experience!;
    return db.experience;
  });

  revalidatePublicSite();
  return NextResponse.json({ experience: updated });
}
