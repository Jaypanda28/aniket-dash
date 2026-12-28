-- PostgreSQL / Supabase Schema for Dr. Aniket Dash Portfolio & Academic CMS
-- Developed by Jovix Technologies, Bhubaneswar

create extension if not exists "pgcrypto";

create table if not exists doctor_profile (
  id uuid primary key default gen_random_uuid(),
  full_name text not null default 'Dr. Aniket Dash',
  qualifications text not null default 'MBBS | MD (Psychiatry)',
  designation text not null default 'Psychiatrist & Medical Academic Professional',
  current_position text not null default 'Assistant Professor (Regular)',
  institution text not null default 'SCB Medical College & Hospital, Cuttack, Odisha',
  hero_badge text not null default 'PSYCHIATRY | CLINICAL PSYCHIATRY | MEDICAL ACADEMICS',
  hero_quote text not null,
  tagline text not null,
  bio_paragraphs jsonb not null default '[]'::jsonb,
  clinical_approach text not null,
  academic_philosophy text not null,
  email text not null default '',
  phone text not null default '',
  whatsapp_number text not null default '',
  consultation_location text not null default 'SCB Medical College & Hospital, Cuttack, Odisha',
  consultation_note text not null default '',
  social_links jsonb not null default '{}'::jsonb,
  hero_image_url text not null default '/images/dr-aniket-hero.jpg',
  about_image_url text not null default '/images/dr-aniket-desk.jpg',
  updated_at timestamptz not null default now()
);

create table if not exists education_items (
  id uuid primary key default gen_random_uuid(),
  degree text not null,
  institution text not null,
  location text not null default '',
  period text not null,
  description text not null default '',
  highlights jsonb not null default '[]'::jsonb,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists experience_items (
  id uuid primary key default gen_random_uuid(),
  role text not null,
  institution text not null,
  location text not null default '',
  period text not null,
  is_current boolean not null default false,
  description text not null default '',
  highlights jsonb not null default '[]'::jsonb,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists publications (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  authors text not null,
  journal text not null,
  year integer not null,
  volume_issue text not null default '',
  doi text not null default '',
  external_url text not null default '',
  pdf_url text not null default '',
  abstract text not null default '',
  category text not null default 'Clinical Psychiatry',
  verified boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists gallery_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  caption text not null default '',
  image_url text not null,
  date_label text not null default '',
  location text not null default '',
  is_genuine_photo boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text not null,
  excerpt text not null,
  content jsonb not null default '[]'::jsonb,
  cover_image text not null,
  author_name text not null default 'Dr. Aniket Dash',
  author_role text not null default 'Assistant Professor (Regular), Psychiatry — SCB Medical College & Hospital',
  reading_time_minutes integer not null default 5,
  published_at date not null default current_date,
  featured boolean not null default false,
  reviewed_and_approved boolean not null default true,
  medical_references jsonb not null default '[]'::jsonb,
  tags jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists appointment_enquiries (
  id uuid primary key default gen_random_uuid(),
  tracking_code text unique not null,
  patient_name text not null,
  phone text not null,
  email text not null,
  preferred_date text not null,
  preferred_time text not null,
  consultation_type text not null,
  message text not null default '',
  status text not null default 'Pending Review',
  admin_notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists contact_enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null default '',
  email text not null,
  subject text not null default 'General Enquiry',
  message text not null,
  status text not null default 'Unread',
  admin_notes text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists seo_settings (
  id uuid primary key default gen_random_uuid(),
  site_title text not null,
  meta_description text not null,
  keywords jsonb not null default '[]'::jsonb,
  og_image text not null default '/images/dr-aniket-hero.jpg',
  canonical_base_url text not null default 'https://draniketdash.in',
  structured_data_enabled boolean not null default true,
  updated_at timestamptz not null default now()
);

create table if not exists site_content (
  id uuid primary key default gen_random_uuid(),
  content jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create index if not exists idx_publications_year on publications (year desc);
create index if not exists idx_blog_posts_slug on blog_posts (slug);
create index if not exists idx_appointments_tracking on appointment_enquiries (tracking_code);
