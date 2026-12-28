"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Clock,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { BlogCategory, BlogPost } from "@/lib/types";
import { SectionHeader } from "./BrandMark";

const BLOG_CATEGORIES: ("All" | BlogCategory)[] = [
  "All",
  "Mental Health Awareness",
  "Depression and Anxiety",
  "Neuropsychiatry",
  "Psychopharmacology",
  "Substance Use Disorders",
  "Psychiatry Education",
  "Mental Wellbeing",
];

export function KnowledgeCentreShowcase({
  posts,
  heading = "Mental Health Knowledge Centre",
  compact = false,
}: {
  posts: BlogPost[];
  heading?: string;
  compact?: boolean;
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState<"All" | BlogCategory>("All");

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const catOk = category === "All" || post.category === category;
      const queryOk =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q));
      return catOk && queryOk;
    });
  }, [posts, searchQuery, category]);

  const featuredPosts = useMemo(
    () => filtered.filter((p) => p.featured),
    [filtered]
  );

  const displayPosts = compact ? filtered.slice(0, 6) : filtered;

  return (
    <section
      id="knowledge"
      className="bg-[#F4F6F9] py-20 sm:py-24 border-y border-[#DCE4ED]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Evidence-Informed Educational Resource"
          title={heading}
          subtitle="Reviewed medical educational articles bridging clinical psychiatry, mental health awareness, and patient & family understanding."
        />

        {/* Search & Category Pills */}
        <div className="space-y-4 mb-10">
          <div className="max-w-xl mx-auto relative">
            <Search className="w-4 h-4 text-[#64748B] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles by topic, condition, or keyword..."
              aria-label="Search Knowledge Centre articles"
              className="w-full rounded-full bg-white border border-[#DCE4ED] pl-11 pr-5 py-3 text-sm text-[#263B55] placeholder:text-[#64748B] shadow-sm focus:outline-none focus:border-[#D6AA46]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {BLOG_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-[#142D50] text-[#E9C66F] border border-[#D6AA46]"
                      : "bg-white text-[#263B55] border border-[#DCE4ED] hover:border-[#D6AA46]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Highlight Row */}
        {featuredPosts.length > 0 && category === "All" && !searchQuery && (
          <div className="mb-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {featuredPosts.slice(0, 2).map((post) => (
              <Link
                key={post.id}
                href={`/knowledge-centre/${post.slug}`}
                className="group rounded-2xl bg-[#142D50] text-white border border-[#D6AA46]/60 overflow-hidden shadow-xl grid grid-cols-1 sm:grid-cols-12 hover:border-[#E9C66F] transition"
              >
                <div className="relative sm:col-span-5 min-h-[200px]">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 30vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="sm:col-span-7 p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2.5">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#D6AA46] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#102541]">
                        <Sparkles className="w-3 h-3" />
                        Featured
                      </span>
                      <span className="text-[11px] text-[#E9C66F] font-medium">
                        {post.category}
                      </span>
                    </div>
                    <h3 className="font-serif-display text-xl font-semibold text-white group-hover:text-[#E9C66F] transition mb-2">
                      {post.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#EAF3FC]/80 line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/15 flex items-center justify-between text-[11px] text-[#EAF3FC]/80">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#D6AA46]" />
                      {post.readingTimeMinutes} min read
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#E9C66F]">
                      Read Article
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Article Grid */}
        {displayPosts.length === 0 ? (
          <div className="rounded-2xl bg-white border border-[#DCE4ED] p-10 text-center text-sm text-[#64748B]">
            No articles matched your search. Try another category or keyword.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {displayPosts.map((post) => (
              <article
                key={post.id}
                className="group rounded-2xl bg-white border border-[#DCE4ED] overflow-hidden luxury-card-shadow hover:border-[#D6AA46] transition-all flex flex-col"
              >
                <div className="relative h-48 w-full overflow-hidden bg-[#EAF3FC]">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3.5 left-3.5 rounded-full bg-[#142D50]/90 backdrop-blur-sm border border-[#D6AA46]/50 px-3 py-1 text-[11px] font-semibold text-[#E9C66F]">
                    {post.category}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[11px] text-[#64748B] mb-2.5">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#D6AA46]" />
                        {post.readingTimeMinutes} min read
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#142D50] font-medium">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#D6AA46]" />
                        Clinician Reviewed
                      </span>
                    </div>

                    <h3 className="font-serif-display text-xl font-semibold text-[#142D50] group-hover:text-[#102541] mb-2.5 leading-snug">
                      <Link href={`/knowledge-centre/${post.slug}`}>
                        {post.title}
                      </Link>
                    </h3>

                    <p className="text-sm text-[#64748B] leading-relaxed mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#DCE4ED] flex items-center justify-between">
                    <div className="text-[11px] text-[#263B55] font-medium">
                      By {post.authorName}
                    </div>
                    <Link
                      href={`/knowledge-centre/${post.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#142D50] hover:text-[#D6AA46] transition"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Read</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {compact && (
          <div className="mt-10 text-center">
            <Link
              href="/knowledge-centre"
              className="inline-flex items-center gap-2 rounded-full bg-[#142D50] border border-[#D6AA46] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#102541] transition"
            >
              <span>Explore All Knowledge Centre Articles</span>
              <ArrowRight className="w-4 h-4 text-[#E9C66F]" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
