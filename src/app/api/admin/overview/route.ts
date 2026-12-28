import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { readDatabase } from "@/lib/db";

export async function GET() {
  const session = await requireAdminApi();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = await readDatabase();
  return NextResponse.json(db);
}
