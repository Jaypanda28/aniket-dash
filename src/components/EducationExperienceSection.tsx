import React from "react";
import { BriefcaseMedical, GraduationCap, MapPin, Sparkles } from "lucide-react";
import type { EducationItem, ExperienceItem, SiteContent } from "@/lib/types";
import { SectionHeader } from "./BrandMark";
import { FadeInSection } from "./MotionPrimitives";

export function EducationExperienceSection({
  education,
  experience,
  siteContent,
}: {
  education: EducationItem[];
  experience: ExperienceItem[];
  siteContent: SiteContent;
}) {
  return (
    <>
      {/* EDUCATION SECTION — White background with gold-and-navy vertical timeline */}
      <section id="education" className="bg-white py-20 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Academic Foundation"
            title={siteContent.educationHeading}
            subtitle="Formal undergraduate and postgraduate medical qualifications in Odisha's teaching institutions."
          />

          <div className="relative pl-8 sm:pl-12 space-y-10">
            {/* Vertical Gold-and-Navy Line */}
            <div
              aria-hidden="true"
              className="absolute left-3.5 sm:left-5 top-2 bottom-2 w-0.5 bg-gradient-to-b from-[#D6AA46] via-[#142D50] to-[#D6AA46]"
            />

            {education.map((edu, idx) => (
              <FadeInSection key={edu.id} delay={idx * 0.08}>
                <div className="relative rounded-2xl bg-[#F4F6F9] border border-[#DCE4ED] p-6 sm:p-8 luxury-card-shadow hover:border-[#D6AA46] transition-colors">
                  {/* Timeline Node */}
                  <div className="absolute -left-[2.15rem] sm:-left-[2.65rem] top-7 flex h-8 w-8 items-center justify-center rounded-full bg-[#142D50] border-2 border-[#D6AA46] text-[#E9C66F] shadow">
                    <GraduationCap className="w-4 h-4" />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <div>
                      <span className="inline-block rounded-full bg-[#142D50] px-3.5 py-1 text-xs font-semibold tracking-wider text-[#E9C66F] mb-2">
                        {edu.period}
                      </span>
                      <h3 className="font-serif-display text-2xl font-semibold text-[#142D50]">
                        {edu.degree}
                      </h3>
                    </div>
                    <div className="text-left sm:text-right">
                      <div className="text-base font-semibold text-[#263B55]">
                        {edu.institution}
                      </div>
                      {edu.location && (
                        <div className="inline-flex items-center gap-1 text-xs text-[#64748B]">
                          <MapPin className="w-3.5 h-3.5 text-[#D6AA46]" />
                          <span>{edu.location}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {edu.description && (
                    <p className="text-sm leading-relaxed text-[#64748B] mb-4">
                      {edu.description}
                    </p>
                  )}

                  {edu.highlights.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {edu.highlights.map((h, i) => (
                        <span
                          key={i}
                          className="rounded-lg bg-white border border-[#DCE4ED] px-3 py-1.5 text-xs font-medium text-[#263B55]"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* PROFESSIONAL JOURNEY SECTION — Soft Grey background with highlighted current card */}
      <section
        id="experience"
        className="bg-[#F4F6F9] py-20 sm:py-24 border-y border-[#DCE4ED]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Clinical & Faculty Progression"
            title={siteContent.experienceHeading}
            subtitle="Progressive clinical and academic responsibilities across medical college teaching hospitals."
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {experience.map((exp, idx) => (
              <FadeInSection key={exp.id} delay={idx * 0.08}>
                <article
                  className={`relative h-full rounded-2xl p-7 transition-all duration-300 flex flex-col justify-between ${
                    exp.isCurrent
                      ? "bg-[#142D50] text-white border-2 border-[#D6AA46] shadow-[0_24px_50px_-16px_rgba(16,37,65,0.45)]"
                      : "bg-white text-[#263B55] border border-[#DCE4ED] luxury-card-shadow hover:border-[#D6AA46]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold tracking-wider ${
                          exp.isCurrent
                            ? "bg-[#D6AA46] text-[#102541]"
                            : "bg-[#EAF3FC] text-[#142D50]"
                        }`}
                      >
                        {exp.isCurrent && <Sparkles className="w-3 h-3" />}
                        {exp.period}
                      </span>

                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-full ${
                          exp.isCurrent
                            ? "bg-white/10 text-[#E9C66F]"
                            : "bg-[#EAF3FC] text-[#142D50]"
                        }`}
                      >
                        <BriefcaseMedical className="w-4 h-4" />
                      </div>
                    </div>

                    {exp.isCurrent && (
                      <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E9C66F] mb-1.5">
                        Current Designation
                      </div>
                    )}

                    <h3
                      className={`font-serif-display text-xl sm:text-2xl font-semibold mb-1.5 ${
                        exp.isCurrent ? "text-white" : "text-[#142D50]"
                      }`}
                    >
                      {exp.role}
                    </h3>

                    <p
                      className={`text-sm font-semibold mb-4 ${
                        exp.isCurrent ? "text-[#E9C66F]" : "text-[#D6AA46]"
                      }`}
                    >
                      {exp.institution}
                      {exp.location ? `, ${exp.location}` : ""}
                    </p>

                    <p
                      className={`text-sm leading-relaxed mb-5 ${
                        exp.isCurrent ? "text-[#EAF3FC]/85" : "text-[#64748B]"
                      }`}
                    >
                      {exp.description}
                    </p>
                  </div>

                  <ul
                    className={`space-y-2 pt-4 border-t ${
                      exp.isCurrent ? "border-white/15" : "border-[#DCE4ED]"
                    }`}
                  >
                    {exp.highlights.map((item, i) => (
                      <li
                        key={i}
                        className={`flex items-start gap-2 text-xs ${
                          exp.isCurrent ? "text-[#EAF3FC]/90" : "text-[#263B55]"
                        }`}
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#D6AA46] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
