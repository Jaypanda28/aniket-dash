import type { CmsDatabase } from "./types";

export const INITIAL_CMS_DATA: CmsDatabase = {
  profile: {
    fullName: "Dr. Aniket Dash",
    qualifications: "MBBS | MD (Psychiatry)",
    designation: "Psychiatrist & Medical Academic Professional",
    currentPosition: "Assistant Professor (Regular)",
    institution: "SCB Medical College & Hospital, Cuttack, Odisha",
    heroBadge: "PSYCHIATRY | CLINICAL PSYCHIATRY | MEDICAL ACADEMICS",
    heroQuote:
      "Psychiatrist with postgraduate training in Psychiatry and professional experience as a Senior Resident and Assistant Professor in medical college settings. Currently serving as Assistant Professor (Regular) at SCB Medical College & Hospital, Cuttack.",
    tagline:
      "Advancing Mental Health Through Clinical Practice, Academic Excellence & Compassionate Care.",
    bioParagraphs: [
      "Dr. Aniket Dash is a qualified Psychiatrist and medical academician committed to evidence-informed psychiatric care, postgraduate medical teaching, and clinical research in tertiary healthcare settings.",
      "Having completed his undergraduate medical education (MBBS, 2013–2018) at IMS & SUM Hospital and postgraduate specialization in Psychiatry (MD, 2020–2023) at SCB Medical College & Hospital, Cuttack, Dr. Dash brings strong clinical grounding in general adult psychiatry, neuropsychiatry, psychopharmacology, and substance use disorders.",
      "Following his postgraduate training, he served as a Senior Resident (Post-PG) at SCB Medical College & Hospital, Cuttack (2023–2025) and subsequently as Assistant Professor (Deputation) at PMPMCH, Talcher (2025–2026). In 2026, he returned to his alma mater as Assistant Professor (Regular) in the Department of Psychiatry at SCB Medical College & Hospital, Cuttack.",
    ],
    clinicalApproach:
      "Rooted in careful diagnostic evaluation, empathetic listening, and rational psychopharmacology, his clinical approach integrates biological, psychological, and social dimensions of mental health while preserving patient dignity and confidentiality.",
    academicPhilosophy:
      "Dedicated to nurturing competent, compassionate future physicians and psychiatrists through structured bedside teaching, case-based clinical supervision, and translational mental health research relevant to Indian tertiary-care populations.",
    email: "",
    phone: "",
    whatsappNumber: "",
    consultationLocation:
      "Department of Psychiatry, SCB Medical College & Hospital, Cuttack, Odisha",
    consultationNote:
      "Enquiries submitted through this portal are logged for review. Verified institutional schedules and direct communication channels can be updated via the Admin Portal.",
    socialLinks: {
      orcid: "",
      googleScholar: "",
      researchGate: "",
      linkedin: "",
    },
    heroImageUrl: "/images/dr-aniket-hero.jpg",
    aboutImageUrl: "/images/dr-aniket-desk.jpg",
  },

  expertise: [
    {
      id: "exp-general-adult",
      title: "General Adult Psychiatry",
      summary:
        "Professional interest in comprehensive psychiatric assessment, mood and anxiety spectrum presentations, psychotic disorders, and longitudinal adult mental health care.",
      focusPoints: [
        "Diagnostic formulation & biopsychosocial care",
        "Mood, depressive & anxiety spectrum disorders",
        "Schizophrenia & primary psychotic illnesses",
      ],
      iconName: "Brain",
      sortOrder: 1,
    },
    {
      id: "exp-clinical-psychiatry",
      title: "Clinical Psychiatry",
      summary:
        "Academic and clinical focus on consultation-liaison psychiatry, medical-psychiatric comorbidities such as psychodermatology, and tertiary hospital care pathways.",
      focusPoints: [
        "Consultation-liaison & psychodermatology",
        "Pathway-to-care & early clinical recognition",
        "Integrated medical-psychiatric management",
      ],
      iconName: "Stethoscope",
      sortOrder: 2,
    },
    {
      id: "exp-neuropsychiatry",
      title: "Neuropsychiatry",
      summary:
        "Scholarly interest in brain-behavior relationships, cerebral hemodynamic correlates in psychiatric illness, and neurodevelopmental perspectives.",
      focusPoints: [
        "Neurovascular & cognitive correlates",
        "Perinatal & neurodevelopmental intersections",
        "Organic & secondary neuropsychiatric syndromes",
      ],
      iconName: "Activity",
      sortOrder: 3,
    },
    {
      id: "exp-psychopharmacology",
      title: "Psychopharmacology",
      summary:
        "Commitment to rational, evidence-based prescribing practices, therapeutic monitoring, and individualized medication optimization.",
      focusPoints: [
        "Rational antidepressant & antipsychotic therapy",
        "Safety, tolerability & drug-interaction vigilance",
        "Medication adherence & relapse prevention",
      ],
      iconName: "Pill",
      sortOrder: 4,
    },
    {
      id: "exp-substance-use",
      title: "Substance Use Disorders",
      summary:
        "Focused clinical research and care interest in alcohol dependence, cannabis-related psychosis, detoxification physiology, and sustained abstinence support.",
      focusPoints: [
        "Cannabis-related psychosis & follow-up outcomes",
        "Alcohol dependence & neurovascular recovery",
        "Motivational enhancement & relapse prevention",
      ],
      iconName: "ShieldCheck",
      sortOrder: 5,
    },
    {
      id: "exp-teaching-training",
      title: "Teaching & Training in Psychiatry",
      summary:
        "Active medical educator guiding MBBS undergraduates and psychiatry residents in clinical interviewing, mental status examination, and ethical care.",
      focusPoints: [
        "Undergraduate & postgraduate clinical teaching",
        "Mental status examination & diagnostic rigour",
        "Academic mentorship & research guidance",
      ],
      iconName: "GraduationCap",
      sortOrder: 6,
    },
  ],

  education: [
    {
      id: "edu-md",
      degree: "MD (Psychiatry)",
      institution: "SCB Medical College & Hospital",
      location: "Cuttack, Odisha",
      period: "2020–2023",
      description:
        "Postgraduate specialization in Psychiatry at one of Eastern India's premier tertiary teaching institutions, encompassing inpatient, outpatient, emergency, and consultation-liaison psychiatry.",
      highlights: [
        "Comprehensive postgraduate clinical residency in Psychiatry",
        "Academic seminars, case conferences & clinical research",
      ],
      sortOrder: 1,
    },
    {
      id: "edu-mbbs",
      degree: "MBBS",
      institution: "IMS & SUM Hospital",
      location: "Bhubaneswar, Odisha",
      period: "2013–2018",
      description:
        "Undergraduate medical training building a rigorous foundation in clinical medicine, medical ethics, and foundational behavioral sciences.",
      highlights: [
        "Full undergraduate medical curriculum & clinical rotations",
        "Compulsory rotatory medical internship",
      ],
      sortOrder: 2,
    },
  ],

  experience: [
    {
      id: "work-scb-ap",
      role: "Assistant Professor (Regular)",
      institution: "SCB Medical College & Hospital",
      location: "Cuttack, Odisha",
      period: "2026–Present",
      isCurrent: true,
      description:
        "Serving as regular academic faculty in the Department of Psychiatry, combining clinical care, undergraduate and postgraduate medical education, and institutional clinical research.",
      highlights: [
        "Regular faculty appointment in Psychiatry",
        "Clinical supervision, academic instruction & research",
      ],
      sortOrder: 1,
    },
    {
      id: "work-pmpmch",
      role: "Assistant Professor (Deputation)",
      institution: "PMPMCH, Talcher",
      location: "Talcher, Odisha",
      period: "2025–2026",
      isCurrent: false,
      description:
        "Served on deputation as Assistant Professor in Psychiatry, contributing to clinical psychiatric services, academic instruction, and departmental development.",
      highlights: [
        "Faculty leadership & clinical care delivery",
        "Multi-institutional psychiatric research collaboration",
      ],
      sortOrder: 2,
    },
    {
      id: "work-scb-sr",
      role: "Senior Resident (Post-PG)",
      institution: "SCB Medical College & Hospital",
      location: "Cuttack, Odisha",
      period: "2023–2025",
      isCurrent: false,
      description:
        "Post-MD Senior Residency involving independent clinical responsibilities, acute psychiatric emergency care, ward supervision, and clinical mentoring.",
      highlights: [
        "Post-PG tertiary psychiatric care & emergency liaison",
        "Undergraduate clinical teaching & research publications",
      ],
      sortOrder: 3,
    },
  ],

  publications: [
    {
      id: "pub-cannabis-2024",
      title:
        "Cannabis Related Psychosis Pathway of Care, Psychopathology and Effect of Abstinence and Follow Up",
      authors:
        "Aniket Dash, Sarada Prasanna Swain, Rati Ranjan Sethy, Amiya Ranjan Sahoo, Rakesh Roshan, Dadhi Baman Beriha",
      journal: "International Journal of Pharmaceutical and Clinical Research",
      year: 2024,
      volumeIssue: "Vol. 16, No. 8, pp. 47–52",
      doi: "10.5281/zenodo.13380809",
      externalUrl: "https://doi.org/10.5281/zenodo.13380809",
      pdfUrl: "https://doi.org/10.5281/zenodo.13380809",
      abstract:
        "A clinical investigation conducted at the Mental Health Institute (SCB Medical College & Hospital, Cuttack) examining pathways to care, psychopathological profiles, and the clinical impact of sustained abstinence and structured follow-up among patients presenting with cannabis-related psychosis.",
      category: "Substance Use Disorders",
      verified: true,
      sortOrder: 1,
    },
    {
      id: "pub-ssri-dermatology-2024",
      title:
        "Evaluating the Efficacy of SSRIs in Treating Anxiety and Depression in Dermatology Patients: Focus on Pemphigus and Psoriasis",
      authors:
        "Amiya Ranjan Sahoo, Bhagyasri Pradhan, Rasmita Behera, Aniket Dash, Swoyamsiddha Dash, Manisha Das",
      journal: "International Journal of Current Pharmaceutical Review and Research",
      year: 2024,
      volumeIssue: "Vol. 16, Issue 7",
      doi: "",
      externalUrl: "https://impactfactor.org/PDF/IJCPR/16/IJCPR,Vol16,Issue7,Article16.pdf",
      pdfUrl: "",
      abstract:
        "A prospective one-year study at SCB Medical College, Cuttack evaluating 100 patients with chronic dermatological conditions (pemphigus and psoriasis), demonstrating significant reductions in comorbid anxiety and depression alongside improved quality-of-life outcomes with SSRI therapy and integrated dermatology-psychiatry care.",
      category: "Clinical Psychiatry & Psychodermatology",
      verified: true,
      sortOrder: 2,
    },
    {
      id: "pub-antenatal-2026",
      title:
        "Antenatal Depressive Symptoms and Neurodevelopment Outcomes in Children at 24 Months in a Tertiary Care Hospital: A Prospective Cohort Observational Study",
      authors: "Rati Ranjan Sethy, Aniket Dash, Sanjaya Kumar Pany",
      journal: "Student's Journal of Health Research Africa",
      year: 2026,
      volumeIssue: "Vol. 7, Issue 2",
      doi: "10.51168/sjhrafrica.v7i2.2717",
      externalUrl: "https://doi.org/10.51168/sjhrafrica.v7i2.2717",
      pdfUrl: "",
      abstract:
        "A prospective cohort observational study investigating the association between antenatal maternal depressive symptoms and early childhood neurodevelopmental outcomes assessed at 24 months in a tertiary care hospital setting.",
      category: "Neuropsychiatry & Perinatal Mental Health",
      verified: true,
      sortOrder: 3,
    },
    {
      id: "pub-cbfv-alcohol-2026",
      title:
        "Cerebral Blood Flow Velocity Parameters Among Chronic Alcohol Dependent Patients Following Detoxification: A Cross-Sectional Study",
      authors: "Sanjaya Kumar Pany, Rati Ranjan Sethy, Aniket Dash, S. A. Idrees",
      journal: "Student's Journal of Health Research Africa",
      year: 2026,
      volumeIssue: "Vol. 7, Issue 2",
      doi: "10.51168/62y9f469",
      externalUrl: "https://doi.org/10.51168/62y9f469",
      pdfUrl: "",
      abstract:
        "A cross-sectional Transcranial Doppler ultrasonography study evaluating cerebral blood flow velocity and vascular resistance parameters in patients with Alcohol Dependence Syndrome after medical detoxification, revealing correlations between dependence severity, drinking duration, and middle cerebral artery hemodynamics.",
      category: "Neuropsychiatry & Addiction",
      verified: true,
      sortOrder: 4,
    },
    {
      id: "pub-ai-suicide-2026",
      title:
        "AI-Based Prediction Models for Suicide Risk Assessment and Prevention: A Cross-Sectional Study",
      authors: "Rati Ranjan Sethy, Aniket Dash, Sanjaya Kumar Pany",
      journal: "Student's Journal of Health Research Africa",
      year: 2026,
      volumeIssue: "Vol. 7, Issue 2",
      doi: "10.51168/sjhrafrica.v7i2",
      externalUrl: "https://doi.org/10.51168/sjhrafrica.v7i2",
      pdfUrl: "",
      abstract:
        "A cross-sectional evaluation exploring machine-learning and data-driven frameworks for supportive clinical suicide risk stratification, highlighting both predictive potential and ethical imperatives around clinical oversight and patient privacy.",
      category: "Clinical Psychiatry & Digital Health",
      verified: true,
      sortOrder: 5,
    },
  ],

  academicContributions: [
    {
      id: "acad-med-ed",
      title: "Undergraduate & Postgraduate Medical Education",
      category: "Medical Education",
      summary:
        "Structured clinical teaching and academic instruction within medical college teaching hospitals in Odisha.",
      details: [
        "Competency-based medical education (CBME) psychiatry instruction",
        "Bedside clinical case discussions and mental status examination training",
      ],
      iconName: "BookOpen",
      imageUrl: "/images/art/academic-symposium.svg",
      sortOrder: 1,
    },
    {
      id: "acad-teaching",
      title: "Clinical Interviewing & Diagnostic Mentorship",
      category: "Teaching Interests",
      summary:
        "Fostering empathetic communication, diagnostic clarity, and ethical clinical reasoning among medical trainees.",
      details: [
        "Interactive history-taking and phenomenological assessment",
        "Integrating biopsychosocial formulation into routine clinical practice",
      ],
      iconName: "Users",
      imageUrl: "/images/art/mental-wellbeing-editorial.svg",
      sortOrder: 2,
    },
    {
      id: "acad-training",
      title: "Psychiatry Residency & Ward Supervision",
      category: "Psychiatry Training",
      summary:
        "Guided supervision of junior residents across inpatient wards, consultation-liaison services, and emergency psychiatry.",
      details: [
        "Hands-on guidance in acute psychiatric stabilization",
        "Safe and rational psychopharmacological decision-making",
      ],
      iconName: "Award",
      imageUrl: "/images/art/institutional-heritage.svg",
      sortOrder: 3,
    },
    {
      id: "acad-research",
      title: "Collaborative Clinical Psychiatry Research",
      category: "Academic Research",
      summary:
        "Peer-reviewed scholarly inquiry across addiction psychiatry, psychodermatology, perinatal mental health, and neurovascular correlates.",
      details: [
        "Prospective cohort and cross-sectional hospital-based clinical studies",
        "Interdepartmental collaboration across Psychiatry and Dermatology",
      ],
      iconName: "Microscope",
      imageUrl: "/images/art/neuropsychiatry-editorial.svg",
      sortOrder: 4,
    },
    {
      id: "acad-profdev",
      title: "Continuing Medical Education & Academic Growth",
      category: "Professional Development",
      summary:
        "Ongoing engagement with contemporary diagnostic frameworks, evidence-based guidelines, and academic psychiatry forums.",
      details: [
        "Alignment with ICD-11 and evidence-based clinical practice standards",
        "Academic contribution across state and tertiary medical institutions",
      ],
      iconName: "Compass",
      imageUrl: "/images/art/psychopharmacology-editorial.svg",
      sortOrder: 5,
    },
  ],

  gallery: [
    {
      id: "gal-portrait-studio",
      title: "Dr. Aniket Dash — Official Clinical Portrait",
      category: "Professional Portraits",
      caption:
        "Official professional white-coat portrait of Dr. Aniket Dash, MBBS, MD (Psychiatry).",
      imageUrl: "/images/dr-aniket-hero.jpg",
      dateLabel: "Official Portfolio",
      location: "Cuttack, Odisha",
      isGenuinePhoto: true,
      sortOrder: 1,
    },
    {
      id: "gal-portrait-desk",
      title: "Clinical & Academic Consultation Desk",
      category: "Professional Portraits",
      caption:
        "Dr. Aniket Dash seated at his clinical psychiatry consultation and academic study desk.",
      imageUrl: "/images/dr-aniket-desk.jpg",
      dateLabel: "Official Portfolio",
      location: "Department of Psychiatry",
      isGenuinePhoto: true,
      sortOrder: 2,
    },
    {
      id: "gal-acad-lectern",
      title: "Academic Psychiatry & Medical Teaching",
      category: "Academic Activities",
      caption:
        "Representative editorial visual for undergraduate and postgraduate psychiatry academic sessions.",
      imageUrl: "/images/art/academic-symposium.svg",
      dateLabel: "Academic Archive",
      location: "Medical College Teaching Setting",
      isGenuinePhoto: false,
      sortOrder: 3,
    },
    {
      id: "gal-conf-neuro",
      title: "Neuropsychiatry & Clinical Research Forum",
      category: "Medical Conferences",
      caption:
        "Editorial visual highlighting neuropsychiatry, cerebral hemodynamics, and translational mental health inquiry.",
      imageUrl: "/images/art/neuropsychiatry-editorial.svg",
      dateLabel: "Research Focus",
      location: "Academic Psychiatry",
      isGenuinePhoto: false,
      sortOrder: 4,
    },
    {
      id: "gal-event-wellbeing",
      title: "Mental Health Awareness & Community Dialogue",
      category: "Professional Events",
      caption:
        "Editorial artwork symbolizing compassionate mental health outreach and stigma-free clinical care.",
      imageUrl: "/images/art/mental-wellbeing-editorial.svg",
      dateLabel: "Outreach Initiative",
      location: "Odisha",
      isGenuinePhoto: false,
      sortOrder: 5,
    },
    {
      id: "gal-inst-scb",
      title: "Tertiary Medical Institution Heritage",
      category: "Institutional Activities",
      caption:
        "Architectural emblem honoring medical academia and clinical service at tertiary teaching hospitals.",
      imageUrl: "/images/art/institutional-heritage.svg",
      dateLabel: "Institutional Service",
      location: "SCB Medical College & Hospital, Cuttack",
      isGenuinePhoto: false,
      sortOrder: 6,
    },
  ],

  blogPosts: [
    {
      id: "blog-mental-awareness",
      slug: "understanding-mental-health-beyond-stigma",
      title: "Understanding Mental Health Beyond Stigma: Pathways to Timely Care",
      category: "Mental Health Awareness",
      excerpt:
        "Why cultural perceptions shape help-seeking pathways in India and how early, evidence-based psychiatric consultation supports recovery.",
      content: [
        "Mental health conditions are medical conditions involving complex interactions among neurobiology, life stressors, interpersonal environments, and physical health. Yet across many communities, hesitation and social stigma often delay timely clinical consultation.",
        "Clinical observations in Indian tertiary-care psychiatry frequently show that individuals and families explore multiple informal avenues before reaching a mental health specialist. Bridging this gap requires respectful, non-judgmental public education that frames psychiatric care as an essential component of whole-person healthcare.",
        "Recognizing persistent changes in sleep, mood, thinking, perception, or daily functioning early allows clinicians to formulate individualized care plans—combining psychoeducation, supportive psychotherapy, family involvement, and targeted pharmacotherapy when clinically indicated.",
      ],
      coverImage: "/images/art/mental-wellbeing-editorial.svg",
      authorName: "Dr. Aniket Dash",
      authorRole: "Assistant Professor (Regular), Psychiatry — SCB Medical College & Hospital",
      readingTimeMinutes: 4,
      publishedAt: "2026-11-15",
      featured: true,
      reviewedAndApproved: true,
      medicalReferences: [
        "World Health Organization (WHO). World Mental Health Report: Transforming Mental Health for All.",
        "ICD-11 Clinical Descriptions and Diagnostic Requirements for Mental, Behavioural or Neurodevelopmental Disorders.",
      ],
      tags: ["Mental Health Awareness", "Stigma Reduction", "Pathway to Care"],
    },
    {
      id: "blog-depression-anxiety",
      slug: "depression-and-anxiety-in-chronic-medical-illness",
      title: "Depression and Anxiety Alongside Chronic Physical Illness",
      category: "Depression and Anxiety",
      excerpt:
        "Exploring the bidirectional relationship between chronic medical conditions and emotional wellbeing, and the value of integrated care.",
      content: [
        "Living with a chronic or visible medical condition—such as autoimmune dermatological disorders, endocrine disease, or chronic pain—places sustained psychological demands on patients and caregivers alike.",
        "Unrecognized anxiety and depressive symptoms can impair sleep, medication adherence, and overall quality of life. Integrated consultation-liaison psychiatry works collaboratively alongside primary medical and surgical teams to identify emotional distress early.",
        "Evidence-based interventions—including Selective Serotonin Reuptake Inhibitors (SSRIs) where clinically appropriate alongside supportive psychological care—can meaningfully restore daily functioning and emotional resilience.",
      ],
      coverImage: "/images/art/recovery-pathway.svg",
      authorName: "Dr. Aniket Dash",
      authorRole: "Assistant Professor (Regular), Psychiatry — SCB Medical College & Hospital",
      readingTimeMinutes: 5,
      publishedAt: "2026-10-28",
      featured: true,
      reviewedAndApproved: true,
      medicalReferences: [
        "Sahoo AR, Pradhan B, Behera R, Dash A, et al. Evaluating the Efficacy of SSRIs in Treating Anxiety and Depression in Dermatology Patients. IJCPRR. 2024;16(7).",
        "National Institute for Health and Care Excellence (NICE). Depression in Adults with a Chronic Physical Health Problem.",
      ],
      tags: ["Depression", "Anxiety", "Consultation-Liaison", "Psychodermatology"],
    },
    {
      id: "blog-neuropsychiatry",
      slug: "neuropsychiatry-brain-vascular-and-developmental-links",
      title: "Neuropsychiatry: Connecting Brain Function, Development, and Mood",
      category: "Neuropsychiatry",
      excerpt:
        "How modern neuropsychiatric assessment bridges neurology and psychiatry—from neurovascular dynamics to early neurodevelopment.",
      content: [
        "Neuropsychiatry examines how structural, vascular, metabolic, and developmental alterations of the central nervous system express themselves through cognition, emotion, and behavior.",
        "Non-invasive diagnostic tools and longitudinal clinical observation help clinicians understand subtle neurobiological vulnerabilities—whether evaluating cerebral blood flow dynamics following chronic substance exposure or studying how maternal wellbeing shapes early neurodevelopmental trajectories.",
        "A careful neuropsychiatric perspective ensures that medical, neurological, and psychiatric contributors are evaluated together rather than in artificial isolation.",
      ],
      coverImage: "/images/art/neuropsychiatry-editorial.svg",
      authorName: "Dr. Aniket Dash",
      authorRole: "Assistant Professor (Regular), Psychiatry — SCB Medical College & Hospital",
      readingTimeMinutes: 5,
      publishedAt: "2026-10-05",
      featured: false,
      reviewedAndApproved: true,
      medicalReferences: [
        "Pany SK, Sethy RR, Dash A, Idrees SA. Cerebral Blood Flow Velocity Parameters Among Chronic Alcohol Dependent Patients Following Detoxification. SJHRA. 2026.",
        "Sethy RR, Dash A, Pany SK. Antenatal Depressive Symptoms and Neurodevelopment Outcomes in Children at 24 Months. SJHRA. 2026.",
      ],
      tags: ["Neuropsychiatry", "Neurobiology", "Clinical Assessment"],
    },
    {
      id: "blog-psychopharmacology",
      slug: "principles-of-rational-psychopharmacology",
      title: "Principles of Rational Psychopharmacology in Clinical Practice",
      category: "Psychopharmacology",
      excerpt:
        "What patients and medical trainees should understand about evidence-based psychiatric medication, safety monitoring, and follow-up.",
      content: [
        "Psychiatric medications are prescribed to rebalance neurochemical signaling and relieve distressing symptoms so that patients can re-engage with daily life, relationships, and psychological therapies.",
        "Rational psychopharmacology prioritizes an accurate diagnosis first, followed by selecting the lowest effective dose, avoiding unnecessary polypharmacy, monitoring potential adverse effects or medical interactions, and establishing realistic timelines for therapeutic response.",
        "Open communication between clinician and patient—especially before adjusting or discontinuing any prescribed regimen—remains central to safe and effective long-term outcomes.",
      ],
      coverImage: "/images/art/psychopharmacology-editorial.svg",
      authorName: "Dr. Aniket Dash",
      authorRole: "Assistant Professor (Regular), Psychiatry — SCB Medical College & Hospital",
      readingTimeMinutes: 4,
      publishedAt: "2026-09-18",
      featured: false,
      reviewedAndApproved: true,
      medicalReferences: [
        "Stahl SM. Stahl's Essential Psychopharmacology: Neuroscientific Basis and Practical Applications.",
        "Indian Psychiatric Society Clinical Practice Guidelines.",
      ],
      tags: ["Psychopharmacology", "Medication Safety", "Patient Education"],
    },
    {
      id: "blog-substance-use",
      slug: "substance-use-disorders-abstinence-and-recovery",
      title: "Substance Use Disorders: Why Structured Follow-Up and Abstinence Matter",
      category: "Substance Use Disorders",
      excerpt:
        "Clinical insights into cannabis-related psychosis, alcohol dependence, and why sustained follow-up supports neurological and psychiatric recovery.",
      content: [
        "Substance use disorders—including alcohol dependence and cannabis-related psychiatric presentations—affect both acute mental status and longer-term neurobiological resilience.",
        "Clinical follow-up studies demonstrate that sustained abstinence, combined with supportive medical detoxification and motivational interviewing, leads to marked improvements in acute psychotic and affective symptoms.",
        "Recovery is a structured longitudinal process. Compassionate family support, medical follow-up, and relapse-prevention planning empower individuals to rebuild stability without judgement.",
      ],
      coverImage: "/images/art/recovery-pathway.svg",
      authorName: "Dr. Aniket Dash",
      authorRole: "Assistant Professor (Regular), Psychiatry — SCB Medical College & Hospital",
      readingTimeMinutes: 5,
      publishedAt: "2026-08-30",
      featured: false,
      reviewedAndApproved: true,
      medicalReferences: [
        "Dash A, Swain SP, Sethy RR, Sahoo AR, Roshan R, Beriha DB. Cannabis Related Psychosis Pathway of Care, Psychopathology and Effect of Abstinence and Follow Up. IJPCR. 2024;16(8):47-52.",
      ],
      tags: ["Substance Use", "Addiction Psychiatry", "Recovery"],
    },
    {
      id: "blog-psychiatry-education",
      slug: "teaching-compassionate-psychiatry-in-medical-colleges",
      title: "Teaching Compassionate Psychiatry in Modern Medical Education",
      category: "Psychiatry Education",
      excerpt:
        "Reflections on mentoring undergraduate medical students and psychiatry residents in phenomenology, empathy, and clinical ethics.",
      content: [
        "Training future physicians in psychiatry extends far beyond memorizing diagnostic checklists. At its heart, psychiatric education teaches students how to listen deeply, observe behavior carefully, and communicate with calm empathy during moments of human vulnerability.",
        "Within medical college hospitals, bedside teaching and supervised outpatient interactions help learners appreciate how medical illness, family context, and psychological distress intersect.",
        "Strengthening psychiatric literacy across all medical graduates equips every doctor—regardless of future specialty—to recognize distress early and respond with clinical competence and humanity.",
      ],
      coverImage: "/images/art/academic-symposium.svg",
      authorName: "Dr. Aniket Dash",
      authorRole: "Assistant Professor (Regular), Psychiatry — SCB Medical College & Hospital",
      readingTimeMinutes: 4,
      publishedAt: "2026-08-12",
      featured: false,
      reviewedAndApproved: true,
      medicalReferences: [
        "National Medical Commission (NMC). Competency-Based Undergraduate Curriculum for the Indian Medical Graduate.",
      ],
      tags: ["Medical Education", "Psychiatry Training", "Academic Medicine"],
    },
    {
      id: "blog-mental-wellbeing",
      slug: "everyday-foundations-of-mental-wellbeing",
      title: "Everyday Foundations of Mental Wellbeing and Stress Resilience",
      category: "Mental Wellbeing",
      excerpt:
        "Evidence-informed habits—sleep regularity, social connectedness, and mindful pacing—that protect emotional equilibrium.",
      content: [
        "Mental wellbeing is not merely the absence of illness; it is a dynamic capacity to cope with everyday stress, maintain fulfilling relationships, and work meaningfully.",
        "Consistent sleep-wake rhythms, regular physical movement, balanced boundaries with digital media, and authentic social connection serve as biological and psychological anchors during demanding seasons of life.",
        "Just as importantly, recognizing when self-care is no longer sufficient—and reaching out to a qualified mental health professional—is a sign of wisdom and strength.",
      ],
      coverImage: "/images/art/mental-wellbeing-editorial.svg",
      authorName: "Dr. Aniket Dash",
      authorRole: "Assistant Professor (Regular), Psychiatry — SCB Medical College & Hospital",
      readingTimeMinutes: 4,
      publishedAt: "2026-07-24",
      featured: false,
      reviewedAndApproved: true,
      medicalReferences: [
        "World Health Organization. Mental Health: Strengthening Our Response.",
      ],
      tags: ["Mental Wellbeing", "Preventive Psychiatry", "Resilience"],
    },
  ],

  appointments: [],
  contacts: [],

  seo: {
    siteTitle:
      "Dr. Aniket Dash | MBBS, MD (Psychiatry) — Assistant Professor & Psychiatrist",
    metaDescription:
      "Official academic and professional medical portfolio of Dr. Aniket Dash (MBBS, MD Psychiatry), Assistant Professor (Regular) at SCB Medical College & Hospital, Cuttack, Odisha.",
    keywords: [
      "Dr. Aniket Dash",
      "Psychiatrist Cuttack",
      "SCB Medical College Psychiatry",
      "MD Psychiatry Odisha",
      "Assistant Professor Psychiatry",
      "Clinical Psychiatry",
      "Neuropsychiatry",
      "Mental Health Knowledge Centre",
    ],
    ogImage: "/images/dr-aniket-hero.jpg",
    canonicalBaseUrl: "https://draniketdash.in",
    structuredDataEnabled: true,
  },

  siteContent: {
    heroPrimaryCta: "Book an Appointment",
    heroSecondaryCta: "Explore My Expertise",
    aboutHeading: "About Dr. Aniket Dash",
    aboutSubheading:
      "Clinical Discipline, Academic Rigour & Compassionate Mental Healthcare",
    expertiseHeading: "Areas of Professional Interest",
    expertiseSubheading:
      "Clinical and scholarly focus areas shaped by postgraduate psychiatric training and tertiary medical college practice.",
    educationHeading: "Academic Qualifications",
    experienceHeading: "Professional Experience",
    publicationsHeading: "Research & Publications",
    academicHeading: "Academic Contributions",
    galleryHeading: "Gallery & Academic Moments",
    appointmentHeading: "Appointment & Clinical Enquiry",
    appointmentNotice:
      "Submit a consultation or academic enquiry below. Please note that unverified consultation timings or fees are intentionally omitted; confirmed scheduling details are communicated directly following review.",
    knowledgeHeading: "Mental Health Knowledge Centre",
    contactHeading: "Contact & Institutional Affiliation",
    footerDescription:
      "Official academic and professional portfolio of Dr. Aniket Dash (MBBS, MD Psychiatry), Assistant Professor (Regular) at SCB Medical College & Hospital, Cuttack, Odisha.",
    medicalDisclaimer:
      "Information published on this website—including Mental Health Knowledge Centre articles and academic summaries—is provided strictly for educational and informational purposes and does not constitute a direct medical diagnosis, emergency intervention, or substitute for an in-person clinical psychiatric evaluation. In case of an acute psychiatric emergency or crisis, please visit the nearest hospital emergency department or contact emergency medical services immediately.",
    privacyPolicy:
      "Patient and visitor enquiries submitted through the appointment or contact forms (including name, phone number, email, preferred date, and optional notes) are used solely to respond to your enquiry and coordinate requested communication. Submitted records are stored securely and are never sold or shared with third-party marketers.",
    termsAndConditions:
      "By accessing this portfolio and academic resource, you agree that appointment requests represent an enquiry rather than a confirmed clinical booking until acknowledged. Academic publication records link to verified external journals and DOIs. Content may be updated periodically by Dr. Aniket Dash or authorized administrators.",
  },
};
