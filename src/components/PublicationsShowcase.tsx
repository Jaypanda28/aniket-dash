"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  BookOpenCheck,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FileDown,
  Search,
  ShieldCheck,
} from "lucide-react";
import type { Publication } from "@/lib/types";
import { SectionHeader } from "./BrandMark";

export function PublicationsShowcase({
  publications,
  heading = "Research & Publications",
  compact = false,
}: {
  publications: Publication[];
  heading?: string;
  compact?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedYear, setSelectedYear] = useState("All");
  const [expandedId, setExpandedId] = useState<string | null>(
    publications[0]?.id ?? null
  );

  const categories = useMemo(() => {
    const set = new Set(publications.map((p) => p.category));
    return ["All", ...Array.from(set)];
  }, [publications]);

  const years = useMemo(() => {
    const set = new Set(publications.map((p) => String(p.year)));
    return ["All", ...Array.from(set).sort((a, b) => Number(b) - Number(a))];
  }, [publications]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return publications.filter((pub) => {
      const matchesCat =
        selectedCategory === "All" || pub.category === selectedCategory;
      const matchesYear =
        selectedYear === "All" || String(pub.year) === selectedYear;
      const matchesQuery =
        !q ||
        pub.title.toLowerCase().includes(q) ||
        pub.authors.toLowerCase().includes(q) ||
        pub.journal.toLowerCase().includes(q) ||
        pub.doi.toLowerCase().includes(q) ||
        pub.abstract.toLowerCase().includes(q);
      return matchesCat && matchesYear && matchesQuery;
    });
  }, [publications, query, selectedCategory, selectedYear]);

  return (
    <section id="publications" className="bg-white py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Peer-Reviewed Academic Record"
          title={heading}
          subtitle="Verified scholarly publications authored and co-authored by Dr. Aniket Dash in clinical psychiatry, psychodermatology, neuropsychiatry, and addiction medicine."
        />

        {/* Search & Filter Controls */}
        <div className="rounded-2xl bg-[#F4F6F9] border border-[#DCE4ED] p-4 sm:p-5 mb-8 flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, co-author, journal, or DOI..."
              aria-label="Search publications"
              className="w-full rounded-xl bg-white border border-[#DCE4ED] pl-10 pr-4 py-2.5 text-sm text-[#263B55] placeholder:text-[#64748B] focus:outline-none focus:border-[#D6AA46]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Filter by research area"
              className="rounded-xl bg-white border border-[#DCE4ED] px-3.5 py-2.5 text-xs font-semibold text-[#142D50] focus:outline-none focus:border-[#D6AA46]"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === "All" ? "All Research Areas" : cat}
                </option>
              ))}
            </select>

            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              aria-label="Filter by publication year"
              className="rounded-xl bg-white border border-[#DCE4ED] px-3.5 py-2.5 text-xs font-semibold text-[#142D50] focus:outline-none focus:border-[#D6AA46]"
            >
              {years.map((yr) => (
                <option key={yr} value={yr}>
                  {yr === "All" ? "All Years" : yr}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Publication Cards */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-[#DCE4ED] bg-[#F4F6F9] p-10 text-center text-sm text-[#64748B]">
            No publications matched your current filter criteria.
          </div>
        ) : (
          <div className="space-y-5">
            {filtered.map((pub) => {
              const isOpen = expandedId === pub.id;
              return (
                <article
                  key={pub.id}
                  className="rounded-2xl bg-white border border-[#DCE4ED] p-6 sm:p-7 luxury-card-shadow hover:border-[#D6AA46] transition-all"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#142D50] px-3 py-1 text-xs font-semibold text-[#E9C66F]">
                        {pub.year}
                      </span>
                      <span className="rounded-full bg-[#EAF3FC] px-3 py-1 text-xs font-semibold text-[#142D50]">
                        {pub.category}
                      </span>
                      {pub.verified && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#D6AA46]/15 px-3 py-1 text-xs font-semibold text-[#142D50]">
                          <ShieldCheck className="w-3.5 h-3.5 text-[#D6AA46]" />
                          Verified Authorship
                        </span>
                      )}
                    </div>

                    {pub.doi && (
                      <span className="text-xs font-mono text-[#64748B]">
                        DOI: {pub.doi}
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif-display text-xl sm:text-2xl font-semibold text-[#142D50] leading-snug mb-2.5">
                    {pub.title}
                  </h3>

                  <p className="text-sm font-medium text-[#263B55] mb-1">
                    {pub.authors}
                  </p>
                  <p className="text-xs sm:text-sm text-[#64748B] italic mb-4">
                    {pub.journal}
                    {pub.volumeIssue ? ` • ${pub.volumeIssue}` : ""}
                  </p>

                  {/* Expandable Abstract */}
                  {pub.abstract && (
                    <div className="mb-4">
                      <button
                        type="button"
                        onClick={() => setExpandedId(isOpen ? null : pub.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#142D50] hover:text-[#D6AA46] transition"
                      >
                        <span>{isOpen ? "Hide Abstract" : "Read Abstract"}</span>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>

                      {isOpen && (
                        <div className="mt-3 rounded-xl bg-[#F4F6F9] border-l-2 border-[#D6AA46] p-4 text-sm leading-relaxed text-[#263B55]">
                          {pub.abstract}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-[#DCE4ED]">
                    {pub.externalUrl && (
                      <a
                        href={pub.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#142D50] px-4 py-2 text-xs font-semibold text-white hover:bg-[#102541] transition"
                      >
                        <BookOpenCheck className="w-3.5 h-3.5 text-[#E9C66F]" />
                        <span>View Publication</span>
                        <ExternalLink className="w-3 h-3 text-[#E9C66F]" />
                      </a>
                    )}

                    {pub.pdfUrl && (
                      <a
                        href={pub.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[#D6AA46] bg-[#EAF3FC]/55 px-4 py-2 text-xs font-semibold text-[#142D50] hover:bg-[#D6AA46]/20 transition"
                      >
                        <FileDown className="w-3.5 h-3.5 text-[#D6AA46]" />
                        <span>Access Open Record / PDF</span>
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {compact && (
          <div className="mt-10 text-center">
            <Link
              href="/publications"
              className="inline-flex items-center gap-2 rounded-full border border-[#142D50] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#142D50] hover:bg-[#142D50] hover:text-white transition"
            >
              <span>Open Dedicated Publications Archive</span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
