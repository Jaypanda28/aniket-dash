import React from "react";
import Image from "next/image";

export function BrandMark({
  className = "h-11 w-11",
}: {
  className?: string;
}) {
  return (
    <div
      className={`relative rounded-full overflow-hidden bg-[#102541] ring-1 ring-[#D6AA46]/70 shadow-sm shrink-0 ${className}`}
    >
      <Image
        src="/images/dr-aniket-logo.jpg"
        alt="Dr. Aniket Dash — Psychiatry Emblem"
        fill
        sizes="64px"
        className="object-cover scale-[1.07]"
      />
    </div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  dark = false,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  dark?: boolean;
}) {
  const isCenter = align === "center";
  return (
    <div
      className={`max-w-3xl ${isCenter ? "mx-auto text-center" : "text-left"} mb-12 md:mb-14`}
    >
      <div
        className={`inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] ${
          dark ? "text-[#E9C66F]" : "text-[#D6AA46]"
        } mb-3`}
      >
        <span className="h-px w-6 bg-[#D6AA46]" />
        <span>{eyebrow}</span>
        {isCenter && <span className="h-px w-6 bg-[#D6AA46]" />}
      </div>
      <h2
        className={`font-serif-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight leading-[1.16] ${
          dark ? "text-white" : "text-[#142D50]"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            dark ? "text-[#EAF3FC]/80" : "text-[#64748B]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
