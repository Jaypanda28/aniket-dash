import React from "react";
import { getPublicCmsData } from "@/lib/cms";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ExpertiseSection } from "@/components/ExpertiseSection";
import { EducationExperienceSection } from "@/components/EducationExperienceSection";
import { PublicationsShowcase } from "@/components/PublicationsShowcase";
import { AcademicSection } from "@/components/AcademicSection";
import { GalleryShowcase } from "@/components/GalleryShowcase";
import { AppointmentSection } from "@/components/AppointmentSection";
import { KnowledgeCentreShowcase } from "@/components/KnowledgeCentreShowcase";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default async function HomePage() {
  const cms = await getPublicCmsData();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: cms.profile.fullName,
    honorificPrefix: "Dr.",
    medicalSpecialty: "Psychiatry",
    jobTitle: `${cms.profile.currentPosition}, Department of Psychiatry`,
    worksFor: {
      "@type": "MedicalOrganization",
      name: cms.profile.institution,
    },
    alumniOf: cms.education.map((edu) => ({
      "@type": "EducationalOrganization",
      name: edu.institution,
    })),
    description: cms.seo.metaDescription,
    url: cms.seo.canonicalBaseUrl,
  };

  return (
    <>
      {cms.seo.structuredDataEnabled && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}

      <Navbar
        doctorName={cms.profile.fullName.toUpperCase()}
        qualifications={cms.profile.qualifications}
        designation={cms.profile.currentPosition}
      />

      <main className="flex-1">
        <HeroSection profile={cms.profile} siteContent={cms.siteContent} />
        <AboutSection profile={cms.profile} siteContent={cms.siteContent} />
        <ExpertiseSection
          expertise={cms.expertise}
          siteContent={cms.siteContent}
        />
        <EducationExperienceSection
          education={cms.education}
          experience={cms.experience}
          siteContent={cms.siteContent}
        />
        <PublicationsShowcase
          publications={cms.publications}
          heading={cms.siteContent.publicationsHeading}
          compact
        />
        <AcademicSection
          contributions={cms.academicContributions}
          siteContent={cms.siteContent}
        />
        <GalleryShowcase
          items={cms.gallery}
          heading={cms.siteContent.galleryHeading}
          compact
        />
        <AppointmentSection
          profile={cms.profile}
          siteContent={cms.siteContent}
        />
        <KnowledgeCentreShowcase
          posts={cms.blogPosts}
          heading={cms.siteContent.knowledgeHeading}
          compact
        />
        <ContactSection
          profile={cms.profile}
          siteContent={cms.siteContent}
        />
      </main>

      <Footer profile={cms.profile} siteContent={cms.siteContent} />
    </>
  );
}
