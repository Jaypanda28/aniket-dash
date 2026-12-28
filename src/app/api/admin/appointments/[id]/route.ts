import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { mutateDatabase } from "@/lib/db";
import type { AppointmentEnquiry } from "@/lib/types";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await requireAdminApi();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const body = (await request.json()) as Partial<AppointmentEnquiry>;

  const updated = await mutateDatabase((db) => {
    const idx = db.appointments.findIndex((a) => a.id === id);
    if (idx === -1) return null;
    db.appointments[idx] = {
      ...db.appointments[idx],
      status: body.status ?? db.appointments[idx].status,
      adminNotes: body.adminNotes ?? db.appointments[idx].adminNotes,
      updatedAt: new Date().toISOString(),
    };
    return db.appointments[idx];
  });

  if (!updated) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ appointment: updated });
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
    const before = db.appointments.length;
    db.appointments = db.appointments.filter((a) => a.id !== id);
    return db.appointments.length < before;
  });

  if (!deleted) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ deleted: true });
}
