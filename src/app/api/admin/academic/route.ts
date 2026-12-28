import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { revalidatePublicSite } from "@/lib/cms";
import { mutateDatabase } from "@/lib/db";
import type { AcademicContribution } from "@/lib/types";

export async function PUT(request: NextRequest) {
  const session = await requireAdminApi();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as {
    academicContributions?: AcademicContribution[];
  };
  if (!Array.isArray(body.academicContributions)) {
    return NextResponse.json(
      { error: "academicContributions array is required." },
      { status: 400 }
    );
  }

  const updated = await mutateDatabase((db) => {
    db.academicContributions = body.academicContributions!;
    return db.academicContributions;
  });

  revalidatePublicSite();
  return NextResponse.json({ academicContributions: updated });
}
