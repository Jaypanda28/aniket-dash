import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { revalidatePublicSite } from "@/lib/cms";
import { mutateDatabase } from "@/lib/db";
import type { DoctorProfile } from "@/lib/types";

export async function PATCH(request: NextRequest) {
  const session = await requireAdminApi();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as Partial<DoctorProfile>;
  const updated = await mutateDatabase((db) => {
    db.profile = {
      ...db.profile,
      ...body,
      socialLinks: {
        ...db.profile.socialLinks,
        ...(body.socialLinks ?? {}),
      },
    };
    return db.profile;
  });

  revalidatePublicSite();
  return NextResponse.json({ profile: updated });
}
