"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, Menu, X } from "lucide-react";
import { BrandMark } from "./BrandMark";

interface NavItem {
  label: string;
  id: string;
  href: string;
  matchPaths?: string[];
}

const NAV_ITEMS: NavItem[] = [
  { label: "HOME", id: "home", href: "/#home" },
  { label: "ABOUT", id: "about", href: "/#about" },
  { label: "EXPERTISE", id: "expertise", href: "/#expertise" },
  { label: "EXPERIENCE", id: "experience", href: "/#experience" },
  { label: "EDUCATION", id: "education", href: "/#education" },
  {
    label: "PUBLICATIONS",
    id: "publications",
    href: "/#publications",
    matchPaths: ["/publications"],
  },
  {
    label: "GALLERY",
    id: "gallery",
    href: "/#gallery",
    matchPaths: ["/gallery"],
  },
  {
    label: "CONTACT",
    id: "contact",
    href: "/#contact",
    matchPaths: ["/contact"],
  },
];

export function Navbar({
  doctorName = "DR. ANIKET DASH",
  qualifications = "MBBS | MD (Psychiatry)",
  designation = "Assistant Professor (Regular)",
}: {
  doctorName?: string;
  qualifications?: string;
  designation?: string;
}) {
  const pathname = usePathname();
  const [homeActiveId, setHomeActiveId] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const activeId = (() => {
    if (pathname === "/") return homeActiveId;
    const matched = NAV_ITEMS.find((item) =>
      item.matchPaths?.some((p) => pathname.startsWith(p))
    );
    if (matched) return matched.id;
    return "";
  })();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = [
      "home",
      "about",
      "expertise",
      "education",
      "experience",
      "publications",
      "gallery",
      "contact",
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setHomeActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#102541]/96 backdrop-blur-md shadow-[0_10px_30px_-10px_rgba(10,20,38,0.5)]"
          : "bg-[#142D50]/95 backdrop-blur-sm"
      } border-b border-[#D6AA46]/35`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[76px] gap-4">
          {/* Left Identity */}
          <Link
            href="/#home"
            className="flex items-center gap-3 group shrink-0"
            onClick={() => setMobileOpen(false)}
          >
            <BrandMark className="h-11 w-11 transition-transform duration-300 group-hover:scale-105" />
            <div className="leading-tight">
              <div className="font-serif-display text-sm sm:text-base font-bold tracking-wider text-white uppercase">
                {doctorName}
              </div>
              <div className="text-[11px] font-semibold text-[#E9C66F] tracking-wide">
                {qualifications}
              </div>
              <div className="hidden sm:block text-[10px] text-[#EAF3FC]/75 tracking-wide">
                {designation}
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setHomeActiveId(item.id)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-semibold tracking-[0.08em] transition-all duration-200 ${
                    isActive
                      ? "bg-[#D6AA46] text-[#102541] shadow-sm"
                      : "text-[#EAF3FC]/90 hover:text-[#E9C66F] hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Trigger */}
          <div className="flex items-center gap-2.5">
            <Link
              href="/#appointment"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D6AA46] to-[#E9C66F] px-4 py-2 text-xs font-semibold tracking-wide text-[#102541] shadow-md hover:brightness-105 transition-all"
            >
              <CalendarCheck className="w-3.5 h-3.5" />
              <span>Book Appointment</span>
            </Link>

            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#D6AA46]/45 text-[#E9C66F] hover:bg-white/10 transition"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-[#102541] border-t border-[#D6AA46]/25 px-4 py-5 space-y-2 shadow-2xl">
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => {
                    setHomeActiveId(item.id);
                    setMobileOpen(false);
                  }}
                  className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wider text-center transition ${
                    isActive
                      ? "bg-[#D6AA46] text-[#102541]"
                      : "bg-white/5 text-[#EAF3FC] hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
          <div className="pt-2 flex flex-col sm:flex-row gap-2">
            <Link
              href="/knowledge-centre"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center rounded-xl border border-[#D6AA46]/40 px-4 py-2.5 text-xs font-semibold text-[#E9C66F]"
            >
              Knowledge Centre
            </Link>
            <Link
              href="/#appointment"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center rounded-xl bg-gradient-to-r from-[#D6AA46] to-[#E9C66F] px-4 py-2.5 text-xs font-semibold text-[#102541]"
            >
              Book Appointment
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
