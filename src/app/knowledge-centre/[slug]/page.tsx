import React, { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BookMarked,
  Clock,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { getPublicCmsData } from "@/lib/cms";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export async function generateStaticParams() {
  const cms = await getPublicCmsData();
  return cms.blogPosts.map((post) => ({ slug: post.slug }));
}

async function ArticleContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cms = await getPublicCmsData();
  const post = cms.blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const related = cms.blogPosts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <Navbar
        doctorName={cms.profile.fullName.toUpperCase()}
        qualifications={cms.profile.qualifications}
        designation={cms.profile.currentPosition}
      />

      <main className="flex-1 pt-24 pb-20 bg-[#F4F6F9]">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/knowledge-centre"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#142D50] hover:text-[#D6AA46] mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Knowledge Centre</span>
          </Link>

          <div className="rounded-3xl bg-white border border-[#DCE4ED] overflow-hidden luxury-shadow">
            <div className="relative h-64 sm:h-80 w-full bg-[#142D50]">
              <Image
                src={post.coverImage}
                alt={post.title}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#102541]/85 via-[#102541]/25 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="inline-block rounded-full bg-[#D6AA46] px-3.5 py-1 text-xs font-bold text-[#102541] mb-3">
                  {post.category}
                </span>
                <h1 className="font-serif-display text-2xl sm:text-4xl font-bold text-white leading-tight">
                  {post.title}
                </h1>
              </div>
            </div>

            <div className="p-6 sm:p-10 space-y-8">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#DCE4ED]">
                <div className="flex items-center gap-3">
                  <div className="relative h-12 w-12 rounded-full overflow-hidden border-2 border-[#D6AA46]">
                    <Image
                      src={cms.profile.heroImageUrl}
                      alt={post.authorName}
                      fill
                      sizes="48px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#142D50]">
                      {post.authorName}
                    </div>
                    <div className="text-xs text-[#64748B]">
                      {post.authorRole}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs text-[#64748B]">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#EAF3FC] px-3 py-1 font-semibold text-[#142D50]">
                    <Clock className="w-3.5 h-3.5 text-[#D6AA46]" />
                    {post.readingTimeMinutes} min read
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#EAF3FC] px-3 py-1 font-semibold text-[#142D50]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#D6AA46]" />
                    Reviewed Content
                  </span>
                  <span>{post.publishedAt}</span>
                </div>
              </div>

              <p className="font-editorial text-xl sm:text-2xl italic text-[#142D50] leading-relaxed border-l-4 border-[#D6AA46] pl-5">
                {post.excerpt}
              </p>

              <div className="space-y-5 text-base leading-[1.85] text-[#263B55]">
                {post.content.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {post.medicalReferences.length > 0 && (
                <div className="rounded-2xl bg-[#EAF3FC]/70 border border-[#DCE4ED] p-6 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#142D50]">
                    <BookMarked className="w-4 h-4 text-[#D6AA46]" />
                    <span>Medical &amp; Academic References</span>
                  </div>
                  <ol className="list-decimal list-inside space-y-2 text-xs sm:text-sm text-[#263B55]">
                    {post.medicalReferences.map((ref, idx) => (
                      <li key={idx}>{ref}</li>
                    ))}
                  </ol>
                </div>
              )}

              <div className="rounded-2xl bg-[#F4F6F9] border border-[#D6AA46]/50 p-5 flex items-start gap-3 text-xs text-[#64748B]">
                <ShieldAlert className="w-5 h-5 text-[#D6AA46] shrink-0 mt-0.5" />
                <p>{cms.siteContent.medicalDisclaimer}</p>
              </div>

              {post.tags.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <UserCheck className="w-4 h-4 text-[#D6AA46]" />
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#EAF3FC] px-3 py-1 text-xs font-medium text-[#142D50]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {related.length > 0 && (
            <div className="mt-14">
              <h2 className="font-serif-display text-2xl font-semibold text-[#142D50] mb-6">
                Further Reading
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {related.map((item) => (
                  <Link
                    key={item.id}
                    href={`/knowledge-centre/${item.slug}`}
                    className="rounded-2xl bg-white border border-[#DCE4ED] p-5 hover:border-[#D6AA46] transition"
                  >
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#D6AA46] mb-1.5">
                      {item.category}
                    </div>
                    <h3 className="font-serif-display text-base font-semibold text-[#142D50] leading-snug">
                      {item.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </article>
      </main>

      <Footer profile={cms.profile} siteContent={cms.siteContent} />
    </>
  );
}

export default function KnowledgeArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F4F6F9] flex items-center justify-center text-sm font-semibold text-[#142D50]">
          Loading Article...
        </div>
      }
    >
      <ArticleContent params={params} />
    </Suspense>
  );
}
