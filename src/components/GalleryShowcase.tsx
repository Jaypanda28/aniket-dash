"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  MapPin,
  X,
  ZoomIn,
} from "lucide-react";
import type { GalleryCategory, GalleryItem } from "@/lib/types";
import { SectionHeader } from "./BrandMark";

const CATEGORIES: ("All" | GalleryCategory)[] = [
  "All",
  "Professional Portraits",
  "Academic Activities",
  "Medical Conferences",
  "Professional Events",
  "Institutional Activities",
];

export function GalleryShowcase({
  items,
  heading = "Gallery & Academic Moments",
  compact = false,
}: {
  items: GalleryItem[];
  heading?: string;
  compact?: boolean;
}) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | GalleryCategory
  >("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return items;
    return items.filter((item) => item.category === selectedCategory);
  }, [items, selectedCategory]);

  const activeItem =
    lightboxIndex !== null && filtered[lightboxIndex]
      ? filtered[lightboxIndex]
      : null;

  return (
    <section id="gallery" className="bg-white py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Visual Archive"
          title={heading}
          subtitle="Genuine portraits of Dr. Aniket Dash alongside editorial visuals documenting academic, clinical, and institutional engagements."
        />

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all ${
                  active
                    ? "bg-[#142D50] text-[#E9C66F] border border-[#D6AA46] shadow"
                    : "bg-[#F4F6F9] text-[#263B55] border border-[#DCE4ED] hover:border-[#D6AA46]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Responsive Masonry-Inspired Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filtered.map((item, idx) => (
            <figure
              key={item.id}
              className="break-inside-avoid group relative overflow-hidden rounded-2xl border border-[#DCE4ED] bg-[#F4F6F9] luxury-card-shadow hover:border-[#D6AA46] transition-all"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="block w-full text-left focus:outline-none"
                aria-label={`Open ${item.title} in lightbox`}
              >
                <div
                  className={`relative w-full overflow-hidden ${
                    item.isGenuinePhoto ? "aspect-[4/4.6]" : "aspect-[16/11]"
                  }`}
                >
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className={`object-cover transition-transform duration-500 group-hover:scale-105 ${
                      item.isGenuinePhoto ? "object-top" : "object-center"
                    }`}
                  />
                  <div className="absolute inset-0 bg-[#102541]/0 group-hover:bg-[#102541]/30 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-[#142D50] shadow-lg">
                      <ZoomIn className="w-3.5 h-3.5 text-[#D6AA46]" />
                      <span>View Full Image</span>
                    </span>
                  </div>
                </div>

                <figcaption className="p-5 bg-white">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#D6AA46]">
                      <Camera className="w-3 h-3" />
                      {item.category}
                    </span>
                    <span className="text-[11px] text-[#64748B]">
                      {item.dateLabel}
                    </span>
                  </div>
                  <h3 className="font-serif-display text-lg font-semibold text-[#142D50] mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#64748B]">
                    {item.caption}
                  </p>
                  {item.location && (
                    <div className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-medium text-[#263B55]">
                      <MapPin className="w-3 h-3 text-[#D6AA46]" />
                      <span>{item.location}</span>
                    </div>
                  )}
                </figcaption>
              </button>
            </figure>
          ))}
        </div>

        {compact && (
          <div className="mt-10 text-center">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-full border border-[#142D50] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#142D50] hover:bg-[#142D50] hover:text-white transition"
            >
              <span>Open Full Gallery</span>
            </Link>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-[#102541]/92 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-3xl bg-white overflow-hidden shadow-2xl border border-[#D6AA46]/50"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#102541]/85 text-white hover:bg-[#D6AA46] hover:text-[#102541] transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-[55vh] sm:h-[65vh] w-full bg-[#EAF3FC]">
              <Image
                src={activeItem.imageUrl}
                alt={activeItem.title}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>

            <div className="p-6 bg-white border-t border-[#DCE4ED] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#D6AA46]">
                  {activeItem.category} • {activeItem.dateLabel}
                </div>
                <h4 className="font-serif-display text-xl font-semibold text-[#142D50]">
                  {activeItem.title}
                </h4>
                <p className="text-sm text-[#64748B] mt-1">
                  {activeItem.caption}
                </p>
              </div>

              {filtered.length > 1 && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null
                          ? 0
                          : (prev - 1 + filtered.length) % filtered.length
                      )
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE4ED] text-[#142D50] hover:border-[#D6AA46]"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null ? 0 : (prev + 1) % filtered.length
                      )
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE4ED] text-[#142D50] hover:border-[#D6AA46]"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
