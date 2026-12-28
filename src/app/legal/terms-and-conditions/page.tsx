import React from "react";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import { getPublicCmsData } from "@/lib/cms";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default async function TermsPage() {
  const cms = await getPublicCmsData();
  return (
    <>
      <Navbar
        doctorName={cms.profile.fullName.toUpperCase()}
        qualifications={cms.profile.qualifications}
        designation={cms.profile.currentPosition}
      />
      <main className="flex-1 pt-28 pb-20 bg-[#F4F6F9]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#142D50] hover:text-[#D6AA46] mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return Home</span>
          </Link>
          <div className="rounded-3xl bg-white border border-[#DCE4ED] p-8 sm:p-10 luxury-shadow space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#D6AA46]">
              <FileText className="w-4 h-4" />
              <span>Usage Terms</span>
            </div>
            <h1 className="font-serif-display text-3xl font-bold text-[#142D50]">
              Terms &amp; Conditions
            </h1>
            <div className="h-px w-full gold-hairline" />
            <p className="text-sm sm:text-base leading-relaxed text-[#263B55]">
              {cms.siteContent.termsAndConditions}
            </p>
          </div>
        </div>
      </main>
      <Footer profile={cms.profile} siteContent={cms.siteContent} />
    </>
  );
}
