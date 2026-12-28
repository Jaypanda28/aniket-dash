import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { mutateDatabase, readDatabase } from "@/lib/db";
import type { ContactEnquiry } from "@/lib/types";

export async function GET() {
  const session = await requireAdminApi();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const db = await readDatabase();
  return NextResponse.json({ contacts: db.contacts });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<ContactEnquiry>;
    const name = body.name?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const subject = body.subject?.trim() || "General Enquiry";
    const message = body.message?.trim() ?? "";

    if (!name || name.length < 2) {
      return NextResponse.json(
        { error: "Please provide your name." },
        { status: 400 }
      );
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }
    if (!message || message.length < 10) {
      return NextResponse.json(
        { error: "Please include a message of at least 10 characters." },
        { status: 400 }
      );
    }

    const record: ContactEnquiry = {
      id: crypto.randomUUID(),
      name,
      phone,
      email,
      subject,
      message,
      status: "Unread",
      adminNotes: "",
      createdAt: new Date().toISOString(),
    };

    await mutateDatabase((db) => {
      db.contacts.unshift(record);
    });

    return NextResponse.json({ contact: record }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to submit contact enquiry." },
      { status: 500 }
    );
  }
}
