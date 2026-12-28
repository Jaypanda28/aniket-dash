import React from "react";
import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";
import { getPublicCmsData } from "@/lib/cms";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default async function PrivacyPolicyPage() {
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
              <Shield className="w-4 h-4" />
              <span>Governance &amp; Privacy</span>
            </div>
            <h1 className="font-serif-display text-3xl font-bold text-[#142D50]">
              Privacy Policy
            </h1>
            <div className="h-px w-full gold-hairline" />
            <p className="text-sm sm:text-base leading-relaxed text-[#263B55]">
              {cms.siteContent.privacyPolicy}
            </p>
            <p className="text-sm leading-relaxed text-[#64748B]">
              For questions regarding data stewardship or removal of submitted
              appointment or contact enquiries, please reach out via the{" "}
              <Link href="/contact" className="text-[#142D50] font-semibold underline">
                Contact Page
              </Link>
              .
            </p>
          </div>
        </div>
      </main>
      <Footer profile={cms.profile} siteContent={cms.siteContent} />
    </>
  );
}
