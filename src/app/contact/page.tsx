import React from "react";
import { getPublicCmsData } from "@/lib/cms";
import { Navbar } from "@/components/Navbar";
import { ContactSection } from "@/components/ContactSection";
import { AppointmentSection } from "@/components/AppointmentSection";
import { Footer } from "@/components/Footer";

export default async function ContactPage() {
  const cms = await getPublicCmsData();

  return (
    <>
      <Navbar
        doctorName={cms.profile.fullName.toUpperCase()}
        qualifications={cms.profile.qualifications}
        designation={cms.profile.currentPosition}
      />
      <main className="flex-1 pt-20">
        <ContactSection
          profile={cms.profile}
          siteContent={cms.siteContent}
        />
        <AppointmentSection
          profile={cms.profile}
          siteContent={cms.siteContent}
        />
      </main>
      <Footer profile={cms.profile} siteContent={cms.siteContent} />
    </>
  );
}
