import React from "react";
import { getPublicCmsData } from "@/lib/cms";
import { Navbar } from "@/components/Navbar";
import { KnowledgeCentreShowcase } from "@/components/KnowledgeCentreShowcase";
import { Footer } from "@/components/Footer";

export default async function KnowledgeCentrePage() {
  const cms = await getPublicCmsData();

  return (
    <>
      <Navbar
        doctorName={cms.profile.fullName.toUpperCase()}
        qualifications={cms.profile.qualifications}
        designation={cms.profile.currentPosition}
      />
      <main className="flex-1 pt-20">
        <div className="bg-[#142D50] text-white py-14 border-b border-[#D6AA46]/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E9C66F]">
              Educational Library
            </p>
            <h1 className="font-serif-display text-3xl sm:text-5xl font-bold mt-2">
              {cms.siteContent.knowledgeHeading}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#EAF3FC]/80 max-w-2xl mx-auto">
              Clinician-reviewed mental health educational articles across core
              psychiatric and wellbeing topics.
            </p>
          </div>
        </div>
        <KnowledgeCentreShowcase
          posts={cms.blogPosts}
          heading="Browse Articles & References"
        />
      </main>
      <Footer profile={cms.profile} siteContent={cms.siteContent} />
    </>
  );
}
