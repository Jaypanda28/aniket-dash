import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { getPublicCmsData, revalidatePublicSite } from "@/lib/cms";
import { mutateDatabase } from "@/lib/db";
import type { Publication } from "@/lib/types";

export async function GET() {
  const data = await getPublicCmsData();
  return NextResponse.json({ publications: data.publications });
}

export async function POST(request: NextRequest) {
  const session = await requireAdminApi();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<Publication>;
    if (!body.title?.trim() || !body.authors?.trim() || !body.journal?.trim()) {
      return NextResponse.json(
        { error: "Title, authors, and journal are required." },
        { status: 400 }
      );
    }

    const item: Publication = {
      id: crypto.randomUUID(),
      title: body.title.trim(),
      authors: body.authors.trim(),
      journal: body.journal.trim(),
      year: Number(body.year) || new Date().getFullYear(),
      volumeIssue: body.volumeIssue?.trim() ?? "",
      doi: body.doi?.trim() ?? "",
      externalUrl: body.externalUrl?.trim() ?? "",
      pdfUrl: body.pdfUrl?.trim() ?? "",
      abstract: body.abstract?.trim() ?? "",
      category: body.category?.trim() || "Clinical Psychiatry",
      verified: body.verified ?? true,
      sortOrder: Number(body.sortOrder) || 1,
    };

    await mutateDatabase((db) => {
      db.publications.unshift(item);
    });
    revalidatePublicSite();
    return NextResponse.json({ publication: item }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to add publication." },
      { status: 500 }
    );
  }
}
