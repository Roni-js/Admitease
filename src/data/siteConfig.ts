/**
 * Centralised AdmitEase brand, contact, social, and tracking configuration.
 * Replace empty strings with verified business details before publishing live.
 */
const assetUrl = (path: string): string =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

const heroAssetUrl = (filename: string): string =>
  new URL(`../assets/images/${filename}`, import.meta.url).href;

export const MEDIA_ASSETS = {
  logo: assetUrl('/assets/admitease-logo-transparent.webp'),
  logoDarkBg: assetUrl('/assets/admitease-logo-dark-bg.webp'),
  heroStudents: heroAssetUrl('hero_indian_students_1797854532673.webp'),
  heroStudentsSmall: heroAssetUrl('hero_indian_students_1797854532673-640.webp'),
  heroStudentsMedium: heroAssetUrl('hero_indian_students_1797854532673-960.webp'),
  mbaBusiness: assetUrl('/src/assets/images/course_mba_business_1797854534862.webp'),
  techEngineering: assetUrl('/src/assets/images/course_tech_engineering_1797854535934.webp'),
  pharmacyScience: assetUrl('/src/assets/images/course_pharmacy_science_1797854536572.webp'),
  parentStudent: assetUrl('/src/assets/images/parent_student_guidance_1797854536920.webp'),
  campusCourtyard: assetUrl('/src/assets/images/modern_campus_courtyard_1797854536787.webp'),
  mcaComputing: assetUrl('/src/assets/images/course_mca_computing_1797855992714.webp'),
  mtechResearch: assetUrl('/src/assets/images/course_mtech_research_1797855990353.webp'),
  bcomFinance: assetUrl('/src/assets/images/course_bcom_finance_1797855991322.webp'),
  bhmHospitality: assetUrl('/src/assets/images/course_bhm_hospitality_1797855991929.webp'),
  lawAdvocacy: assetUrl('/src/assets/images/course_law_advocacy_1797855992312.webp'),
  ugPgCampus: assetUrl('/src/assets/images/course_ug_pg_campus_1797855992505.webp'),
  articlePathways: assetUrl('/src/assets/images/article_pathways_guide_1797856335832.webp'),
  articleExamPrep: assetUrl('/src/assets/images/article_exam_prep_1797856337305.webp'),
} as const;

export const SITE_CONFIG = {
  brandName: 'AdmitEase',
  tagline: 'Your Future. Our Guidance.',
  sessionLabel: 'Admissions Open 2027–28',
  description:
    'AdmitEase helps students and parents across India explore suitable colleges, select the right courses, understand eligibility requirements, and navigate admissions with confidence.',
  contact: {
    phone: '+917439132629',
    displayPhone: '+91 74391 32629',
    whatsappNumber: '917439132629',
    whatsappMessage: 'Hello AdmitEase, I would like free admission guidance for the 2027–28 session.',
    officeAddress: 'Configure office address in siteConfig.ts prior to launch',
    officeHours: 'Mon – Sat · 10:00 AM – 7:00 PM IST',
  },
  social: {
    instagram: 'https://www.instagram.com/_admitease/?utm_source=chatgpt.com',
    linkedin: 'https://in.linkedin.com/company/admitease2024?utm_source=chatgpt.com',
    youtube: '',
    facebook: '',
  },
  /**
   * Optional marketing tracking IDs. Scripts activate strictly after explicit user consent.
   */
  tracking: {
    ga4MeasurementId: import.meta.env.VITE_GA4_MEASURE_ID ?? '',
    gtmContainerId: import.meta.env.VITE_GTM_CONTAINER_ID ?? '',
    metaPixelId: import.meta.env.VITE_META_PIXEL_ID ?? '',
    googleAdsConversionId: import.meta.env.VITE_GOOGLE_ADS_CONVERSION_ID ?? '',
    gscVerification: import.meta.env.VITE_GSC_VERIFICATION ?? '',
  },
  /**
   * Set to true only after adding verified testimonials in src/data/testimonials.ts.
   */
  showTestimonialsSection: false,
} as const;
