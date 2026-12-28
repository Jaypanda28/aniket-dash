export type GalleryCategory =
  | "Professional Portraits"
  | "Academic Activities"
  | "Medical Conferences"
  | "Professional Events"
  | "Institutional Activities";

export type BlogCategory =
  | "Mental Health Awareness"
  | "Depression and Anxiety"
  | "Neuropsychiatry"
  | "Psychopharmacology"
  | "Substance Use Disorders"
  | "Psychiatry Education"
  | "Mental Wellbeing";

export type AppointmentStatus =
  | "Pending Review"
  | "Confirmed"
  | "Rescheduled"
  | "Completed"
  | "Cancelled";

export type ContactStatus = "Unread" | "In Progress" | "Responded" | "Archived";

export interface SocialLinks {
  orcid?: string;
  googleScholar?: string;
  researchGate?: string;
  linkedin?: string;
}

export interface DoctorProfile {
  fullName: string;
  qualifications: string;
  designation: string;
  currentPosition: string;
  institution: string;
  heroBadge: string;
  heroQuote: string;
  tagline: string;
  bioParagraphs: string[];
  clinicalApproach: string;
  academicPhilosophy: string;
  email: string;
  phone: string;
  whatsappNumber: string;
  consultationLocation: string;
  consultationNote: string;
  socialLinks: SocialLinks;
  heroImageUrl: string;
  aboutImageUrl: string;
}

export interface ExpertiseArea {
  id: string;
  title: string;
  summary: string;
  focusPoints: string[];
  iconName:
    | "Brain"
    | "Stethoscope"
    | "Activity"
    | "Pill"
    | "ShieldCheck"
    | "GraduationCap";
  sortOrder: number;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  description: string;
  highlights: string[];
  sortOrder: number;
}

export interface ExperienceItem {
  id: string;
  role: string;
  institution: string;
  location: string;
  period: string;
  isCurrent: boolean;
  description: string;
  highlights: string[];
  sortOrder: number;
}

export interface Publication {
  id: string;
  title: string;
  authors: string;
  journal: string;
  year: number;
  volumeIssue: string;
  doi: string;
  externalUrl: string;
  pdfUrl: string;
  abstract: string;
  category: string;
  verified: boolean;
  sortOrder: number;
}

export interface AcademicContribution {
  id: string;
  title: string;
  category:
    | "Medical Education"
    | "Teaching Interests"
    | "Psychiatry Training"
    | "Academic Research"
    | "Professional Development";
  summary: string;
  details: string[];
  iconName: "BookOpen" | "Users" | "Award" | "Microscope" | "Compass";
  imageUrl: string;
  sortOrder: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  caption: string;
  imageUrl: string;
  dateLabel: string;
  location: string;
  isGenuinePhoto: boolean;
  sortOrder: number;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: BlogCategory;
  excerpt: string;
  content: string[];
  coverImage: string;
  authorName: string;
  authorRole: string;
  readingTimeMinutes: number;
  publishedAt: string;
  featured: boolean;
  reviewedAndApproved: boolean;
  medicalReferences: string[];
  tags: string[];
}

export interface AppointmentEnquiry {
  id: string;
  trackingCode: string;
  patientName: string;
  phone: string;
  email: string;
  preferredDate: string;
  preferredTime: string;
  consultationType:
    | "In-Person Clinical Enquiry"
    | "Follow-Up Consultation Enquiry"
    | "Academic / Teaching Correspondence"
    | "Substance Use & Recovery Enquiry";
  message: string;
  status: AppointmentStatus;
  adminNotes: string;
  createdAt: string;
  updatedAt: string;
}

export interface ContactEnquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  status: ContactStatus;
  adminNotes: string;
  createdAt: string;
}

export interface SeoSettings {
  siteTitle: string;
  metaDescription: string;
  keywords: string[];
  ogImage: string;
  canonicalBaseUrl: string;
  structuredDataEnabled: boolean;
}

export interface SiteContent {
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  aboutHeading: string;
  aboutSubheading: string;
  expertiseHeading: string;
  expertiseSubheading: string;
  educationHeading: string;
  experienceHeading: string;
  publicationsHeading: string;
  academicHeading: string;
  galleryHeading: string;
  appointmentHeading: string;
  appointmentNotice: string;
  knowledgeHeading: string;
  contactHeading: string;
  footerDescription: string;
  medicalDisclaimer: string;
  privacyPolicy: string;
  termsAndConditions: string;
}

export interface CmsDatabase {
  profile: DoctorProfile;
  expertise: ExpertiseArea[];
  education: EducationItem[];
  experience: ExperienceItem[];
  publications: Publication[];
  academicContributions: AcademicContribution[];
  gallery: GalleryItem[];
  blogPosts: BlogPost[];
  appointments: AppointmentEnquiry[];
  contacts: ContactEnquiry[];
  seo: SeoSettings;
  siteContent: SiteContent;
}
