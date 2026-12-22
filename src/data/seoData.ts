export type SeoPageKind =
  | 'home'
  | 'institution'
  | 'course'
  | 'location'
  | 'blog'
  | 'listing'
  | 'static';

export interface SeoSection {
  heading: string;
  paragraphs: string[];
}

export interface SeoFaq {
  question: string;
  answer: string;
}

export interface SeoLink {
  label: string;
  href: string;
  description?: string;
  meta?: string;
}

export interface SeoPageData {
  kind: SeoPageKind;
  path: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  sections: SeoSection[];
  faqs: SeoFaq[];
  updatedAt: string;
  image?: string;
  breadcrumbs: SeoLink[];
  relatedLinks: SeoLink[];
  listItems?: SeoLink[];
  articleId?: string;
  author?: string;
  officialUrl?: string;
  verificationNotice?: string;
  noindex?: boolean;
}

interface InstitutionSeed {
  slug: string;
  name: string;
  location: string;
  region: 'West Bengal' | 'Bangalore' | 'Mumbai' | 'Bhubaneswar' | 'India';
  category: 'University' | 'Institute' | 'Business School' | 'Medical Institute';
  context: string;
}

interface CourseSeed {
  slug: string;
  name: string;
  code: string;
  description: string;
  eligibility: string;
  exams: string;
  careers: string;
  verificationNote: string;
}

interface LocationSeed {
  slug: string;
  title: string;
  h1: string;
  description: string;
  intro: string;
  scope: string;
  target: string;
}

interface BlogSeed {
  slug: string;
  articleId: string;
  title: string;
  description: string;
  updatedAt: string;
}

const LAST_UPDATED = '2026-12-22';

const INSTITUTIONS: InstitutionSeed[] = [
  {
    slug: 'brainware-university',
    name: 'Brainware University',
    location: 'Barasat, West Bengal',
    region: 'West Bengal',
    category: 'University',
    context:
      'Students commonly research Brainware University for undergraduate and postgraduate study pathways in and around Kolkata. The institution-specific course, fee, approval and admission information below is intentionally held for official-source verification.',
  },
  {
    slug: 'swami-vivekananda-group-of-institutions',
    name: 'Swami Vivekananda Group of Institutions',
    location: 'West Bengal',
    region: 'West Bengal',
    category: 'Institute',
    context:
      'The supplied name can refer to a group or to a specific campus. Confirm the exact legal institution name and campus before relying on an admission notice.',
  },
  {
    slug: 'the-neotia-university',
    name: 'The Neotia University',
    location: 'South 24 Parganas, West Bengal',
    region: 'West Bengal',
    category: 'University',
    context:
      'The Neotia University is researched by students seeking a campus-based university education near Kolkata. Campus, programme and admission details require confirmation from the institution.',
  },
  {
    slug: 'techno-main-salt-lake',
    name: 'Techno Main Salt Lake',
    location: 'Salt Lake, Kolkata',
    region: 'West Bengal',
    category: 'Institute',
    context:
      'Techno Main Salt Lake is a frequently shortlisted engineering and technology institute in Kolkata. Confirm the exact governing body, programme code and current admission route before applying.',
  },
  {
    slug: 'techno-india-university',
    name: 'Techno India University',
    location: 'West Bengal',
    region: 'West Bengal',
    category: 'University',
    context:
      'Students compare Techno India University across technology, management and other multidisciplinary programmes. Official programme names and admission rules must be checked directly.',
  },
  {
    slug: 'techno-international',
    name: 'Techno International',
    location: 'West Bengal',
    region: 'West Bengal',
    category: 'Institute',
    context:
      'The name Techno International may identify more than one institute or campus. Use the exact campus and university affiliation shown on the official notice.',
  },
  {
    slug: 'sister-nivedita-university',
    name: 'Sister Nivedita University',
    location: 'New Town, West Bengal',
    region: 'West Bengal',
    category: 'University',
    context:
      'Sister Nivedita University is commonly considered by students looking for a private university in the Kolkata region. Verify each programme, fee and current admission schedule on official channels.',
  },
  {
    slug: 'jis-university',
    name: 'JIS University',
    location: 'Kolkata region, West Bengal',
    region: 'West Bengal',
    category: 'University',
    context:
      'JIS University serves students comparing private university programmes in and around Kolkata. Programme availability and regulatory approvals should be verified for the selected academic year.',
  },
  {
    slug: 'guru-nanak-institute-of-technology',
    name: 'Guru Nanak Institute of Technology',
    location: 'West Bengal',
    region: 'West Bengal',
    category: 'Institute',
    context:
      'Guru Nanak Institute of Technology is researched for technology and engineering study options. Confirm its current university affiliation and programme-specific admission process.',
  },
  {
    slug: 'narula-institute-of-technology',
    name: 'Narula Institute of Technology',
    location: 'West Bengal',
    region: 'West Bengal',
    category: 'Institute',
    context:
      'Narula Institute of Technology is a recognised search target for engineering admissions. Exact branch availability, entrance route and fee schedule require official confirmation.',
  },
  {
    slug: 'lem-salt-lake',
    name: 'LEM Salt Lake',
    location: 'Salt Lake, Kolkata',
    region: 'West Bengal',
    category: 'Institute',
    context:
      'LEM Salt Lake is an ambiguous supplied name that may refer to a campus or a local institution label. Manual verification is required before publishing programme or admission claims.',
  },
  {
    slug: 'lem-newtown',
    name: 'LEM Newtown',
    location: 'New Town, Kolkata',
    region: 'West Bengal',
    category: 'Institute',
    context:
      'LEM Newtown is an ambiguous supplied name that may refer to a campus or a local institution label. Confirm the legal name and official website before using it for admissions guidance.',
  },
  {
    slug: 'haldia-institute-of-technology',
    name: 'Haldia Institute of Technology',
    location: 'Haldia, West Bengal',
    region: 'West Bengal',
    category: 'Institute',
    context:
      'Haldia Institute of Technology is researched by students considering engineering study in West Bengal. Verify the current admission route, branch list and affiliated university.',
  },
  {
    slug: 'academy-of-technology',
    name: 'Academy of Technology',
    location: 'Hooghly, West Bengal',
    region: 'West Bengal',
    category: 'Institute',
    context:
      'Academy of Technology is commonly compared for engineering and technology programmes. Confirm the current programme list, affiliation and admission notices before applying.',
  },
  {
    slug: 'iq-city-institute-of-medical-science',
    name: 'IQ City Institute of Medical Science',
    location: 'Durgapur, West Bengal',
    region: 'West Bengal',
    category: 'Medical Institute',
    context:
      'The exact legal name, programme scope and regulatory approvals for IQ City Institute of Medical Science require direct official verification.',
  },
  {
    slug: 'dr-b-c-roy-institute-of-medical-science',
    name: 'Dr. B. C. Roy Institute of Medical Science',
    location: 'West Bengal',
    region: 'West Bengal',
    category: 'Medical Institute',
    context:
      'The supplied name may refer to a medical institute or a similarly named campus. Confirm the exact legal name and official website before publishing admission information.',
  },
  {
    slug: 'sanaka-institute-of-medical-science',
    name: 'Sanaka Institute of Medical Science',
    location: 'West Bengal',
    region: 'West Bengal',
    category: 'Medical Institute',
    context:
      'The exact legal name, campus and programme scope for Sanaka Institute of Medical Science require official-source verification.',
  },
  {
    slug: 'regent-institute',
    name: 'Regent Institute',
    location: 'West Bengal',
    region: 'West Bengal',
    category: 'Institute',
    context:
      'Regent Institute is ambiguous without a campus or governing body. Confirm the exact institution name and official website before using this page for admissions guidance.',
  },
  {
    slug: 'amity-university',
    name: 'Amity University',
    location: 'India',
    region: 'India',
    category: 'University',
    context:
      'Amity University has multiple campuses and programme offerings. This page intentionally avoids campus-specific claims until the correct campus and official notice are selected.',
  },
  {
    slug: 'scaler-b-school',
    name: 'Scaler B-School',
    location: 'India',
    region: 'India',
    category: 'Business School',
    context:
      'Scaler B-School is a current search target for management study. Confirm the official programme title, degree or diploma status, duration and approval details before applying.',
  },
  {
    slug: 'masters-union',
    name: "Masters' Union",
    location: 'India',
    region: 'India',
    category: 'Business School',
    context:
      'Masters’ Union is researched by management applicants. The exact programme credential, recognition and current admission process must be confirmed from official sources.',
  },
  {
    slug: 'altera',
    name: 'Altera',
    location: 'India',
    region: 'India',
    category: 'Business School',
    context:
      'Altera is ambiguous without a full official institution name. Manual verification is required before publishing programme, recognition or admission claims.',
  },
  {
    slug: 'mdi-murshidabad',
    name: 'MDI Murshidabad',
    location: 'Murshidabad, West Bengal',
    region: 'West Bengal',
    category: 'Business School',
    context:
      'MDI Murshidabad is compared by students seeking management education in West Bengal. Confirm current programme credentials, entrance exam acceptance and fees from official notices.',
  },
  {
    slug: 'imi-kolkata',
    name: 'IMI Kolkata',
    location: 'Kolkata, West Bengal',
    region: 'West Bengal',
    category: 'Business School',
    context:
      'IMI Kolkata is researched for management and postgraduate business programmes. Official programme, entrance exam and fee information should be verified for the selected academic year.',
  },
  {
    slug: 'imi-bhubaneswar',
    name: 'IMI Bhubaneswar',
    location: 'Bhubaneswar, Odisha',
    region: 'Bhubaneswar',
    category: 'Business School',
    context:
      'IMI Bhubaneswar is considered by management applicants targeting eastern India. Confirm current programme credentials, entrance score acceptance and official fee schedule.',
  },
  {
    slug: 'isbr-bangalore',
    name: 'ISBR Bangalore',
    location: 'Bangalore, Karnataka',
    region: 'Bangalore',
    category: 'Business School',
    context:
      'ISBR Bangalore is researched for management study in Karnataka. Verify the exact campus, programme credential and current admission process from official sources.',
  },
  {
    slug: 'itm-navi-mumbai',
    name: 'ITM Navi Mumbai',
    location: 'Navi Mumbai, Maharashtra',
    region: 'Mumbai',
    category: 'Business School',
    context:
      'ITM Navi Mumbai is a location-specific search target for management applicants. Confirm the exact campus and programme credential before relying on an admission notice.',
  },
  {
    slug: 'ubs-mumbai',
    name: 'UBS Mumbai',
    location: 'Mumbai, Maharashtra',
    region: 'Mumbai',
    category: 'Business School',
    context:
      'UBS Mumbai is ambiguous without a full institution name and campus. Manual verification is required before publishing programme or admission claims.',
  },
  {
    slug: 'sandip-university',
    name: 'Sandip University',
    location: 'Nashik, Maharashtra',
    region: 'Mumbai',
    category: 'University',
    context:
      'Sandip University is searched for private university programmes. Confirm the exact campus, programme list and current admission schedule from official channels.',
  },
  {
    slug: 'adamas-university',
    name: 'Adamas University',
    location: 'Barasat, West Bengal',
    region: 'West Bengal',
    category: 'University',
    context:
      'Adamas University is frequently considered by students looking for private university programmes near Kolkata. Programme, fee and admission information require official verification.',
  },
  {
    slug: 'alliance-university',
    name: 'Alliance University',
    location: 'Bangalore, Karnataka',
    region: 'Bangalore',
    category: 'University',
    context:
      'Alliance University is researched by management and multidisciplinary programme applicants in Bangalore. Confirm the current programme list, entrance route and fees from official sources.',
  },
];

const COURSES: CourseSeed[] = [
  {
    slug: 'mba-admission-2027',
    name: 'MBA Admission 2027',
    code: 'MBA',
    description:
      'Independent guidance for students comparing MBA programmes, entrance score requirements, application timelines and course-fit.',
    eligibility:
      'MBA eligibility varies by institution. A recognised bachelor’s degree and any minimum percentage or entrance score must be checked against the official programme notice.',
    exams:
      'Commonly researched examinations include CAT, XAT, MAT, CMAT, SNAP and NMAT, but accepted scores differ by institution.',
    careers:
      'Career outcomes depend on programme quality, specialisation, internship exposure and individual performance.',
    verificationNote:
      'Institution-specific MBA course, fee and entrance information is pending verification.',
  },
  {
    slug: 'bba-admission-2027',
    name: 'BBA Admission 2027',
    code: 'BBA',
    description:
      'A structured starting point for students comparing BBA programmes, subject combinations and undergraduate admission routes.',
    eligibility:
      'Class 12 eligibility and subject requirements vary by institution and should be verified on the official admission notice.',
    exams:
      'Institutions may use merit, CUET or institutional aptitude assessments; acceptance depends on the selected university.',
    careers:
      'Possible pathways include management roles, further study and professional certifications, subject to individual preparation.',
    verificationNote:
      'Institution-specific BBA programme and fee details are pending verification.',
  },
  {
    slug: 'bca-admission-2027',
    name: 'BCA Admission 2027',
    code: 'BCA',
    description:
      'Guidance for students comparing BCA programmes, computing foundations, admission routes and postgraduate pathways.',
    eligibility:
      'Class 12 eligibility and Mathematics or Computer Science requirements differ by institution.',
    exams:
      'Selection may be merit-based or through university-level tests; verify the current official process.',
    careers:
      'Graduates may explore software, web, data, cloud and quality assurance pathways with relevant project experience.',
    verificationNote:
      'Institution-specific BCA availability and fee details are pending verification.',
  },
  {
    slug: 'btech-admission-2027',
    name: 'B.Tech Admission 2027',
    code: 'B.Tech',
    description:
      'Independent support for students comparing B.Tech branches, entrance examinations, counselling and programme fit.',
    eligibility:
      'Class 12 Physics and Mathematics requirements, plus applicable subject and percentage rules, vary by institution.',
    exams:
      'Relevant examinations may include JEE Main, state CETs, CUET or university tests, depending on the institution.',
    careers:
      'Career routes depend on selected branch, practical learning, internships and individual skills.',
    verificationNote:
      'Institution-specific B.Tech branch, fee and admission details are pending verification.',
  },
  {
    slug: 'mbbs-admission-2027',
    name: 'MBBS Admission 2027',
    code: 'MBBS',
    description:
      'A verification-focused guide for students researching MBBS admission routes, eligibility and official counselling processes.',
    eligibility:
      'MBBS eligibility, subject requirements and age rules are governed by current national and institutional regulations.',
    exams:
      'NEET and applicable counselling processes are normally relevant, but current official instructions must be checked.',
    careers:
      'Medical career pathways are long-term and regulated; consult official medical education guidance.',
    verificationNote:
      'No MBBS seat, fee, ranking or placement claim is published until verified.',
  },
  {
    slug: 'pgdm-admission-2027',
    name: 'PGDM Admission 2027',
    code: 'PGDM',
    description:
      'Guidance for comparing PGDM programmes, approvals, diploma status, entrance scores and programme fit.',
    eligibility:
      'PGDM eligibility and accepted entrance examinations vary by autonomous institute.',
    exams:
      'CAT, XAT, MAT, CMAT and institute tests may be considered, subject to official acceptance.',
    careers:
      'Career outcomes depend on programme curriculum, industry exposure and individual performance.',
    verificationNote:
      'AICTE approval, programme status and fee details require official verification.',
  },
  {
    slug: 'mca-admission-2027',
    name: 'MCA Admission 2027',
    code: 'MCA',
    description:
      'A framework for comparing MCA programmes, computing eligibility, entrance routes and postgraduate pathways.',
    eligibility:
      'Bachelor’s degree and Mathematics requirements vary by institution.',
    exams:
      'NIMCET, CUET PG, state exams and university tests may be relevant, depending on the institution.',
    careers:
      'Graduates can explore software, data, cybersecurity and technology roles with appropriate project work.',
    verificationNote:
      'Institution-specific MCA availability and fee details are pending verification.',
  },
  {
    slug: 'nursing-admission-2027',
    name: 'Nursing Admission 2027',
    code: 'Nursing',
    description:
      'Independent information for students researching nursing programmes, regulatory requirements and application routes.',
    eligibility:
      'Nursing eligibility, subject combination and regulatory requirements vary by programme and jurisdiction.',
    exams:
      'Entrance or merit rules depend on the institution and current official notification.',
    careers:
      'Career options depend on the programme level, registration requirements and individual clinical experience.',
    verificationNote:
      'Course level, recognition and clinical training details require official verification.',
  },
  {
    slug: 'pharmacy-admission-2027',
    name: 'Pharmacy Admission 2027',
    code: 'Pharmacy',
    description:
      'A guide for comparing pharmacy programmes, eligibility, entrance routes and regulatory approval status.',
    eligibility:
      'Class 12 subject and percentage rules vary by programme and institution.',
    exams:
      'State CET, CUET or institutional merit routes may apply; verify current official instructions.',
    careers:
      'Pathways can include pharmacy practice, industry, research and higher studies, subject to programme recognition.',
    verificationNote:
      'PCI recognition and institution-specific programme details require official verification.',
  },
  {
    slug: 'engineering-admission-2027',
    name: 'Engineering Admission 2027',
    code: 'Engineering',
    description:
      'A broad admission guide for comparing engineering branches, entrance routes and institution fit.',
    eligibility:
      'Class 12 subject, percentage and entrance requirements differ across institutions.',
    exams:
      'JEE Main, state CETs, CUET and university tests may be relevant depending on the admission route.',
    careers:
      'Engineering outcomes vary by branch, curriculum, practical exposure and individual skills.',
    verificationNote:
      'Branch availability and institution-specific admission details are pending verification.',
  },
  {
    slug: 'medical-admission-2027',
    name: 'Medical Admission 2027',
    code: 'Medical',
    description:
      'A verification-led guide for students researching medical programme options and official admission processes.',
    eligibility:
      'Eligibility and subject requirements depend on the programme and current regulatory instructions.',
    exams:
      'Relevant national, state or institution examinations must be checked against official notices.',
    careers:
      'Medical career pathways are regulated and programme-specific.',
    verificationNote:
      'No medical seat, fee or ranking claim is published without official verification.',
  },
  {
    slug: 'management-admission-2027',
    name: 'Management Admission 2027',
    code: 'Management',
    description:
      'A general framework for comparing management programmes, credentials, entrance scores and career fit.',
    eligibility:
      'Eligibility depends on the programme level, degree or diploma status and institution.',
    exams:
      'Accepted entrance examinations vary significantly by institution.',
    careers:
      'Career outcomes depend on programme quality, industry exposure and individual preparation.',
    verificationNote:
      'Institution-specific management programme and fee details are pending verification.',
  },
];

const LOCATIONS: LocationSeed[] = [
  {
    slug: 'admission-consultancy-kolkata',
    title: 'Admission Consultancy in Kolkata | AdmitEase',
    h1: 'Admission Consultancy in Kolkata',
    description:
      'Independent admission counselling for students comparing colleges and universities in Kolkata and nearby West Bengal.',
    intro:
      'AdmitEase supports students and parents researching college options in Kolkata with structured course, eligibility and application guidance.',
    scope:
      'Counselling support is delivered online and by phone. No physical office address is published until it is verified.',
    target: 'Kolkata',
  },
  {
    slug: 'college-admission-consultant-west-bengal',
    title: 'College Admission Consultant in West Bengal | AdmitEase',
    h1: 'College Admission Consultant in West Bengal',
    description:
      'Independent college admission guidance for students and parents researching programmes across West Bengal.',
    intro:
      'This page helps students compare programme choices, eligibility questions and application steps across West Bengal.',
    scope:
      'AdmitEase is independent and does not guarantee admission or represent a university unless officially verified.',
    target: 'West Bengal',
  },
  {
    slug: 'mba-colleges-bangalore',
    title: 'MBA Colleges in Bangalore | Admission Guidance',
    h1: 'MBA Colleges in Bangalore',
    description:
      'Research MBA options in Bangalore with independent guidance on programme fit, entrance routes and official verification.',
    intro:
      'Bangalore applicants can use this page as a starting point for comparing MBA programme formats and admission requirements.',
    scope:
      'Institution-specific MBA programme details are pending official verification.',
    target: 'Bangalore',
  },
  {
    slug: 'mba-colleges-mumbai',
    title: 'MBA Colleges in Mumbai | Admission Guidance',
    h1: 'MBA Colleges in Mumbai',
    description:
      'Independent guidance for students comparing MBA colleges and management programmes in Mumbai.',
    intro:
      'Mumbai applicants can organise programme comparisons around credential, entrance acceptance, fees and career fit.',
    scope:
      'Institution-specific MBA programme details are pending official verification.',
    target: 'Mumbai',
  },
  {
    slug: 'mba-colleges-bhubaneswar',
    title: 'MBA Colleges in Bhubaneswar | Admission Guidance',
    h1: 'MBA Colleges in Bhubaneswar',
    description:
      'Independent guidance for students comparing MBA colleges and management programmes in Bhubaneswar.',
    intro:
      'This page provides a verification-led framework for researching MBA options in Bhubaneswar.',
    scope:
      'Institution-specific MBA programme details are pending official verification.',
    target: 'Bhubaneswar',
  },
  {
    slug: 'private-universities-india',
    title: 'Private Universities in India | Admission Guidance',
    h1: 'Private Universities in India',
    description:
      'Independent guidance for researching private universities, programmes, admission routes and official information in India.',
    intro:
      'Students comparing private universities should verify recognition, programme approval, total fees and admission instructions.',
    scope:
      'This is a general research page; no university is represented as officially affiliated with AdmitEase.',
    target: 'India',
  },
];

const BLOGS: BlogSeed[] = [
  {
    slug: 'mba-vs-pgdm',
    articleId: 'mba-vs-pgdm',
    title: 'MBA vs PGDM: Understanding the Difference',
    description:
      'Compare MBA degree programmes and PGDM diplomas, recognition, curriculum flexibility and admission planning.',
    updatedAt: '2026-12-22',
  },
  {
    slug: 'bba-vs-bca',
    articleId: 'bba-vs-bca',
    title: 'BBA vs BCA: Which Course Is Right for You?',
    description:
      'Compare BBA and BCA course focus, careers and postgraduate options for students after Class 12.',
    updatedAt: '2026-12-22',
  },
  {
    slug: 'choosing-engineering-college',
    articleId: 'choosing-engineering-college',
    title: 'How to Choose the Right Engineering College',
    description:
      'A practical checklist for comparing engineering colleges, accreditation, laboratories, curriculum and total cost.',
    updatedAt: '2026-12-22',
  },
  {
    slug: 'careers-after-graduation',
    articleId: 'careers-after-graduation',
    title: 'Career Opportunities After Graduation',
    description:
      'Explore postgraduate study, work experience, professional certification and career pathways after graduation.',
    updatedAt: '2026-12-22',
  },
  {
    slug: 'mba-entrance-exams',
    articleId: 'mba-entrance-exams',
    title: 'Understanding MBA Entrance Examinations',
    description:
      'Understand CAT, XAT, MAT, CMAT, SNAP and NMAT preparation and school selection.',
    updatedAt: '2026-12-22',
  },
  {
    slug: 'education-budget-planning',
    articleId: 'education-budget-planning',
    title: 'How to Plan Your Higher Education Budget',
    description:
      'Plan tuition, hostel, loan, scholarship and other higher education costs with a transparent framework.',
    updatedAt: '2026-12-22',
  },
];

function institutionPage(seed: InstitutionSeed): SeoPageData {
  const related = INSTITUTIONS.filter(
    (item) => item.slug !== seed.slug && item.region === seed.region,
  ).slice(0, 4);
  const fallback = INSTITUTIONS.filter((item) => item.slug !== seed.slug).slice(0, 4);
  const relatedItems = (related.length >= 2 ? related : fallback).map((item) => ({
    label: item.name,
    href: `/universities/${item.slug}`,
    description: `${item.category} in ${item.location}`,
  }));

  return {
    kind: 'institution',
    path: `/universities/${seed.slug}`,
    title: `${seed.name} Admission 2027 | Fees, Courses & Eligibility`,
    description: `Explore ${seed.name} admission 2027, course, fee, eligibility and counselling information. Independent guidance from AdmitEase.`,
    h1: `${seed.name} Admission 2027`,
    intro: `${seed.context} AdmitEase provides independent, non-official admission guidance and helps applicants organise the questions they should verify before submitting an application.`,
    sections: [
      {
        heading: `${seed.name} Overview`,
        paragraphs: [
          seed.context,
          `${seed.name} is listed for research in ${seed.location}. This page does not claim official affiliation, accreditation, partnership or guaranteed admission.`,
        ],
      },
      {
        heading: 'Admission 2027 Information',
        paragraphs: [
          'Admission dates, application windows and counselling schedules change by academic year. Confirm the current 2027 notice directly from the institution before making a payment or submitting personal documents.',
          'AdmitEase can help you prepare questions and organise the official documents required for a selected programme.',
        ],
      },
      {
        heading: 'Available Courses',
        paragraphs: [
          'The course list for this institution is pending official-source verification. Do not infer programme availability from a similarly named institution or campus.',
          'After verification, the institution’s official programme names, degree or diploma status and duration should be published here.',
        ],
      },
      {
        heading: 'Fees, Eligibility and Entrance Examinations',
        paragraphs: [
          'Fees, eligibility rules and entrance examination requirements are not published on this page because they have not been verified.',
          'Before applying, check the official fee breakdown, tuition and non-tuition charges, qualifying percentage, subject requirements and accepted entrance scores.',
        ],
      },
      {
        heading: 'Admission Process and Required Documents',
        paragraphs: [
          'The admission process generally includes programme selection, eligibility review, application submission, entrance or merit evaluation, counselling or interview and final document verification.',
          'The exact sequence and document list for this institution must be taken from the current official notice.',
        ],
      },
      {
        heading: 'Placement, Scholarship and Campus Facilities',
        paragraphs: [
          'No placement statistics, salary claims, rankings or scholarship guarantees are published until verified from official or clearly attributable sources.',
          'Hostel, transport, laboratory, library and campus facility information should be checked directly because availability and charges may differ by campus.',
        ],
      },
      {
        heading: 'Information Sources and Last Updated Date',
        paragraphs: [
          'Official institution website reference: pending manual verification.',
          `This page was last reviewed on ${LAST_UPDATED}. It is a verification-led research page, not an official institution announcement.`,
        ],
      },
    ],
    faqs: [
      {
        question: `When will ${seed.name} admission 2027 open?`,
        answer:
          'The opening date is not published until the official 2027 admission notice is verified.',
      },
      {
        question: `What courses are offered by ${seed.name}?`,
        answer:
          'The course list is pending official-source verification. Confirm the exact campus and programme name before applying.',
      },
      {
        question: `What is the ${seed.name} fee structure?`,
        answer:
          'A fee structure is not displayed because verified year-wise tuition and other charges are unavailable.',
      },
      {
        question: 'Can AdmitEase guarantee admission?',
        answer:
          'No. AdmitEase provides independent counselling guidance and does not guarantee admission or represent an institution without verified authorization.',
      },
    ],
    updatedAt: LAST_UPDATED,
    image: '/assets/admitease-logo-transparent.webp',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Universities', href: '/universities' },
      { label: seed.name, href: `/universities/${seed.slug}` },
    ],
    relatedLinks: relatedItems,
    verificationNotice:
      'Manual verification required: exact legal name, campus, official website, course list, approvals and admission details.',
  };
}

function coursePage(seed: CourseSeed): SeoPageData {
  return {
    kind: 'course',
    path: `/courses/${seed.slug}`,
    title: `${seed.name} | Eligibility, Entrance & Counselling`,
    description: `${seed.description} Independent AdmitEase guidance for 2027 admission planning.`,
    h1: seed.name,
    intro: seed.description,
    sections: [
      {
        heading: 'Programme Overview',
        paragraphs: [seed.description, seed.verificationNote],
      },
      {
        heading: 'Eligibility Criteria',
        paragraphs: [seed.eligibility],
      },
      {
        heading: 'Entrance Examinations and Admission Process',
        paragraphs: [
          seed.exams,
          'The application process, counselling sequence and document requirements must be checked against the official admission notice for the selected institution.',
        ],
      },
      {
        heading: 'Career Opportunities',
        paragraphs: [seed.careers],
      },
      {
        heading: 'How to Compare Institutions',
        paragraphs: [
          'Compare recognition, programme credential, curriculum, practical exposure, total cost, location, hostel and return on effort rather than relying on advertising claims.',
          'Institution-specific course availability is intentionally not listed until official sources are verified.',
        ],
      },
      {
        heading: 'Information Verification',
        paragraphs: [
          seed.verificationNote,
          `This page was last reviewed on ${LAST_UPDATED}. Fees, dates and institutional programme details can change.`,
        ],
      },
    ],
    faqs: [
      {
        question: `What is the eligibility for ${seed.code}?`,
        answer: seed.eligibility,
      },
      {
        question: `Which entrance examination is required for ${seed.code}?`,
        answer: seed.exams,
      },
      {
        question: 'Can AdmitEase guarantee admission?',
        answer:
          'No. AdmitEase provides independent counselling guidance and does not guarantee admission.',
      },
    ],
    updatedAt: LAST_UPDATED,
    image: '/assets/admitease-logo-transparent.webp',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Courses', href: '/courses' },
      { label: seed.name, href: `/courses/${seed.slug}` },
    ],
    relatedLinks: COURSES.filter((item) => item.slug !== seed.slug)
      .slice(0, 4)
      .map((item) => ({
        label: item.name,
        href: `/courses/${item.slug}`,
        description: item.description,
      })),
    verificationNotice: seed.verificationNote,
  };
}

function locationPage(seed: LocationSeed): SeoPageData {
  return {
    kind: 'location',
    path: `/locations/${seed.slug}`,
    title: seed.title,
    description: seed.description,
    h1: seed.h1,
    intro: seed.intro,
    sections: [
      {
        heading: `Admission Guidance for ${seed.target}`,
        paragraphs: [seed.intro, seed.scope],
      },
      {
        heading: 'How to Compare Institutions',
        paragraphs: [
          'Start with programme fit, recognised credential, official approval, admission route, total cost and location.',
          'Use official university or college notices to verify course names, fees, eligibility and application deadlines.',
        ],
      },
      {
        heading: 'Counselling Process',
        paragraphs: [
          'AdmitEase helps students organise their preferred course, location, budget and timeline before they submit an enquiry.',
          'Counselling is independent and does not replace the official institution application or selection process.',
        ],
      },
      {
        heading: 'Information Verification',
        paragraphs: [
          seed.scope,
          `This page was last reviewed on ${LAST_UPDATED}.`,
        ],
      },
    ],
    faqs: [
      {
        question: `Does AdmitEase provide admission counselling in ${seed.target}?`,
        answer:
          'AdmitEase provides independent online and phone counselling support. Service availability should be confirmed before booking.',
      },
      {
        question: 'Does AdmitEase guarantee admission?',
        answer:
          'No. Admission is controlled by the institution and applicable examination or counselling authority.',
      },
    ],
    updatedAt: LAST_UPDATED,
    image: '/assets/admitease-logo-transparent.webp',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Locations', href: '/locations' },
      { label: seed.h1, href: `/locations/${seed.slug}` },
    ],
    relatedLinks: LOCATIONS.filter((item) => item.slug !== seed.slug)
      .slice(0, 4)
      .map((item) => ({
        label: item.h1,
        href: `/locations/${item.slug}`,
        description: item.description,
      })),
  };
}

function blogPage(seed: BlogSeed): SeoPageData {
  return {
    kind: 'blog',
    path: `/blog/${seed.slug}`,
    title: `${seed.title} | AdmitEase`,
    description: seed.description,
    h1: seed.title,
    intro: seed.description,
    sections: [],
    faqs: [],
    updatedAt: seed.updatedAt,
    image: '/assets/admitease-logo-transparent.webp',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Blog', href: '/blog' },
      { label: seed.title, href: `/blog/${seed.slug}` },
    ],
    relatedLinks: BLOGS.filter((item) => item.slug !== seed.slug)
      .slice(0, 4)
      .map((item) => ({
        label: item.title,
        href: `/blog/${item.slug}`,
        description: item.description,
      })),
    articleId: seed.articleId,
    author: 'AdmitEase Editorial Team',
  };
}

const STATIC_PAGES: Record<string, SeoPageData> = {
  '/': {
    kind: 'home',
    path: '/',
    title: 'AdmitEase | College Admission Counselling & Guidance in India',
    description:
      'Independent admission counselling for students and parents across India, with course, college and application guidance.',
    h1: 'College Admission Counselling & Guidance',
    intro:
      'AdmitEase helps students and parents organise course choices, eligibility questions and admission next steps.',
    sections: [],
    faqs: [],
    updatedAt: LAST_UPDATED,
    image: '/assets/admitease-logo-transparent.webp',
    breadcrumbs: [{ label: 'Home', href: '/' }],
    relatedLinks: [
      { label: 'Explore universities', href: '/universities' },
      { label: 'Explore courses', href: '/courses' },
      { label: 'Admission counselling', href: '/admission-counselling' },
    ],
  },
  '/universities': {
    kind: 'listing',
    path: '/universities',
    title: 'Universities & Institutions Admission 2027 | AdmitEase',
    description:
      'Explore institution-specific admission 2027 research pages and verify courses, fees, eligibility and official information.',
    h1: 'Universities & Institutions',
    intro:
      'Browse institution-specific research pages. Details are held for manual verification and are not presented as official university announcements.',
    sections: [],
    faqs: [],
    updatedAt: LAST_UPDATED,
    image: '/assets/admitease-logo-transparent.webp',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Universities', href: '/universities' },
    ],
    relatedLinks: [],
    listItems: INSTITUTIONS.map((item) => ({
      label: item.name,
      href: `/universities/${item.slug}`,
      description: `${item.category} · ${item.location}`,
      meta: 'Verification required',
    })),
  },
  '/courses': {
    kind: 'listing',
    path: '/courses',
    title: 'Admission 2027 Courses | MBA, BBA, BCA, B.Tech & More',
    description:
      'Explore course-specific admission 2027 guidance, eligibility, entrance examinations and counselling support.',
    h1: 'Course Admission Guidance',
    intro:
      'Compare course formats and admission questions before selecting an institution. Institution-specific details remain subject to verification.',
    sections: [],
    faqs: [],
    updatedAt: LAST_UPDATED,
    image: '/assets/admitease-logo-transparent.webp',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Courses', href: '/courses' },
    ],
    relatedLinks: [],
    listItems: COURSES.map((item) => ({
      label: item.name,
      href: `/courses/${item.slug}`,
      description: item.description,
      meta: item.code,
    })),
  },
  '/locations': {
    kind: 'listing',
    path: '/locations',
    title: 'Admission Guidance by Location | AdmitEase',
    description:
      'Explore independent admission guidance for Kolkata, West Bengal, Bangalore, Mumbai, Bhubaneswar and India.',
    h1: 'Admission Guidance by Location',
    intro:
      'Use location pages to organise college and university research without assuming that an institution or service is officially affiliated.',
    sections: [],
    faqs: [],
    updatedAt: LAST_UPDATED,
    image: '/assets/admitease-logo-transparent.webp',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Locations', href: '/locations' },
    ],
    relatedLinks: [],
    listItems: LOCATIONS.map((item) => ({
      label: item.h1,
      href: `/locations/${item.slug}`,
      description: item.description,
    })),
  },
  '/blog': {
    kind: 'listing',
    path: '/blog',
    title: 'Admission & Career Guidance Blog | AdmitEase',
    description:
      'Read practical admission, course selection, entrance exam and education planning guidance from AdmitEase.',
    h1: 'Admission & Career Guidance',
    intro:
      'Explore practical, verification-led resources for students and parents planning higher education.',
    sections: [],
    faqs: [],
    updatedAt: LAST_UPDATED,
    image: '/assets/admitease-logo-transparent.webp',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Blog', href: '/blog' },
    ],
    relatedLinks: [],
    listItems: BLOGS.map((item) => ({
      label: item.title,
      href: `/blog/${item.slug}`,
      description: item.description,
      meta: `Updated ${item.updatedAt}`,
    })),
  },
  '/about': {
    kind: 'static',
    path: '/about',
    title: 'About AdmitEase | Independent Admission Counselling',
    description:
      'Learn about AdmitEase, our independent counselling process, editorial standards and verification policy.',
    h1: 'About AdmitEase',
    intro:
      'AdmitEase is an independent admission counselling platform focused on structured, transparent guidance for students and parents.',
    sections: [
      {
        heading: 'Our Counselling Approach',
        paragraphs: [
          'We help students organise course preferences, eligibility questions, application timelines and institution comparisons.',
          'We do not guarantee admission or claim official university affiliation unless that relationship is independently verified.',
        ],
      },
      {
        heading: 'Verification and Editorial Policy',
        paragraphs: [
          'Institution-specific claims should be checked against official notices. Information that cannot be verified is clearly marked for manual review.',
          'Admission dates, fees, approvals and programme details can change; users should always confirm the current official source.',
        ],
      },
    ],
    faqs: [],
    updatedAt: LAST_UPDATED,
    image: '/assets/admitease-logo-transparent.webp',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'About', href: '/about' },
    ],
    relatedLinks: [
      { label: 'Admission counselling', href: '/admission-counselling' },
      { label: 'Contact AdmitEase', href: '/contact' },
    ],
  },
  '/contact': {
    kind: 'static',
    path: '/contact',
    title: 'Contact AdmitEase | Admission Counselling',
    description:
      'Contact AdmitEase for independent admission counselling and application guidance.',
    h1: 'Contact AdmitEase',
    intro:
      'Use the enquiry form to share your course preference, location and counselling requirement.',
    sections: [
      {
        heading: 'Counselling Enquiry',
        paragraphs: [
          'Provide a valid mobile number and email address so the team can respond to your request.',
          'Do not send passwords, identity documents or other sensitive information through the enquiry form.',
        ],
      },
    ],
    faqs: [],
    updatedAt: LAST_UPDATED,
    image: '/assets/admitease-logo-transparent.webp',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Contact', href: '/contact' },
    ],
    relatedLinks: [
      { label: 'Admission counselling', href: '/admission-counselling' },
      { label: 'Explore courses', href: '/courses' },
    ],
  },
  '/admission-counselling': {
    kind: 'static',
    path: '/admission-counselling',
    title: 'Admission Counselling | Free Initial Guidance',
    description:
      'Request independent admission counselling for course selection, college comparison and application planning.',
    h1: 'Admission Counselling',
    intro:
      'Request a structured initial counselling conversation for course selection, institution comparison and application planning.',
    sections: [
      {
        heading: 'How Counselling Works',
        paragraphs: [
          'Share your current qualification, preferred course, location and budget range. The team will organise relevant questions and next steps.',
          'Final eligibility, fees and admission decisions must be confirmed from the official institution.',
        ],
      },
      {
        heading: 'What We Do Not Guarantee',
        paragraphs: [
          'AdmitEase does not guarantee admission, placement, scholarship, rank or fee waiver.',
          'No official institutional partnership is represented unless independently verified.',
        ],
      },
    ],
    faqs: [],
    updatedAt: LAST_UPDATED,
    image: '/assets/admitease-logo-transparent.webp',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Admission Counselling', href: '/admission-counselling' },
    ],
    relatedLinks: [
      { label: 'Explore courses', href: '/courses' },
      { label: 'Explore universities', href: '/universities' },
    ],
  },
};

export function getSeoPageByPath(pathname: string): SeoPageData | null {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  if (STATIC_PAGES[path]) return STATIC_PAGES[path];

  const institutionMatch = path.match(/^\/universities\/([^/]+)$/);
  if (institutionMatch) {
    const seed = INSTITUTIONS.find((item) => item.slug === institutionMatch[1]);
    return seed ? institutionPage(seed) : null;
  }

  const courseMatch = path.match(/^\/courses\/([^/]+)$/);
  if (courseMatch) {
    const seed = COURSES.find((item) => item.slug === courseMatch[1]);
    return seed ? coursePage(seed) : null;
  }

  const locationMatch = path.match(/^\/locations\/([^/]+)$/);
  if (locationMatch) {
    const seed = LOCATIONS.find((item) => item.slug === locationMatch[1]);
    return seed ? locationPage(seed) : null;
  }

  const blogMatch = path.match(/^\/blog\/([^/]+)$/);
  if (blogMatch) {
    const seed = BLOGS.find((item) => item.slug === blogMatch[1]);
    return seed ? blogPage(seed) : null;
  }

  return null;
}

export function isSeoNamespace(pathname: string): boolean {
  return /^\/(universities|courses|locations|blog)(\/|$)/.test(pathname);
}

export function getSitemapEntries(): Array<{ path: string; lastmod: string }> {
  const entries = [
    ...Object.values(STATIC_PAGES).map((page) => ({
      path: page.path,
      lastmod: page.updatedAt,
    })),
    ...INSTITUTIONS.map((item) => ({
      path: `/universities/${item.slug}`,
      lastmod: LAST_UPDATED,
    })),
    ...COURSES.map((item) => ({
      path: `/courses/${item.slug}`,
      lastmod: LAST_UPDATED,
    })),
    ...LOCATIONS.map((item) => ({
      path: `/locations/${item.slug}`,
      lastmod: LAST_UPDATED,
    })),
    ...BLOGS.map((item) => ({
      path: `/blog/${item.slug}`,
      lastmod: item.updatedAt,
    })),
  ];

  return entries.filter((entry, index, all) =>
    all.findIndex((candidate) => candidate.path === entry.path) === index,
  );
}

export function getInstitutionNames(): string[] {
  return INSTITUTIONS.map((item) => item.name);
}
