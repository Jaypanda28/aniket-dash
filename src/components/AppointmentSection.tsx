"use client";

import React, { useState } from "react";
import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  Info,
  MessageCircle,
  SearchCheck,
  Send,
} from "lucide-react";
import type { AppointmentEnquiry, DoctorProfile, SiteContent } from "@/lib/types";
import { SectionHeader } from "./BrandMark";

interface TrackResult {
  trackingCode: string;
  patientName: string;
  preferredDate: string;
  preferredTime: string;
  consultationType: string;
  status: string;
  adminNotes: string;
  updatedAt: string;
}

export function AppointmentSection({
  profile,
  siteContent,
}: {
  profile: DoctorProfile;
  siteContent: SiteContent;
}) {
  const [tab, setTab] = useState<"request" | "track">("request");

  // Booking form state
  const [patientName, setPatientName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("Morning Preference");
  const [consultationType, setConsultationType] = useState<
    AppointmentEnquiry["consultationType"]
  >("In-Person Clinical Enquiry");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submittedRecord, setSubmittedRecord] = useState<{
    enquiry: AppointmentEnquiry;
    whatsappUrl: string | null;
  } | null>(null);

  // Tracking state
  const [trackCode, setTrackCode] = useState("");
  const [trackingLoading, setTrackingLoading] = useState(false);
  const [trackError, setTrackError] = useState("");
  const [trackResult, setTrackResult] = useState<TrackResult | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientName,
          phone,
          email,
          preferredDate,
          preferredTime,
          consultationType,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Could not submit your request.");
      } else {
        setSubmittedRecord({
          enquiry: data.enquiry,
          whatsappUrl: data.whatsappUrl,
        });
        setTrackCode(data.enquiry.trackingCode);
        setPatientName("");
        setPhone("");
        setEmail("");
        setPreferredDate("");
        setMessage("");
      }
    } catch {
      setErrorMsg("Network error while submitting appointment enquiry.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleTrack(e: React.FormEvent) {
    e.preventDefault();
    if (!trackCode.trim()) return;
    setTrackingLoading(true);
    setTrackError("");
    setTrackResult(null);

    try {
      const res = await fetch(
        `/api/appointments?code=${encodeURIComponent(trackCode.trim())}`
      );
      const data = await res.json();
      if (!res.ok) {
        setTrackError(data.error || "Tracking code not found.");
      } else {
        setTrackResult(data);
      }
    } catch {
      setTrackError("Unable to retrieve enquiry status.");
    } finally {
      setTrackingLoading(false);
    }
  }

  const cleanWa = profile.whatsappNumber.replace(/[^\d]/g, "");

  return (
    <section
      id="appointment"
      className="bg-gradient-to-br from-[#142D50] via-[#102541] to-[#0C1D35] py-20 sm:py-24 text-white relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-[#D6AA46]/10 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Patient & Academic Scheduling"
          title={siteContent.appointmentHeading}
          subtitle="Request an appointment or clinical consultation enquiry. Receive an instant tracking reference for transparent follow-up."
          dark
        />

        {/* Mode Switcher */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex rounded-full bg-[#0C1B30] p-1.5 border border-[#D6AA46]/35">
            <button
              type="button"
              onClick={() => setTab("request")}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold transition ${
                tab === "request"
                  ? "bg-[#D6AA46] text-[#102541]"
                  : "text-[#EAF3FC]/80 hover:text-white"
              }`}
            >
              <CalendarCheck className="w-3.5 h-3.5" />
              <span>Request Appointment</span>
            </button>
            <button
              type="button"
              onClick={() => setTab("track")}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold transition ${
                tab === "track"
                  ? "bg-[#D6AA46] text-[#102541]"
                  : "text-[#EAF3FC]/80 hover:text-white"
              }`}
            >
              <SearchCheck className="w-3.5 h-3.5" />
              <span>Track Enquiry Status</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Guidance Card */}
          <div className="lg:col-span-4 space-y-5">
            <div className="rounded-2xl bg-white/5 border border-[#D6AA46]/35 p-6 space-y-4">
              <div className="flex items-center gap-2.5 text-[#E9C66F] font-semibold text-sm">
                <Info className="w-4 h-4 shrink-0" />
                <span>Consultation Enquiry Notice</span>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-[#EAF3FC]/85">
                {siteContent.appointmentNotice}
              </p>
              <div className="pt-3 border-t border-white/10 text-xs text-[#EAF3FC]/75 space-y-1.5">
                <div className="font-semibold text-white">
                  Institutional Affiliation
                </div>
                <div>{profile.currentPosition}</div>
                <div>{profile.consultationLocation}</div>
              </div>
            </div>

            {cleanWa ? (
              <a
                href={`https://wa.me/${cleanWa}?text=${encodeURIComponent(
                  "Hello, I would like to enquire regarding a psychiatric consultation with Dr. Aniket Dash."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 w-full rounded-2xl bg-[#D6AA46] px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-[#102541] hover:bg-[#E9C66F] transition shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Appointment Desk</span>
              </a>
            ) : (
              <div className="rounded-2xl bg-white/5 border border-white/15 p-5 text-xs text-[#EAF3FC]/75 space-y-2">
                <div className="flex items-center gap-2 text-[#E9C66F] font-semibold">
                  <Clock className="w-4 h-4" />
                  <span>Direct Notification &amp; Tracking</span>
                </div>
                <p>
                  Every submitted request generates an instant{" "}
                  <span className="font-mono text-white">AD-YYYY-XXXX</span>{" "}
                  tracking ID and alerts the administrative portal immediately.
                </p>
              </div>
            )}
          </div>

          {/* Right Form or Tracker */}
          <div className="lg:col-span-8 rounded-3xl bg-white text-[#263B55] p-6 sm:p-8 shadow-2xl border border-[#D6AA46]/40">
            {tab === "request" ? (
              submittedRecord ? (
                <div className="py-6 text-center space-y-5">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#EAF3FC] text-[#142D50] border-2 border-[#D6AA46]">
                    <CheckCircle2 className="w-7 h-7 text-[#D6AA46]" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-serif-display text-2xl font-semibold text-[#142D50]">
                      Appointment Enquiry Logged
                    </h3>
                    <p className="text-sm text-[#64748B] max-w-md mx-auto">
                      Thank you,{" "}
                      <span className="font-semibold text-[#142D50]">
                        {submittedRecord.enquiry.patientName}
                      </span>
                      . Your request has been saved and queued for review.
                    </p>
                  </div>

                  <div className="inline-block rounded-2xl bg-[#EAF3FC] border border-[#D6AA46] px-6 py-4">
                    <div className="text-[11px] uppercase tracking-widest text-[#64748B] font-semibold">
                      Your Tracking Reference
                    </div>
                    <div className="font-mono text-2xl font-bold text-[#142D50] mt-1">
                      {submittedRecord.enquiry.trackingCode}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    {submittedRecord.whatsappUrl && (
                      <a
                        href={submittedRecord.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#142D50] px-5 py-2.5 text-xs font-semibold text-[#E9C66F] hover:bg-[#102541]"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Send Summary via WhatsApp</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setTab("track")}
                      className="inline-flex items-center gap-2 rounded-full border border-[#142D50] px-5 py-2.5 text-xs font-semibold text-[#142D50] hover:bg-[#F4F6F9]"
                    >
                      <SearchCheck className="w-4 h-4" />
                      <span>Track Status Now</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmittedRecord(null)}
                      className="text-xs font-semibold text-[#64748B] underline px-3 py-2"
                    >
                      Submit Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#142D50] mb-1.5">
                        Patient / Enquirer Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        placeholder="e.g., Subham Mohanty"
                        className="w-full rounded-xl border border-[#DCE4ED] bg-[#F4F6F9]/60 px-4 py-2.5 text-sm focus:bg-white focus:border-[#D6AA46] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#142D50] mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 9XXXXXXXXX"
                        className="w-full rounded-xl border border-[#DCE4ED] bg-[#F4F6F9]/60 px-4 py-2.5 text-sm focus:bg-white focus:border-[#D6AA46] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#142D50] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full rounded-xl border border-[#DCE4ED] bg-[#F4F6F9]/60 px-4 py-2.5 text-sm focus:bg-white focus:border-[#D6AA46] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#142D50] mb-1.5">
                        Consultation Type *
                      </label>
                      <select
                        value={consultationType}
                        onChange={(e) =>
                          setConsultationType(
                            e.target
                              .value as AppointmentEnquiry["consultationType"]
                          )
                        }
                        className="w-full rounded-xl border border-[#DCE4ED] bg-[#F4F6F9]/60 px-4 py-2.5 text-sm focus:bg-white focus:border-[#D6AA46] focus:outline-none"
                      >
                        <option value="In-Person Clinical Enquiry">
                          In-Person Clinical Enquiry
                        </option>
                        <option value="Follow-Up Consultation Enquiry">
                          Follow-Up Consultation Enquiry
                        </option>
                        <option value="Substance Use & Recovery Enquiry">
                          Substance Use &amp; Recovery Enquiry
                        </option>
                        <option value="Academic / Teaching Correspondence">
                          Academic / Teaching Correspondence
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#142D50] mb-1.5">
                        Preferred Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full rounded-xl border border-[#DCE4ED] bg-[#F4F6F9]/60 px-4 py-2.5 text-sm focus:bg-white focus:border-[#D6AA46] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#142D50] mb-1.5">
                        Preferred Time Window *
                      </label>
                      <select
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="w-full rounded-xl border border-[#DCE4ED] bg-[#F4F6F9]/60 px-4 py-2.5 text-sm focus:bg-white focus:border-[#D6AA46] focus:outline-none"
                      >
                        <option value="Morning Preference">
                          Morning Preference
                        </option>
                        <option value="Afternoon Preference">
                          Afternoon Preference
                        </option>
                        <option value="Evening Preference">
                          Evening Preference
                        </option>
                        <option value="Flexible / Any Available">
                          Flexible / Any Available
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#142D50] mb-1.5">
                      Optional Note / Reason for Enquiry
                    </label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Brief context (please avoid sharing sensitive emergency medical records here)..."
                      className="w-full rounded-xl border border-[#DCE4ED] bg-[#F4F6F9]/60 px-4 py-2.5 text-sm focus:bg-white focus:border-[#D6AA46] focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-medium text-red-700"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#142D50] border-2 border-[#D6AA46] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#102541] disabled:opacity-60 transition"
                  >
                    <Send className="w-4 h-4 text-[#E9C66F]" />
                    <span>
                      {submitting
                        ? "Submitting Enquiry..."
                        : "Submit Appointment Enquiry"}
                    </span>
                  </button>
                </form>
              )
            ) : (
              <div className="space-y-6">
                <form
                  onSubmit={handleTrack}
                  className="flex flex-col sm:flex-row gap-3"
                >
                  <input
                    type="text"
                    required
                    value={trackCode}
                    onChange={(e) => setTrackCode(e.target.value)}
                    placeholder="Enter Tracking Code (e.g., AD-2026-4821)"
                    className="flex-1 rounded-xl border border-[#DCE4ED] bg-[#F4F6F9]/60 px-4 py-3 text-sm font-mono uppercase focus:bg-white focus:border-[#D6AA46] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={trackingLoading}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#142D50] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#E9C66F] hover:bg-[#102541]"
                  >
                    <SearchCheck className="w-4 h-4" />
                    <span>
                      {trackingLoading ? "Checking..." : "Check Status"}
                    </span>
                  </button>
                </form>

                {trackError && (
                  <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs font-medium text-amber-800">
                    {trackError}
                  </div>
                )}

                {trackResult && (
                  <div className="rounded-2xl bg-[#EAF3FC] border border-[#D6AA46]/60 p-6 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-sm font-bold text-[#142D50]">
                        {trackResult.trackingCode}
                      </span>
                      <span className="rounded-full bg-[#142D50] px-3.5 py-1 text-xs font-semibold text-[#E9C66F]">
                        {trackResult.status}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#263B55]">
                      <div>
                        <span className="text-[#64748B]">Enquirer: </span>
                        <strong>{trackResult.patientName}</strong>
                      </div>
                      <div>
                        <span className="text-[#64748B]">Type: </span>
                        <strong>{trackResult.consultationType}</strong>
                      </div>
                      <div>
                        <span className="text-[#64748B]">Preferred Date: </span>
                        <strong>{trackResult.preferredDate}</strong>
                      </div>
                      <div>
                        <span className="text-[#64748B]">Time Window: </span>
                        <strong>{trackResult.preferredTime}</strong>
                      </div>
                    </div>
                    {trackResult.adminNotes && (
                      <div className="rounded-xl bg-white p-3.5 text-xs text-[#142D50] border border-[#DCE4ED]">
                        <strong>Office Note: </strong>
                        {trackResult.adminNotes}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
