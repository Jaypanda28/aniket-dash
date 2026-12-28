import React from "react";
import Image from "next/image";
import { Award, BookOpen, HeartHandshake, Stethoscope } from "lucide-react";
import type { DoctorProfile, SiteContent } from "@/lib/types";
import { SectionHeader } from "./BrandMark";
import { FadeInSection } from "./MotionPrimitives";

export function AboutSection({
  profile,
  siteContent,
}: {
  profile: DoctorProfile;
  siteContent: SiteContent;
}) {
  return (
    <section id="about" className="bg-white py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Medical & Academic Biography"
          title={siteContent.aboutHeading}
          subtitle={siteContent.aboutSubheading}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Editorial Portrait */}
          <FadeInSection className="lg:col-span-5">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -top-4 -left-4 w-28 h-28 border-t-2 border-l-2 border-[#D6AA46] rounded-tl-3xl"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -right-4 w-28 h-28 border-b-2 border-r-2 border-[#142D50] rounded-br-3xl"
              />
              <div className="relative overflow-hidden rounded-3xl border border-[#DCE4ED] bg-[#EAF3FC] luxury-shadow aspect-[4/3.5]">
                <Image
                  src={profile.aboutImageUrl}
                  alt={`${profile.fullName} at his psychiatry consultation desk`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover object-center"
                />
              </div>

              {/* Highlight Current Designation Card */}
              <div className="mt-6 rounded-2xl bg-[#142D50] p-5 text-white border border-[#D6AA46]/60 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D6AA46] text-[#102541] shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E9C66F]">
                      Current Academic Appointment
                    </div>
                    <div className="text-sm sm:text-base font-semibold">
                      {profile.currentPosition} — {profile.institution}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeInSection>

          {/* Biography & Philosophy */}
          <FadeInSection delay={0.1} className="lg:col-span-7 space-y-6">
            <div className="space-y-4">
              {profile.bioParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base leading-[1.8] text-[#263B55]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="h-px w-full gold-hairline" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="rounded-2xl bg-[#F4F6F9] border border-[#DCE4ED] p-5 space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D6AA46]/20 text-[#142D50]">
                    <HeartHandshake className="w-4 h-4" />
                  </div>
                  <h3 className="font-serif-display text-lg font-semibold text-[#142D50]">
                    Clinical Approach
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#64748B]">
                  {profile.clinicalApproach}
                </p>
              </div>

              <div className="rounded-2xl bg-[#F4F6F9] border border-[#DCE4ED] p-5 space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D6AA46]/20 text-[#142D50]">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <h3 className="font-serif-display text-lg font-semibold text-[#142D50]">
                    Academic Philosophy
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#64748B]">
                  {profile.academicPhilosophy}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-semibold text-[#142D50]">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#EAF3FC] px-4 py-2 border border-[#DCE4ED]">
                <Stethoscope className="w-3.5 h-3.5 text-[#D6AA46]" />
                MBBS (IMS &amp; SUM Hospital)
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#EAF3FC] px-4 py-2 border border-[#DCE4ED]">
                <Award className="w-3.5 h-3.5 text-[#D6AA46]" />
                MD Psychiatry (SCB Medical College &amp; Hospital)
              </span>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
}
