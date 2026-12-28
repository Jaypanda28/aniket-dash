import React from "react";
import { getPublicCmsData } from "@/lib/cms";
import { Navbar } from "@/components/Navbar";
import { GalleryShowcase } from "@/components/GalleryShowcase";
import { Footer } from "@/components/Footer";

export default async function GalleryPage() {
  const cms = await getPublicCmsData();

  return (
    <>
      <Navbar
        doctorName={cms.profile.fullName.toUpperCase()}
        qualifications={cms.profile.qualifications}
        designation={cms.profile.currentPosition}
      />
      <main className="flex-1 pt-20">
        <div className="bg-[#EAF3FC] py-12 border-b border-[#DCE4ED]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6AA46]">
              Portfolio Gallery
            </p>
            <h1 className="font-serif-display text-3xl sm:text-5xl font-bold text-[#142D50] mt-2">
              {cms.siteContent.galleryHeading}
            </h1>
          </div>
        </div>
        <GalleryShowcase items={cms.gallery} heading="Curated Visual Archive" />
      </main>
      <Footer profile={cms.profile} siteContent={cms.siteContent} />
    </>
  );
}
