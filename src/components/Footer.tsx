import React from "react";
import Link from "next/link";
import { Building2, Lock, Mail, Phone, ShieldAlert } from "lucide-react";
import type { DoctorProfile, SiteContent } from "@/lib/types";
import { BrandMark } from "./BrandMark";

export function Footer({
  profile,
  siteContent,
}: {
  profile: DoctorProfile;
  siteContent: SiteContent;
}) {
  return (
    <footer className="bg-[#102541] text-[#EAF3FC] border-t-2 border-[#D6AA46]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#D6AA46]/25">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3.5">
              <BrandMark className="h-12 w-12" />
              <div>
                <h3 className="font-serif-display text-xl font-semibold text-white tracking-wide">
                  {profile.fullName}
                </h3>
                <p className="text-xs font-semibold tracking-wider text-[#E9C66F]">
                  {profile.qualifications}
                </p>
                <p className="text-xs text-[#EAF3FC]/75">
                  {profile.currentPosition} • {profile.institution}
                </p>
              </div>
            </div>
            <p className="text-sm text-[#EAF3FC]/80 leading-relaxed max-w-xl">
              {siteContent.footerDescription}
            </p>
            <div className="inline-flex items-start gap-2.5 rounded-xl bg-[#142D50] border border-[#D6AA46]/30 px-4 py-3 text-xs text-[#EAF3FC]/85 max-w-xl">
              <ShieldAlert className="w-4 h-4 text-[#E9C66F] shrink-0 mt-0.5" />
              <span>
                Educational &amp; professional portfolio only. Not intended for
                medical emergencies; in acute crisis, contact local emergency
                hospital services immediately.
              </span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E9C66F] mb-4">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/#about"
                  className="text-[#EAF3FC]/80 hover:text-[#E9C66F] transition"
                >
                  About Dr. Aniket Dash
                </Link>
              </li>
              <li>
                <Link
                  href="/#expertise"
                  className="text-[#EAF3FC]/80 hover:text-[#E9C66F] transition"
                >
                  Areas of Professional Interest
                </Link>
              </li>
              <li>
                <Link
                  href="/publications"
                  className="text-[#EAF3FC]/80 hover:text-[#E9C66F] transition"
                >
                  Research &amp; Publications
                </Link>
              </li>
              <li>
                <Link
                  href="/knowledge-centre"
                  className="text-[#EAF3FC]/80 hover:text-[#E9C66F] transition"
                >
                  Mental Health Knowledge Centre
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="text-[#EAF3FC]/80 hover:text-[#E9C66F] transition"
                >
                  Gallery &amp; Academic Moments
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-[#EAF3FC]/80 hover:text-[#E9C66F] transition"
                >
                  Contact &amp; Appointment Enquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* Affiliation & Legal */}
          <div className="space-y-5">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E9C66F] mb-4">
                Institutional &amp; Contact
              </h4>
              <ul className="space-y-3 text-sm text-[#EAF3FC]/80">
                <li className="flex items-start gap-2.5">
                  <Building2 className="w-4 h-4 text-[#D6AA46] shrink-0 mt-0.5" />
                  <span>{profile.consultationLocation}</span>
                </li>
                {profile.email && (
                  <li className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-[#D6AA46] shrink-0" />
                    <a
                      href={`mailto:${profile.email}`}
                      className="hover:text-[#E9C66F] transition"
                    >
                      {profile.email}
                    </a>
                  </li>
                )}
                {profile.phone && (
                  <li className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[#D6AA46] shrink-0" />
                    <span>{profile.phone}</span>
                  </li>
                )}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E9C66F] mb-3">
                Governance &amp; Policies
              </h4>
              <ul className="space-y-2 text-xs text-[#EAF3FC]/75">
                <li>
                  <Link
                    href="/legal/privacy-policy"
                    className="hover:text-[#E9C66F] transition"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/legal/terms-and-conditions"
                    className="hover:text-[#E9C66F] transition"
                  >
                    Terms &amp; Conditions
                  </Link>
                </li>
                <li>
                  <Link
                    href="/legal/medical-disclaimer"
                    className="hover:text-[#E9C66F] transition"
                  >
                    Medical Disclaimer
                  </Link>
                </li>
                <li>
                  <Link
                    href="/admin"
                    className="inline-flex items-center gap-1.5 text-[#E9C66F]/85 hover:text-[#E9C66F] transition pt-1"
                  >
                    <Lock className="w-3 h-3" />
                    <span>Admin CMS Portal</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Developer Credit */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#EAF3FC]/65">
          <p>
            © 2026 {profile.fullName} (
            {profile.qualifications}). All rights reserved.
          </p>
          <p className="font-medium tracking-wide text-[#E9C66F]/90">
            Developed by{" "}
            <span className="font-semibold text-[#E9C66F]">
              JOVIX TECHNOLOGIES, BHUBANESWAR
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
