import React from "react";
import Image from "next/image";
import { Award, BookOpen, Compass, Microscope, Users } from "lucide-react";
import type { AcademicContribution, SiteContent } from "@/lib/types";
import { SectionHeader } from "./BrandMark";
import { FadeInSection } from "./MotionPrimitives";

const ICON_MAP = {
  BookOpen,
  Users,
  Award,
  Microscope,
  Compass,
};

export function AcademicSection({
  contributions,
  siteContent,
}: {
  contributions: AcademicContribution[];
  siteContent: SiteContent;
}) {
  return (
    <section
      id="academic"
      className="bg-[#EAF3FC] py-20 sm:py-24 border-y border-[#DCE4ED]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Medical Faculty & Scholarship"
          title={siteContent.academicHeading}
          subtitle="Verified academic commitments across undergraduate medical instruction, postgraduate psychiatry training, and clinical research."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {contributions.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName] ?? BookOpen;
            return (
              <FadeInSection
                key={item.id}
                delay={idx * 0.05}
                className={idx === 0 ? "lg:col-span-2" : ""}
              >
                <article className="group h-full rounded-2xl bg-white border border-[#DCE4ED] overflow-hidden luxury-card-shadow hover:border-[#D6AA46] transition-all flex flex-col">
                  <div className="relative h-44 w-full overflow-hidden bg-[#142D50]">
                    <Image
                      src={item.imageUrl}
                      alt={item.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#102541]/85 via-[#102541]/25 to-transparent" />
                    <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-3">
                      <span className="rounded-full bg-[#D6AA46] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#102541]">
                        {item.category}
                      </span>
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#142D50] shadow">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif-display text-xl font-semibold text-[#142D50] mb-2.5">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#64748B] mb-4">
                        {item.summary}
                      </p>
                    </div>

                    <ul className="space-y-2 pt-3 border-t border-[#DCE4ED]">
                      {item.details.map((detail, dIdx) => (
                        <li
                          key={dIdx}
                          className="flex items-start gap-2 text-xs font-medium text-[#263B55]"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#D6AA46] shrink-0" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </FadeInSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
