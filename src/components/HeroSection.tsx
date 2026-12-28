"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CalendarCheck,
  ExternalLink,
  Quote,
} from "lucide-react";
import type { DoctorProfile, SiteContent } from "@/lib/types";

export function HeroSection({
  profile,
  siteContent,
}: {
  profile: DoctorProfile;
  siteContent: SiteContent;
}) {
  const socials = [
    { label: "ORCID", url: profile.socialLinks.orcid },
    { label: "Google Scholar", url: profile.socialLinks.googleScholar },
    { label: "ResearchGate", url: profile.socialLinks.researchGate },
    { label: "LinkedIn", url: profile.socialLinks.linkedin },
  ].filter((s) => Boolean(s.url && s.url.trim().length > 0));

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#EAF3FC] pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28 border-b border-[#DCE4ED]"
    >
      {/* Subtle Medical Abstract & White Curved Decorative Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-32 -left-24 h-[520px] w-[520px] rounded-full bg-gradient-to-br from-white/85 via-white/40 to-transparent blur-2xl" />
        <div className="absolute top-1/4 right-0 h-[620px] w-[620px] translate-x-1/4 rounded-full bg-gradient-to-bl from-white/90 via-[#DCEBFB]/70 to-transparent" />
        <svg
          className="absolute bottom-0 left-0 w-full h-28 sm:h-40 text-white"
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          <path d="M0,96 C320,168 620,24 1020,88 C1220,120 1350,118 1440,84 L1440,160 L0,160 Z" />
        </svg>
        {/* Subtle Gold Geometric Hairline Arc */}
        <svg
          className="absolute top-24 right-8 w-80 h-80 opacity-20 hidden lg:block"
          viewBox="0 0 320 320"
          fill="none"
        >
          <circle
            cx="160"
            cy="160"
            r="145"
            stroke="#142D50"
            strokeWidth="1"
            strokeDasharray="6 8"
          />
          <circle cx="160" cy="160" r="110" stroke="#D6AA46" strokeWidth="1.5" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT SIDE — PROFESSIONAL INFORMATION */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Small Premium Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-white/95 border border-[#D6AA46]/60 px-4 py-1.5 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#D6AA46]" />
              <span className="text-[11px] font-semibold tracking-[0.18em] text-[#142D50] uppercase">
                {profile.heroBadge}
              </span>
            </div>

            {/* Doctor Name, Designation & Qualifications */}
            <div className="space-y-2.5">
              <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-[3.55rem] font-bold tracking-tight text-[#142D50] leading-[1.08] uppercase">
                {profile.fullName}
              </h1>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <p className="text-lg sm:text-xl font-semibold text-[#263B55]">
                  {profile.designation}
                </p>
                <span className="inline-flex items-center rounded-full bg-[#142D50] px-3.5 py-1 text-xs font-semibold tracking-wider text-[#E9C66F]">
                  {profile.qualifications}
                </span>
              </div>
            </div>

            {/* White Quotation Card with Gold Quotation Marks */}
            <div className="relative rounded-2xl bg-white p-6 sm:p-7 border border-[#DCE4ED] luxury-card-shadow">
              <div className="absolute -top-3.5 left-6 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#D6AA46] to-[#E9C66F] text-[#102541] shadow-md">
                <Quote className="w-4 h-4 fill-current" />
              </div>
              <p className="text-sm sm:text-base text-[#263B55] leading-relaxed pt-1">
                &ldquo;{profile.heroQuote}&rdquo;
              </p>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/#appointment"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#142D50] border-2 border-[#D6AA46] px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white shadow-[0_14px_30px_-10px_rgba(20,45,80,0.45)] hover:bg-[#102541] transition-all"
              >
                <CalendarCheck className="w-4 h-4 text-[#E9C66F]" />
                <span>{siteContent.heroPrimaryCta}</span>
                <ArrowRight className="w-4 h-4 text-[#E9C66F] transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/#expertise"
                className="inline-flex items-center gap-2 rounded-full bg-white border border-[#142D50]/25 px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#142D50] shadow-sm hover:border-[#D6AA46] hover:bg-[#F4F6F9] transition-all"
              >
                <BookOpen className="w-4 h-4 text-[#D6AA46]" />
                <span>{siteContent.heroSecondaryCta}</span>
              </Link>
            </div>

            {/* Professional Affiliation Card */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-white/95 border border-[#D6AA46]/45 p-4 sm:p-5 shadow-sm">
              <div className="flex items-start sm:items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#142D50] text-[#E9C66F]">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#D6AA46]">
                    {profile.currentPosition}
                  </div>
                  <div className="text-sm sm:text-base font-semibold text-[#142D50]">
                    {profile.institution}
                  </div>
                </div>
              </div>

              {socials.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  {socials.map((item) => (
                    <a
                      key={item.label}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-[#EAF3FC] px-3 py-1.5 text-xs font-semibold text-[#142D50] hover:bg-[#D6AA46]/20 transition"
                    >
                      <span>{item.label}</span>
                      <ExternalLink className="w-3 h-3 text-[#D6AA46]" />
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Subtle Professional Tagline */}
            <p className="font-editorial italic text-lg sm:text-xl text-[#142D50]/90 pl-3 border-l-2 border-[#D6AA46]">
              &ldquo;{profile.tagline}&rdquo;
            </p>
          </motion.div>

          {/* RIGHT SIDE — GENUINE DOCTOR PHOTOGRAPH */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.72, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-[430px]">
              {/* Soft Ambient Navy & Gold Aura */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[3rem] bg-gradient-to-tr from-[#142D50]/15 via-[#D6AA46]/20 to-white/70 blur-xl"
              />

              {/* Curved Royal Gold Outer Arc Separator */}
              <div
                aria-hidden="true"
                className="absolute -top-3 -right-3 -bottom-3 -left-3 rounded-[48%_52%_45%_55%/46%_44%_56%_54%] border-2 border-[#D6AA46] pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute top-3 -right-5 -bottom-5 left-4 rounded-[52%_48%_55%_45%/54%_46%_54%_46%] border border-[#142D50]/25 pointer-events-none"
              />

              {/* Organically Curved Image Mask with Genuine Portrait */}
              <div className="relative aspect-[4/4.7] w-full overflow-hidden rounded-[46%_54%_44%_56%/44%_46%_54%_56%] border-4 border-white bg-white shadow-[0_28px_60px_-20px_rgba(16,37,65,0.38)]">
                <Image
                  src={profile.heroImageUrl}
                  alt={`${profile.fullName}, ${profile.qualifications} — ${profile.currentPosition}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 430px"
                  className="object-cover object-top"
                />
              </div>

              {/* Floating Academic Credential Pill */}
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#102541] border border-[#D6AA46] px-5 py-2.5 shadow-xl flex items-center gap-2.5">
                <Award className="w-4 h-4 text-[#E9C66F]" />
                <span className="text-xs font-semibold tracking-wider text-white">
                  {profile.qualifications} • Psychiatry Faculty
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
