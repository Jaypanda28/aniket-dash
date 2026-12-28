import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { generateTrackingCode, mutateDatabase, readDatabase } from "@/lib/db";
import type { AppointmentEnquiry } from "@/lib/types";

const VALID_TYPES: AppointmentEnquiry["consultationType"][] = [
  "In-Person Clinical Enquiry",
  "Follow-Up Consultation Enquiry",
  "Academic / Teaching Correspondence",
  "Substance Use & Recovery Enquiry",
];

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code")?.trim().toUpperCase();
  if (!code) {
    return NextResponse.json(
      { error: "Tracking code is required." },
      { status: 400 }
    );
  }

  const db = await readDatabase();
  const match = db.appointments.find(
    (item) => item.trackingCode.toUpperCase() === code
  );

  if (!match) {
    return NextResponse.json(
      { error: "No appointment enquiry found for that tracking reference." },
      { status: 404 }
    );
  }

  // Return non-sensitive status fields for public tracking lookup
  return NextResponse.json({
    trackingCode: match.trackingCode,
    patientName: match.patientName,
    preferredDate: match.preferredDate,
    preferredTime: match.preferredTime,
    consultationType: match.consultationType,
    status: match.status,
    adminNotes: match.adminNotes,
    updatedAt: match.updatedAt,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<AppointmentEnquiry>;
    const patientName = body.patientName?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const preferredDate = body.preferredDate?.trim() ?? "";
    const preferredTime = body.preferredTime?.trim() ?? "";
    const consultationType = body.consultationType;
    const message = body.message?.trim() ?? "";

    if (!patientName || patientName.length < 2) {
      return NextResponse.json(
        { error: "Please enter the patient or enquirer full name." },
        { status: 400 }
      );
    }
    if (!phone || !/^[+\d\s()-]{7,20}$/.test(phone)) {
      return NextResponse.json(
        { error: "Please provide a valid phone number." },
        { status: 400 }
      );
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }
    if (!preferredDate || !preferredTime) {
      return NextResponse.json(
        { error: "Please select both preferred date and preferred time window." },
        { status: 400 }
      );
    }
    if (!consultationType || !VALID_TYPES.includes(consultationType)) {
      return NextResponse.json(
        { error: "Please choose a valid consultation enquiry type." },
        { status: 400 }
      );
    }

    const now = new Date().toISOString();
    const record: AppointmentEnquiry = {
      id: crypto.randomUUID(),
      trackingCode: generateTrackingCode(),
      patientName,
      phone,
      email,
      preferredDate,
      preferredTime,
      consultationType,
      message,
      status: "Pending Review",
      adminNotes: "",
      createdAt: now,
      updatedAt: now,
    };

    const whatsappNumber = await mutateDatabase((db) => {
      while (
        db.appointments.some((a) => a.trackingCode === record.trackingCode)
      ) {
        record.trackingCode = generateTrackingCode();
      }
      db.appointments.unshift(record);
      return db.profile.whatsappNumber;
    });

    const cleanWa = whatsappNumber.replace(/[^\d]/g, "");
    const waText = encodeURIComponent(
      `Hello, I have submitted an appointment enquiry (${record.trackingCode}) for Dr. Aniket Dash.\nName: ${record.patientName}\nPreferred Date: ${record.preferredDate} (${record.preferredTime})\nType: ${record.consultationType}`
    );

    return NextResponse.json(
      {
        enquiry: record,
        adminNotificationQueued: true,
        whatsappUrl: cleanWa ? `https://wa.me/${cleanWa}?text=${waText}` : null,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to submit appointment enquiry." },
      { status: 500 }
    );
  }
}
