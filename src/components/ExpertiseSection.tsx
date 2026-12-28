import React from "react";
import {
  Activity,
  Brain,
  GraduationCap,
  Pill,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import type { ExpertiseArea, SiteContent } from "@/lib/types";
import { SectionHeader } from "./BrandMark";
import { FadeInSection } from "./MotionPrimitives";

const ICON_MAP = {
  Brain,
  Stethoscope,
  Activity,
  Pill,
  ShieldCheck,
  GraduationCap,
};

export function ExpertiseSection({
  expertise,
  siteContent,
}: {
  expertise: ExpertiseArea[];
  siteContent: SiteContent;
}) {
  return (
    <section
      id="expertise"
      className="bg-[#EAF3FC] py-20 sm:py-24 border-y border-[#DCE4ED]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Clinical & Scholarly Scope"
          title={siteContent.expertiseHeading}
          subtitle={siteContent.expertiseSubheading}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {expertise.map((area, idx) => {
            const Icon = ICON_MAP[area.iconName] ?? Brain;
            return (
              <FadeInSection key={area.id} delay={idx * 0.05}>
                <article className="group h-full rounded-2xl bg-white p-7 border border-[#DCE4ED] luxury-card-shadow transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D6AA46] hover:shadow-[0_22px_44px_-16px_rgba(20,45,80,0.18)] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#E9C66F]/45 to-[#D6AA46]/30 border border-[#D6AA46]/55 text-[#142D50] transition-transform duration-300 group-hover:scale-105">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[11px] font-bold tracking-[0.18em] text-[#D6AA46]">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="font-serif-display text-xl font-semibold text-[#142D50] mb-3 group-hover:text-[#102541]">
                      {area.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-[#64748B] mb-5">
                      {area.summary}
                    </p>
                  </div>

                  <ul className="space-y-2 pt-4 border-t border-[#DCE4ED]/80">
                    {area.focusPoints.map((point, pIdx) => (
                      <li
                        key={pIdx}
                        className="flex items-start gap-2.5 text-xs font-medium text-[#263B55]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#D6AA46] shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </FadeInSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
