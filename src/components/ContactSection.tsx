"use client";

import React, { useState } from "react";
import {
  Award,
  Building2,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import type { DoctorProfile, SiteContent } from "@/lib/types";
import { SectionHeader } from "./BrandMark";

export function ContactSection({
  profile,
  siteContent,
}: {
  profile: DoctorProfile;
  siteContent: SiteContent;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("General / Academic Enquiry");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const socials = [
    { label: "ORCID", url: profile.socialLinks.orcid },
    { label: "Google Scholar", url: profile.socialLinks.googleScholar },
    { label: "ResearchGate", url: profile.socialLinks.researchGate },
    { label: "LinkedIn", url: profile.socialLinks.linkedin },
  ].filter((s) => Boolean(s.url && s.url.trim().length > 0));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, subject, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to send message.");
      } else {
        setSent(true);
        setName("");
        setPhone("");
        setEmail("");
        setMessage("");
      }
    } catch {
      setError("Network error while sending message.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="bg-white py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Correspondence & Institutional Office"
          title={siteContent.contactHeading}
          subtitle="Connect for academic collaborations, medical education correspondence, or clinical portfolio enquiries."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left Column — Verified Profile & Institutional Affiliation */}
          <div className="lg:col-span-5 rounded-3xl bg-[#EAF3FC] border border-[#DCE4ED] p-7 sm:p-9 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D6AA46] mb-1">
                  Professional Identity
                </div>
                <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#142D50]">
                  {profile.fullName}
                </h3>
                <p className="text-sm font-semibold text-[#263B55] mt-1">
                  {profile.qualifications}
                </p>
                <p className="text-sm text-[#64748B] mt-0.5">
                  {profile.designation}
                </p>
              </div>

              <div className="h-px w-full gold-hairline" />

              <div className="space-y-4 text-sm text-[#263B55]">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#142D50] text-[#E9C66F]">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                      Current Position
                    </div>
                    <div className="font-semibold text-[#142D50]">
                      {profile.currentPosition}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#142D50] text-[#E9C66F]">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                      Institutional Affiliation
                    </div>
                    <div className="font-semibold text-[#142D50]">
                      {profile.institution}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#142D50] text-[#E9C66F]">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                      Department &amp; Campus
                    </div>
                    <div>{profile.consultationLocation}</div>
                  </div>
                </div>

                {profile.email && (
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#142D50] text-[#E9C66F]">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                        Verified Email
                      </div>
                      <a
                        href={`mailto:${profile.email}`}
                        className="font-medium text-[#142D50] hover:underline"
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>
                )}

                {profile.phone && (
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#142D50] text-[#E9C66F]">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                        Verified Phone
                      </div>
                      <div className="font-medium text-[#142D50]">
                        {profile.phone}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {socials.length > 0 && (
              <div className="pt-4 border-t border-[#DCE4ED]">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-2.5">
                  Academic &amp; Professional Profiles
                </div>
                <div className="flex flex-wrap gap-2">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#DCE4ED] px-3.5 py-1.5 text-xs font-semibold text-[#142D50] hover:border-[#D6AA46]"
                    >
                      <span>{s.label}</span>
                      <ExternalLink className="w-3 h-3 text-[#D6AA46]" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column — Contact Enquiry Form */}
          <div className="lg:col-span-7 rounded-3xl bg-[#F4F6F9] border border-[#DCE4ED] p-7 sm:p-9 luxury-card-shadow">
            {sent ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white border-2 border-[#D6AA46] text-[#D6AA46]">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="font-serif-display text-2xl font-semibold text-[#142D50]">
                  Message Received
                </h3>
                <p className="text-sm text-[#64748B] max-w-md">
                  Your message has been securely logged in the administrative
                  portal for Dr. Aniket Dash&apos;s review.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="rounded-full bg-[#142D50] px-6 py-2.5 text-xs font-semibold text-[#E9C66F]"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h3 className="font-serif-display text-2xl font-semibold text-[#142D50]">
                    Direct Enquiry Form
                  </h3>
                  <p className="text-xs sm:text-sm text-[#64748B] mt-1">
                    For academic invitations, research correspondence, or general
                    enquiries.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#142D50] mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full rounded-xl bg-white border border-[#DCE4ED] px-4 py-2.5 text-sm focus:border-[#D6AA46] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#142D50] mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 9XXXXXXXXX"
                      className="w-full rounded-xl bg-white border border-[#DCE4ED] px-4 py-2.5 text-sm focus:border-[#D6AA46] focus:outline-none"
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
                      placeholder="you@example.com"
                      className="w-full rounded-xl bg-white border border-[#DCE4ED] px-4 py-2.5 text-sm focus:border-[#D6AA46] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#142D50] mb-1.5">
                      Subject *
                    </label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full rounded-xl bg-white border border-[#DCE4ED] px-4 py-2.5 text-sm focus:border-[#D6AA46] focus:outline-none"
                    >
                      <option value="General / Academic Enquiry">
                        General / Academic Enquiry
                      </option>
                      <option value="Research Collaboration">
                        Research Collaboration
                      </option>
                      <option value="Medical Conference / Lecture Invitation">
                        Medical Conference / Lecture Invitation
                      </option>
                      <option value="Consultation Enquiry">
                        Consultation Enquiry
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#142D50] mb-1.5">
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your enquiry..."
                    className="w-full rounded-xl bg-white border border-[#DCE4ED] px-4 py-2.5 text-sm focus:border-[#D6AA46] focus:outline-none"
                  />
                </div>

                {error && (
                  <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-medium text-red-700">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-full bg-[#142D50] border-2 border-[#D6AA46] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#102541] disabled:opacity-60 transition"
                >
                  <Send className="w-4 h-4 text-[#E9C66F]" />
                  <span>{submitting ? "Sending..." : "Send Message"}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
