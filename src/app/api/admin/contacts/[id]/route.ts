import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { mutateDatabase } from "@/lib/db";
import type { ContactEnquiry } from "@/lib/types";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await requireAdminApi();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const body = (await request.json()) as Partial<ContactEnquiry>;

  const updated = await mutateDatabase((db) => {
    const idx = db.contacts.findIndex((c) => c.id === id);
    if (idx === -1) return null;
    db.contacts[idx] = {
      ...db.contacts[idx],
      status: body.status ?? db.contacts[idx].status,
      adminNotes: body.adminNotes ?? db.contacts[idx].adminNotes,
    };
    return db.contacts[idx];
  });

  if (!updated) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ contact: updated });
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
  const deleted = await mutateDatabase((db) => {
    const before = db.contacts.length;
    db.contacts = db.contacts.filter((c) => c.id !== id);
    return db.contacts.length < before;
  });

  if (!deleted) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ deleted: true });
}
