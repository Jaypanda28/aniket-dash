"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Award,
  BookOpen,
  Briefcase,
  CalendarCheck,
  CheckCircle2,
  ExternalLink,
  FileText,
  Globe,
  GraduationCap,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Mail,
  Plus,
  Save,
  Trash2,
  UserCog,
} from "lucide-react";
import type {
  AppointmentEnquiry,
  AppointmentStatus,
  BlogCategory,
  BlogPost,
  CmsDatabase,
  ContactEnquiry,
  ContactStatus,
  DoctorProfile,
  EducationItem,
  ExperienceItem,
  GalleryCategory,
  SeoSettings,
  SiteContent,
} from "@/lib/types";
import { BrandMark } from "./BrandMark";

type AdminTab =
  | "overview"
  | "profile"
  | "education"
  | "experience"
  | "publications"
  | "gallery"
  | "blog"
  | "appointments"
  | "contacts"
  | "seo";

const GALLERY_CATS: GalleryCategory[] = [
  "Professional Portraits",
  "Academic Activities",
  "Medical Conferences",
  "Professional Events",
  "Institutional Activities",
];

const BLOG_CATS: BlogCategory[] = [
  "Mental Health Awareness",
  "Depression and Anxiety",
  "Neuropsychiatry",
  "Psychopharmacology",
  "Substance Use Disorders",
  "Psychiatry Education",
  "Mental Wellbeing",
];

const APPT_STATUSES: AppointmentStatus[] = [
  "Pending Review",
  "Confirmed",
  "Rescheduled",
  "Completed",
  "Cancelled",
];

const CONTACT_STATUSES: ContactStatus[] = [
  "Unread",
  "In Progress",
  "Responded",
  "Archived",
];

export function AdminDashboardClient({
  initialData,
  adminEmail,
}: {
  initialData: CmsDatabase;
  adminEmail: string;
}) {
  const router = useRouter();
  const [tab, setTab] = useState<AdminTab>("overview");
  const [db, setDb] = useState<CmsDatabase>(initialData);
  const [toast, setToast] = useState<string>("");
  const [saving, setSaving] = useState(false);

  // Local editable drafts
  const [profile, setProfile] = useState<DoctorProfile>(initialData.profile);
  const [education, setEducation] = useState<EducationItem[]>(
    initialData.education
  );
  const [experience, setExperience] = useState<ExperienceItem[]>(
    initialData.experience
  );
  const [seo, setSeo] = useState<SeoSettings>(initialData.seo);
  const [siteContent, setSiteContent] = useState<SiteContent>(
    initialData.siteContent
  );

  // New Publication form
  const [newPub, setNewPub] = useState({
    title: "",
    authors: "Dr. Aniket Dash",
    journal: "",
    year: new Date().getFullYear(),
    volumeIssue: "",
    doi: "",
    externalUrl: "",
    pdfUrl: "",
    abstract: "",
    category: "Clinical Psychiatry",
  });

  // New Gallery form
  const [newGal, setNewGal] = useState<{
    title: string;
    category: GalleryCategory;
    caption: string;
    imageUrl: string;
    dateLabel: string;
    location: string;
    isGenuinePhoto: boolean;
  }>({
    title: "",
    category: "Academic Activities",
    caption: "",
    imageUrl: "",
    dateLabel: "2026",
    location: "SCB Medical College & Hospital, Cuttack",
    isGenuinePhoto: true,
  });

  // New Blog form
  const [newPost, setNewPost] = useState<{
    title: string;
    category: BlogCategory;
    excerpt: string;
    bodyText: string;
    referencesText: string;
    readingTimeMinutes: number;
    featured: boolean;
    reviewedAndApproved: boolean;
  }>({
    title: "",
    category: "Mental Health Awareness",
    excerpt: "",
    bodyText: "",
    referencesText: "",
    readingTimeMinutes: 5,
    featured: false,
    reviewedAndApproved: true,
  });

  function notify(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  }

  async function refreshOverview() {
    const res = await fetch("/api/admin/overview");
    if (res.ok) {
      const fresh = (await res.json()) as CmsDatabase;
      setDb(fresh);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  async function saveProfile() {
    setSaving(true);
    const res = await fetch("/api/admin/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(profile),
    });
    setSaving(false);
    if (res.ok) {
      notify("Doctor profile saved and published.");
      refreshOverview();
    }
  }

  async function saveEducation() {
    setSaving(true);
    const res = await fetch("/api/admin/education", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ education }),
    });
    setSaving(false);
    if (res.ok) {
      notify("Education timeline updated.");
      refreshOverview();
    }
  }

  async function saveExperience() {
    setSaving(true);
    const res = await fetch("/api/admin/experience", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ experience }),
    });
    setSaving(false);
    if (res.ok) {
      notify("Professional experience timeline updated.");
      refreshOverview();
    }
  }

  async function addPublication(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const res = await fetch("/api/publications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...newPub, verified: true }),
    });
    setSaving(false);
    if (res.ok) {
      setNewPub({
        title: "",
        authors: "Dr. Aniket Dash",
        journal: "",
        year: new Date().getFullYear(),
        volumeIssue: "",
        doi: "",
        externalUrl: "",
        pdfUrl: "",
        abstract: "",
        category: "Clinical Psychiatry",
      });
      notify("Publication added to portfolio.");
      refreshOverview();
    }
  }

  async function deletePublication(id: string) {
    const res = await fetch(`/api/publications/${id}`, { method: "DELETE" });
    if (res.ok) {
      notify("Publication deleted.");
      refreshOverview();
    }
  }

  async function addGalleryItem(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const res = await fetch("/api/gallery", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newGal),
    });
    setSaving(false);
    if (res.ok) {
      setNewGal({
        title: "",
        category: "Academic Activities",
        caption: "",
        imageUrl: "",
        dateLabel: "2026",
        location: "SCB Medical College & Hospital, Cuttack",
        isGenuinePhoto: true,
      });
      notify("Gallery item added.");
      refreshOverview();
    }
  }

  async function deleteGalleryItem(id: string) {
    const res = await fetch(`/api/gallery/${id}`, { method: "DELETE" });
    if (res.ok) {
      notify("Gallery item removed.");
      refreshOverview();
    }
  }

  async function addBlogPost(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const content = newPost.bodyText
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);
    const medicalReferences = newPost.referencesText
      .split("\n")
      .map((r) => r.trim())
      .filter(Boolean);

    const res = await fetch("/api/blog", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: newPost.title,
        category: newPost.category,
        excerpt: newPost.excerpt,
        content,
        medicalReferences,
        readingTimeMinutes: newPost.readingTimeMinutes,
        featured: newPost.featured,
        reviewedAndApproved: newPost.reviewedAndApproved,
      }),
    });
    setSaving(false);
    if (res.ok) {
      setNewPost({
        title: "",
        category: "Mental Health Awareness",
        excerpt: "",
        bodyText: "",
        referencesText: "",
        readingTimeMinutes: 5,
        featured: false,
        reviewedAndApproved: true,
      });
      notify("Knowledge Centre article saved.");
      refreshOverview();
    }
  }

  async function toggleBlogApproval(post: BlogPost) {
    const res = await fetch(`/api/blog/${post.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reviewedAndApproved: !post.reviewedAndApproved }),
    });
    if (res.ok) {
      notify("Article approval status updated.");
      refreshOverview();
    }
  }

  async function deleteBlogPost(id: string) {
    const res = await fetch(`/api/blog/${id}`, { method: "DELETE" });
    if (res.ok) {
      notify("Article deleted.");
      refreshOverview();
    }
  }

  async function updateAppointment(
    id: string,
    patch: Partial<AppointmentEnquiry>
  ) {
    const res = await fetch(`/api/admin/appointments/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    if (res.ok) {
      notify("Appointment status updated.");
      refreshOverview();
    }
  }

  async function updateContact(id: string, patch: Partial<ContactEnquiry>) {
    const res = await fetch(`/api/admin/contacts/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    if (res.ok) {
      notify("Contact enquiry updated.");
      refreshOverview();
    }
  }

  async function saveSeoAndContent() {
    setSaving(true);
    const [r1, r2] = await Promise.all([
      fetch("/api/admin/seo", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(seo),
      }),
      fetch("/api/admin/content", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(siteContent),
      }),
    ]);
    setSaving(false);
    if (r1.ok && r2.ok) {
      notify("SEO settings and website content saved.");
      refreshOverview();
    }
  }

  const navItems: { id: AdminTab; label: string; icon: React.ElementType; badge?: number }[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "profile", label: "Doctor Profile", icon: UserCog },
    { id: "education", label: "Education", icon: GraduationCap },
    { id: "experience", label: "Experience", icon: Briefcase },
    {
      id: "publications",
      label: "Publications",
      icon: Award,
      badge: db.publications.length,
    },
    {
      id: "gallery",
      label: "Gallery",
      icon: ImageIcon,
      badge: db.gallery.length,
    },
    {
      id: "blog",
      label: "Knowledge Centre",
      icon: BookOpen,
      badge: db.blogPosts.length,
    },
    {
      id: "appointments",
      label: "Appointments",
      icon: CalendarCheck,
      badge: db.appointments.filter((a) => a.status === "Pending Review").length,
    },
    {
      id: "contacts",
      label: "Contact Enquiries",
      icon: Mail,
      badge: db.contacts.filter((c) => c.status === "Unread").length,
    },
    { id: "seo", label: "SEO & Content", icon: Globe },
  ];

  return (
    <div className="min-h-screen bg-[#F4F6F9] flex flex-col">
      {/* Top Bar */}
      <header className="bg-[#102541] text-white border-b border-[#D6AA46]/40 px-4 sm:px-6 h-16 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <BrandMark className="h-9 w-9" />
          <div>
            <div className="font-serif-display text-sm sm:text-base font-bold">
              Dr. Aniket Dash — Admin CMS
            </div>
            <div className="text-[11px] text-[#E9C66F]">{adminEmail}</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D6AA46]/50 px-3.5 py-1.5 text-xs font-semibold text-[#E9C66F] hover:bg-white/10"
          >
            <span>View Live Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-red-500/80 transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>
      </header>

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#142D50] border border-[#D6AA46] px-5 py-3 text-xs font-semibold text-white shadow-2xl">
          <CheckCircle2 className="w-4 h-4 text-[#E9C66F]" />
          <span>{toast}</span>
        </div>
      )}

      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-7">
        {/* Sidebar */}
        <aside className="lg:col-span-3 space-y-1.5">
          <div className="rounded-2xl bg-white border border-[#DCE4ED] p-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`w-full flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition ${
                    active
                      ? "bg-[#142D50] text-[#E9C66F]"
                      : "text-[#263B55] hover:bg-[#EAF3FC]"
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </span>
                  {typeof item.badge === "number" && item.badge > 0 && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        active
                          ? "bg-[#D6AA46] text-[#102541]"
                          : "bg-[#EAF3FC] text-[#142D50]"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Main Workspace */}
        <main className="lg:col-span-9 space-y-6">
          {tab === "overview" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {[
                  {
                    label: "Pending Appointments",
                    value: db.appointments.filter(
                      (a) => a.status === "Pending Review"
                    ).length,
                    sub: `${db.appointments.length} total enquiries`,
                  },
                  {
                    label: "Unread Messages",
                    value: db.contacts.filter((c) => c.status === "Unread")
                      .length,
                    sub: `${db.contacts.length} total messages`,
                  },
                  {
                    label: "Verified Publications",
                    value: db.publications.length,
                    sub: "Peer-reviewed portfolio",
                  },
                  {
                    label: "Knowledge Articles",
                    value: db.blogPosts.length,
                    sub: `${db.gallery.length} gallery assets`,
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl bg-white border border-[#DCE4ED] p-5"
                  >
                    <div className="text-xs font-semibold text-[#64748B]">
                      {stat.label}
                    </div>
                    <div className="font-serif-display text-3xl font-bold text-[#142D50] mt-1">
                      {stat.value}
                    </div>
                    <div className="text-[11px] text-[#D6AA46] font-semibold mt-1">
                      {stat.sub}
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl bg-white border border-[#DCE4ED] p-6 space-y-3">
                <h2 className="font-serif-display text-xl font-semibold text-[#142D50]">
                  Quick Management Guide
                </h2>
                <p className="text-sm text-[#64748B] leading-relaxed">
                  All changes saved in this portal update the live public
                  portfolio immediately. Use the tabs on the left to update
                  Dr. Aniket Dash&apos;s verified contact channels, WhatsApp
                  appointment number, academic timeline, peer-reviewed
                  publications, gallery photography, Knowledge Centre articles,
                  and SEO metadata.
                </p>
              </div>
            </div>
          )}

          {tab === "profile" && (
            <div className="rounded-2xl bg-white border border-[#DCE4ED] p-6 space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-serif-display text-xl font-semibold text-[#142D50]">
                  Doctor Profile &amp; Contact Settings
                </h2>
                <button
                  type="button"
                  onClick={saveProfile}
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-full bg-[#142D50] border border-[#D6AA46] px-5 py-2 text-xs font-semibold text-[#E9C66F]"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{saving ? "Saving..." : "Save Profile"}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <label className="block text-xs font-semibold text-[#142D50] mb-1">
                    Full Name
                  </label>
                  <input
                    value={profile.fullName}
                    onChange={(e) =>
                      setProfile({ ...profile, fullName: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#142D50] mb-1">
                    Qualifications
                  </label>
                  <input
                    value={profile.qualifications}
                    onChange={(e) =>
                      setProfile({ ...profile, qualifications: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#142D50] mb-1">
                    Current Position
                  </label>
                  <input
                    value={profile.currentPosition}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        currentPosition: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#142D50] mb-1">
                    Institution
                  </label>
                  <input
                    value={profile.institution}
                    onChange={(e) =>
                      setProfile({ ...profile, institution: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#142D50] mb-1">
                    Verified Email (displayed publicly when filled)
                  </label>
                  <input
                    value={profile.email}
                    onChange={(e) =>
                      setProfile({ ...profile, email: e.target.value })
                    }
                    placeholder="doctor@example.com"
                    className="w-full rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#142D50] mb-1">
                    Verified Phone (displayed publicly when filled)
                  </label>
                  <input
                    value={profile.phone}
                    onChange={(e) =>
                      setProfile({ ...profile, phone: e.target.value })
                    }
                    placeholder="+91 ..."
                    className="w-full rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#142D50] mb-1">
                    WhatsApp Number (with country code, e.g. 9198...)
                  </label>
                  <input
                    value={profile.whatsappNumber}
                    onChange={(e) =>
                      setProfile({ ...profile, whatsappNumber: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#142D50] mb-1">
                    Consultation / Affiliation Location
                  </label>
                  <input
                    value={profile.consultationLocation}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        consultationLocation: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                  />
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div>
                  <label className="block text-xs font-semibold text-[#142D50] mb-1">
                    Hero Introduction Quote
                  </label>
                  <textarea
                    rows={3}
                    value={profile.heroQuote}
                    onChange={(e) =>
                      setProfile({ ...profile, heroQuote: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#142D50] mb-1">
                    Tagline
                  </label>
                  <input
                    value={profile.tagline}
                    onChange={(e) =>
                      setProfile({ ...profile, tagline: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#142D50] mb-1">
                      ORCID URL
                    </label>
                    <input
                      value={profile.socialLinks.orcid ?? ""}
                      onChange={(e) =>
                        setProfile({
                          ...profile,
                          socialLinks: {
                            ...profile.socialLinks,
                            orcid: e.target.value,
                          },
                        })
                      }
                      className="w-full rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#142D50] mb-1">
                      Google Scholar URL
                    </label>
                    <input
                      value={profile.socialLinks.googleScholar ?? ""}
                      onChange={(e) =>
                        setProfile({
                          ...profile,
                          socialLinks: {
                            ...profile.socialLinks,
                            googleScholar: e.target.value,
                          },
                        })
                      }
                      className="w-full rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#142D50] mb-1">
                      ResearchGate URL
                    </label>
                    <input
                      value={profile.socialLinks.researchGate ?? ""}
                      onChange={(e) =>
                        setProfile({
                          ...profile,
                          socialLinks: {
                            ...profile.socialLinks,
                            researchGate: e.target.value,
                          },
                        })
                      }
                      className="w-full rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#142D50] mb-1">
                      LinkedIn URL
                    </label>
                    <input
                      value={profile.socialLinks.linkedin ?? ""}
                      onChange={(e) =>
                        setProfile({
                          ...profile,
                          socialLinks: {
                            ...profile.socialLinks,
                            linkedin: e.target.value,
                          },
                        })
                      }
                      className="w-full rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {tab === "education" && (
            <div className="rounded-2xl bg-white border border-[#DCE4ED] p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-serif-display text-xl font-semibold text-[#142D50]">
                  Academic Qualifications Management
                </h2>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setEducation([
                        ...education,
                        {
                          id: `edu-${Date.now()}`,
                          degree: "New Qualification",
                          institution: "Institution Name",
                          location: "Odisha",
                          period: "2026",
                          description: "",
                          highlights: [],
                          sortOrder: education.length + 1,
                        },
                      ])
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#142D50] px-4 py-2 text-xs font-semibold text-[#142D50]"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Qualification</span>
                  </button>
                  <button
                    type="button"
                    onClick={saveEducation}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#142D50] px-5 py-2 text-xs font-semibold text-[#E9C66F]"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Save All</span>
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                {education.map((item, idx) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-[#DCE4ED] bg-[#F4F6F9] p-4 space-y-3"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-sm">
                      <input
                        value={item.degree}
                        onChange={(e) => {
                          const next = [...education];
                          next[idx] = { ...item, degree: e.target.value };
                          setEducation(next);
                        }}
                        placeholder="Degree"
                        className="rounded-lg bg-white border border-[#DCE4ED] px-3 py-2"
                      />
                      <input
                        value={item.institution}
                        onChange={(e) => {
                          const next = [...education];
                          next[idx] = { ...item, institution: e.target.value };
                          setEducation(next);
                        }}
                        placeholder="Institution"
                        className="rounded-lg bg-white border border-[#DCE4ED] px-3 py-2"
                      />
                      <input
                        value={item.period}
                        onChange={(e) => {
                          const next = [...education];
                          next[idx] = { ...item, period: e.target.value };
                          setEducation(next);
                        }}
                        placeholder="Period"
                        className="rounded-lg bg-white border border-[#DCE4ED] px-3 py-2"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setEducation(education.filter((e) => e.id !== item.id))
                        }
                        className="inline-flex items-center justify-center gap-1 rounded-lg bg-red-50 text-red-700 border border-red-200 px-3 py-2 text-xs font-semibold"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                    <textarea
                      rows={2}
                      value={item.description}
                      onChange={(e) => {
                        const next = [...education];
                        next[idx] = { ...item, description: e.target.value };
                        setEducation(next);
                      }}
                      placeholder="Description"
                      className="w-full rounded-lg bg-white border border-[#DCE4ED] px-3 py-2 text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "experience" && (
            <div className="rounded-2xl bg-white border border-[#DCE4ED] p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-serif-display text-xl font-semibold text-[#142D50]">
                  Professional Experience Management
                </h2>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setExperience([
                        ...experience,
                        {
                          id: `work-${Date.now()}`,
                          role: "New Role",
                          institution: "Institution",
                          location: "Odisha",
                          period: "2026–Present",
                          isCurrent: false,
                          description: "",
                          highlights: [],
                          sortOrder: experience.length + 1,
                        },
                      ])
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#142D50] px-4 py-2 text-xs font-semibold text-[#142D50]"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Experience</span>
                  </button>
                  <button
                    type="button"
                    onClick={saveExperience}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#142D50] px-5 py-2 text-xs font-semibold text-[#E9C66F]"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Save All</span>
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                {experience.map((item, idx) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-[#DCE4ED] bg-[#F4F6F9] p-4 space-y-3"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-sm">
                      <input
                        value={item.role}
                        onChange={(e) => {
                          const next = [...experience];
                          next[idx] = { ...item, role: e.target.value };
                          setExperience(next);
                        }}
                        placeholder="Role"
                        className="rounded-lg bg-white border border-[#DCE4ED] px-3 py-2"
                      />
                      <input
                        value={item.institution}
                        onChange={(e) => {
                          const next = [...experience];
                          next[idx] = { ...item, institution: e.target.value };
                          setExperience(next);
                        }}
                        placeholder="Institution"
                        className="rounded-lg bg-white border border-[#DCE4ED] px-3 py-2"
                      />
                      <input
                        value={item.period}
                        onChange={(e) => {
                          const next = [...experience];
                          next[idx] = { ...item, period: e.target.value };
                          setExperience(next);
                        }}
                        placeholder="Period"
                        className="rounded-lg bg-white border border-[#DCE4ED] px-3 py-2"
                      />
                      <div className="flex items-center justify-between gap-2">
                        <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#142D50]">
                          <input
                            type="checkbox"
                            checked={item.isCurrent}
                            onChange={(e) => {
                              const next = [...experience];
                              next[idx] = {
                                ...item,
                                isCurrent: e.target.checked,
                              };
                              setExperience(next);
                            }}
                          />
                          Current
                        </label>
                        <button
                          type="button"
                          onClick={() =>
                            setExperience(
                              experience.filter((e) => e.id !== item.id)
                            )
                          }
                          className="rounded-lg bg-red-50 text-red-700 border border-red-200 p-2"
                          aria-label="Remove role"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <textarea
                      rows={2}
                      value={item.description}
                      onChange={(e) => {
                        const next = [...experience];
                        next[idx] = { ...item, description: e.target.value };
                        setExperience(next);
                      }}
                      placeholder="Description"
                      className="w-full rounded-lg bg-white border border-[#DCE4ED] px-3 py-2 text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "publications" && (
            <div className="space-y-6">
              <form
                onSubmit={addPublication}
                className="rounded-2xl bg-white border border-[#DCE4ED] p-6 space-y-4"
              >
                <h2 className="font-serif-display text-xl font-semibold text-[#142D50]">
                  Add Verified Publication
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <input
                    required
                    value={newPub.title}
                    onChange={(e) =>
                      setNewPub({ ...newPub, title: e.target.value })
                    }
                    placeholder="Publication Title *"
                    className="sm:col-span-2 rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                  />
                  <input
                    required
                    value={newPub.authors}
                    onChange={(e) =>
                      setNewPub({ ...newPub, authors: e.target.value })
                    }
                    placeholder="Authors *"
                    className="rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                  />
                  <input
                    required
                    value={newPub.journal}
                    onChange={(e) =>
                      setNewPub({ ...newPub, journal: e.target.value })
                    }
                    placeholder="Journal Name *"
                    className="rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                  />
                  <input
                    type="number"
                    value={newPub.year}
                    onChange={(e) =>
                      setNewPub({ ...newPub, year: Number(e.target.value) })
                    }
                    placeholder="Year"
                    className="rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                  />
                  <input
                    value={newPub.doi}
                    onChange={(e) =>
                      setNewPub({ ...newPub, doi: e.target.value })
                    }
                    placeholder="DOI (e.g., 10.5281/zenodo...)"
                    className="rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                  />
                  <input
                    value={newPub.externalUrl}
                    onChange={(e) =>
                      setNewPub({ ...newPub, externalUrl: e.target.value })
                    }
                    placeholder="Publication URL"
                    className="rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                  />
                  <input
                    value={newPub.category}
                    onChange={(e) =>
                      setNewPub({ ...newPub, category: e.target.value })
                    }
                    placeholder="Category"
                    className="rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                  />
                  <textarea
                    rows={3}
                    value={newPub.abstract}
                    onChange={(e) =>
                      setNewPub({ ...newPub, abstract: e.target.value })
                    }
                    placeholder="Abstract"
                    className="sm:col-span-2 rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                  />
                </div>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-full bg-[#142D50] px-5 py-2.5 text-xs font-semibold text-[#E9C66F]"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Publication</span>
                </button>
              </form>

              <div className="rounded-2xl bg-white border border-[#DCE4ED] p-6 space-y-3">
                <h3 className="font-serif-display text-lg font-semibold text-[#142D50]">
                  Current Publications ({db.publications.length})
                </h3>
                {db.publications.map((pub) => (
                  <div
                    key={pub.id}
                    className="flex items-start justify-between gap-4 rounded-xl bg-[#F4F6F9] border border-[#DCE4ED] p-4"
                  >
                    <div>
                      <div className="text-xs font-semibold text-[#D6AA46]">
                        {pub.year} • {pub.journal}
                      </div>
                      <div className="text-sm font-semibold text-[#142D50]">
                        {pub.title}
                      </div>
                      <div className="text-xs text-[#64748B] mt-0.5">
                        {pub.authors}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => deletePublication(pub.id)}
                      className="rounded-lg bg-red-50 text-red-700 border border-red-200 p-2 shrink-0"
                      aria-label="Delete publication"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "gallery" && (
            <div className="space-y-6">
              <form
                onSubmit={addGalleryItem}
                className="rounded-2xl bg-white border border-[#DCE4ED] p-6 space-y-4"
              >
                <h2 className="font-serif-display text-xl font-semibold text-[#142D50]">
                  Add Gallery Photograph
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <input
                    required
                    value={newGal.title}
                    onChange={(e) =>
                      setNewGal({ ...newGal, title: e.target.value })
                    }
                    placeholder="Title *"
                    className="rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                  />
                  <select
                    value={newGal.category}
                    onChange={(e) =>
                      setNewGal({
                        ...newGal,
                        category: e.target.value as GalleryCategory,
                      })
                    }
                    className="rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                  >
                    {GALLERY_CATS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <input
                    required
                    value={newGal.imageUrl}
                    onChange={(e) =>
                      setNewGal({ ...newGal, imageUrl: e.target.value })
                    }
                    placeholder="Image Path or HTTPS URL *"
                    className="sm:col-span-2 rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                  />
                  <input
                    value={newGal.dateLabel}
                    onChange={(e) =>
                      setNewGal({ ...newGal, dateLabel: e.target.value })
                    }
                    placeholder="Date Label"
                    className="rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                  />
                  <input
                    value={newGal.location}
                    onChange={(e) =>
                      setNewGal({ ...newGal, location: e.target.value })
                    }
                    placeholder="Location"
                    className="rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                  />
                  <textarea
                    rows={2}
                    value={newGal.caption}
                    onChange={(e) =>
                      setNewGal({ ...newGal, caption: e.target.value })
                    }
                    placeholder="Caption"
                    className="sm:col-span-2 rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#142D50] px-5 py-2.5 text-xs font-semibold text-[#E9C66F]"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Gallery Item</span>
                </button>
              </form>

              <div className="rounded-2xl bg-white border border-[#DCE4ED] p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {db.gallery.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-xl bg-[#F4F6F9] border border-[#DCE4ED] p-3.5"
                  >
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold text-[#D6AA46]">
                        {item.category}
                      </div>
                      <div className="text-sm font-semibold text-[#142D50] truncate">
                        {item.title}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteGalleryItem(item.id)}
                      className="rounded-lg bg-red-50 text-red-700 border border-red-200 p-2 shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "blog" && (
            <div className="space-y-6">
              <form
                onSubmit={addBlogPost}
                className="rounded-2xl bg-white border border-[#DCE4ED] p-6 space-y-4"
              >
                <h2 className="font-serif-display text-xl font-semibold text-[#142D50]">
                  Publish Knowledge Centre Article
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <input
                    required
                    value={newPost.title}
                    onChange={(e) =>
                      setNewPost({ ...newPost, title: e.target.value })
                    }
                    placeholder="Article Title *"
                    className="rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                  />
                  <select
                    value={newPost.category}
                    onChange={(e) =>
                      setNewPost({
                        ...newPost,
                        category: e.target.value as BlogCategory,
                      })
                    }
                    className="rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                  >
                    {BLOG_CATS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <input
                    required
                    value={newPost.excerpt}
                    onChange={(e) =>
                      setNewPost({ ...newPost, excerpt: e.target.value })
                    }
                    placeholder="Short Clinical Summary / Excerpt *"
                    className="sm:col-span-2 rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                  />
                  <textarea
                    rows={4}
                    required
                    value={newPost.bodyText}
                    onChange={(e) =>
                      setNewPost({ ...newPost, bodyText: e.target.value })
                    }
                    placeholder="Article body paragraphs (separate paragraphs with a blank line) *"
                    className="sm:col-span-2 rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                  />
                  <textarea
                    rows={2}
                    value={newPost.referencesText}
                    onChange={(e) =>
                      setNewPost({ ...newPost, referencesText: e.target.value })
                    }
                    placeholder="Medical References (one per line)"
                    className="sm:col-span-2 rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                  />
                  <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#142D50]">
                    <input
                      type="checkbox"
                      checked={newPost.featured}
                      onChange={(e) =>
                        setNewPost({ ...newPost, featured: e.target.checked })
                      }
                    />
                    Featured Article
                  </label>
                  <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#142D50]">
                    <input
                      type="checkbox"
                      checked={newPost.reviewedAndApproved}
                      onChange={(e) =>
                        setNewPost({
                          ...newPost,
                          reviewedAndApproved: e.target.checked,
                        })
                      }
                    />
                    Clinically Reviewed &amp; Approved for Publication
                  </label>
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#142D50] px-5 py-2.5 text-xs font-semibold text-[#E9C66F]"
                >
                  <Plus className="w-4 h-4" />
                  <span>Save Article</span>
                </button>
              </form>

              <div className="rounded-2xl bg-white border border-[#DCE4ED] p-6 space-y-3">
                {db.blogPosts.map((post) => (
                  <div
                    key={post.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#F4F6F9] border border-[#DCE4ED] p-4"
                  >
                    <div>
                      <div className="text-[11px] font-bold text-[#D6AA46]">
                        {post.category} • {post.publishedAt}
                      </div>
                      <div className="text-sm font-semibold text-[#142D50]">
                        {post.title}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleBlogApproval(post)}
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          post.reviewedAndApproved
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {post.reviewedAndApproved
                          ? "Approved / Live"
                          : "Draft / Unapproved"}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteBlogPost(post.id)}
                        className="rounded-lg bg-red-50 text-red-700 border border-red-200 p-2"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "appointments" && (
            <div className="rounded-2xl bg-white border border-[#DCE4ED] p-6 space-y-4">
              <h2 className="font-serif-display text-xl font-semibold text-[#142D50]">
                Appointment Enquiries ({db.appointments.length})
              </h2>
              {db.appointments.length === 0 ? (
                <p className="text-sm text-[#64748B]">
                  No appointment enquiries submitted yet.
                </p>
              ) : (
                <div className="space-y-4">
                  {db.appointments.map((appt) => (
                    <div
                      key={appt.id}
                      className="rounded-xl bg-[#F4F6F9] border border-[#DCE4ED] p-4 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="font-mono text-xs font-bold text-[#142D50] bg-[#EAF3FC] px-2.5 py-1 rounded-full mr-2">
                            {appt.trackingCode}
                          </span>
                          <strong className="text-sm text-[#142D50]">
                            {appt.patientName}
                          </strong>
                        </div>
                        <select
                          value={appt.status}
                          onChange={(e) =>
                            updateAppointment(appt.id, {
                              status: e.target.value as AppointmentStatus,
                            })
                          }
                          className="rounded-lg bg-white border border-[#DCE4ED] px-3 py-1.5 text-xs font-semibold text-[#142D50]"
                        >
                          {APPT_STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-[#263B55]">
                        <div>Phone: {appt.phone}</div>
                        <div>Email: {appt.email}</div>
                        <div>
                          Preferred: {appt.preferredDate} ({appt.preferredTime})
                        </div>
                      </div>
                      <div className="text-xs text-[#64748B]">
                        Type: {appt.consultationType}
                        {appt.message ? ` — "${appt.message}"` : ""}
                      </div>

                      <div className="flex gap-2">
                        <input
                          defaultValue={appt.adminNotes}
                          onBlur={(e) =>
                            updateAppointment(appt.id, {
                              adminNotes: e.target.value,
                            })
                          }
                          placeholder="Add office/admin note (saves on blur)..."
                          className="flex-1 rounded-lg bg-white border border-[#DCE4ED] px-3 py-1.5 text-xs"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === "contacts" && (
            <div className="rounded-2xl bg-white border border-[#DCE4ED] p-6 space-y-4">
              <h2 className="font-serif-display text-xl font-semibold text-[#142D50]">
                Contact Enquiries ({db.contacts.length})
              </h2>
              {db.contacts.length === 0 ? (
                <p className="text-sm text-[#64748B]">
                  No contact messages received yet.
                </p>
              ) : (
                <div className="space-y-4">
                  {db.contacts.map((c) => (
                    <div
                      key={c.id}
                      className="rounded-xl bg-[#F4F6F9] border border-[#DCE4ED] p-4 space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <strong className="text-sm text-[#142D50]">
                            {c.name}
                          </strong>{" "}
                          <span className="text-xs text-[#64748B]">
                            ({c.email}
                            {c.phone ? ` • ${c.phone}` : ""})
                          </span>
                        </div>
                        <select
                          value={c.status}
                          onChange={(e) =>
                            updateContact(c.id, {
                              status: e.target.value as ContactStatus,
                            })
                          }
                          className="rounded-lg bg-white border border-[#DCE4ED] px-3 py-1.5 text-xs font-semibold text-[#142D50]"
                        >
                          {CONTACT_STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="text-xs font-semibold text-[#D6AA46]">
                        {c.subject}
                      </div>
                      <p className="text-xs text-[#263B55]">{c.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === "seo" && (
            <div className="rounded-2xl bg-white border border-[#DCE4ED] p-6 space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-serif-display text-xl font-semibold text-[#142D50]">
                  SEO Settings &amp; Website Content
                </h2>
                <button
                  type="button"
                  onClick={saveSeoAndContent}
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-full bg-[#142D50] border border-[#D6AA46] px-5 py-2 text-xs font-semibold text-[#E9C66F]"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>{saving ? "Saving..." : "Save SEO & Content"}</span>
                </button>
              </div>

              <div className="space-y-4 text-sm">
                <div>
                  <label className="block text-xs font-semibold text-[#142D50] mb-1">
                    SEO Page Title
                  </label>
                  <input
                    value={seo.siteTitle}
                    onChange={(e) =>
                      setSeo({ ...seo, siteTitle: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#142D50] mb-1">
                    Meta Description
                  </label>
                  <textarea
                    rows={2}
                    value={seo.metaDescription}
                    onChange={(e) =>
                      setSeo({ ...seo, metaDescription: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#142D50] mb-1">
                    Canonical Base URL
                  </label>
                  <input
                    value={seo.canonicalBaseUrl}
                    onChange={(e) =>
                      setSeo({ ...seo, canonicalBaseUrl: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                  />
                </div>

                <div className="h-px w-full gold-hairline" />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#142D50] mb-1">
                      Hero Primary CTA
                    </label>
                    <input
                      value={siteContent.heroPrimaryCta}
                      onChange={(e) =>
                        setSiteContent({
                          ...siteContent,
                          heroPrimaryCta: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#142D50] mb-1">
                      Appointment Section Heading
                    </label>
                    <input
                      value={siteContent.appointmentHeading}
                      onChange={(e) =>
                        setSiteContent({
                          ...siteContent,
                          appointmentHeading: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#142D50] mb-1">
                    Medical Disclaimer
                  </label>
                  <textarea
                    rows={3}
                    value={siteContent.medicalDisclaimer}
                    onChange={(e) =>
                      setSiteContent({
                        ...siteContent,
                        medicalDisclaimer: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-[#DCE4ED] px-3.5 py-2"
                  />
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
