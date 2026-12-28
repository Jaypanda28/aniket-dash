import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Inter,
  Manrope,
  Playfair_Display,
} from "next/font/google";
import "./globals.css";
import { getPublicCmsData } from "@/lib/cms";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const cms = await getPublicCmsData();
  return {
    title: cms.seo.siteTitle,
    description: cms.seo.metaDescription,
    keywords: cms.seo.keywords,
    metadataBase: new URL(
      cms.seo.canonicalBaseUrl || "https://draniketdash.in"
    ),
    openGraph: {
      title: cms.seo.siteTitle,
      description: cms.seo.metaDescription,
      type: "profile",
      images: [
        {
          url: cms.seo.ogImage || "/images/dr-aniket-hero.jpg",
          width: 1200,
          height: 630,
          alt: `${cms.profile.fullName} — ${cms.profile.qualifications}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: cms.seo.siteTitle,
      description: cms.seo.metaDescription,
    },
  };
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${cormorant.variable} ${manrope.variable} ${inter.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#263B55] selection:bg-[#D6AA46]/25 selection:text-[#102541]">
        {children}
      </body>
    </html>
  );
}
