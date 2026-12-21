import { MEDIA_ASSETS } from './siteConfig';

export type CourseCategory = 'All' | 'Management' | 'Technology' | 'Healthcare & Science' | 'Law & Commerce';

export interface CourseItem {
  id: string;
  code: string;
  name: string;
  fullTitle: string;
  category: Exclude<CourseCategory, 'All'>;
  duration: string;
  description: string;
  eligibility: string[];
  careers: string[];
  entranceExams: string[];
  image?: string;
  imageAlt?: string;
  accentTone: 'royal' | 'navy' | 'amber' | 'slate';
}

export const COURSE_CATEGORIES: CourseCategory[] = [
  'All',
  'Management',
  'Technology',
  'Healthcare & Science',
  'Law & Commerce',
];

export const COURSES: CourseItem[] = [
  {
    id: 'mba',
    code: 'MBA',
    name: 'Master of Business Administration',
    fullTitle: 'MBA – Master of Business Administration',
    category: 'Management',
    duration: '2 Years (Full-Time)',
    description:
      'Build leadership, strategic management, finance, marketing, and analytical skills designed for modern corporate and entrepreneurial roles.',
    eligibility: [
      'Bachelor’s degree in any discipline from a recognised university',
      'Minimum qualifying aggregate typically required (varies by institution and category)',
      'Valid national, state, or institute-level management entrance score where applicable',
    ],
    careers: ['Business Analyst', 'Marketing Manager', 'Financial Consultant', 'HR Business Partner', 'Operations Lead'],
    entranceExams: ['CAT', 'XAT', 'MAT', 'CMAT', 'SNAP', 'NMAT'],
    image: MEDIA_ASSETS.mbaBusiness,
    imageAlt: 'Indian MBA students discussing a case study with a mentor in a modern classroom',
    accentTone: 'royal',
  },
  {
    id: 'btech',
    code: 'B.Tech',
    name: 'Bachelor of Technology',
    fullTitle: 'B.Tech – Bachelor of Technology',
    category: 'Technology',
    duration: '4 Years',
    description:
      'Undergraduate engineering programme across computer science, AI, electronics, mechanical, civil, and emerging technical disciplines.',
    eligibility: [
      'Completion of Class 12 (10+2) with Physics and Mathematics as compulsory subjects',
      'Chemistry, Biology, Biotechnology, or technical vocational subject as applicable',
      'Entrance examination qualification or merit-based counselling depending on institution',
    ],
    careers: ['Software Engineer', 'Data Engineer', 'Systems Architect', 'Product Engineer', 'Core R&D Specialist'],
    entranceExams: ['JEE Main', 'JEE Advanced', 'State CETs', 'CUET', 'University Exams'],
    image: MEDIA_ASSETS.techEngineering,
    imageAlt: 'Indian engineering students collaborating on electronics and laptops in an innovation lab',
    accentTone: 'navy',
  },
  {
    id: 'bba',
    code: 'BBA',
    name: 'Bachelor of Business Administration',
    fullTitle: 'BBA – Bachelor of Business Administration',
    category: 'Management',
    duration: '3 Years (or 4 Years under NEP)',
    description:
      'Foundation degree in management principles, marketing, accounting, human resources, and organisational behaviour for aspiring business leaders.',
    eligibility: [
      'Completion of Class 12 (10+2) from a recognised board in any stream',
      'Minimum percentage criteria depend on the selected university or college',
      'Select universities may conduct CUET, IPMAT, or institutional aptitude assessments',
    ],
    careers: ['Management Trainee', 'Digital Marketing Executive', 'Business Development Associate', 'Operations Analyst'],
    entranceExams: ['CUET UG', 'IPMAT', 'SET', 'NPAT', 'Direct Merit'],
    image: MEDIA_ASSETS.campusCourtyard,
    imageAlt: 'Modern Indian university campus courtyard with shaded walkways',
    accentTone: 'amber',
  },
  {
    id: 'bca',
    code: 'BCA',
    name: 'Bachelor of Computer Applications',
    fullTitle: 'BCA – Bachelor of Computer Applications',
    category: 'Technology',
    duration: '3 Years (or 4 Years under NEP)',
    description:
      'Practical computing degree covering programming languages, web technologies, databases, cloud foundations, and software application design.',
    eligibility: [
      'Completion of Class 12 (10+2) from a recognised board',
      'Some institutions prefer Mathematics or Computer Science at the 10+2 level',
      'Admission may be merit-based or through university entrance tests',
    ],
    careers: ['Full-Stack Developer', 'Cloud Support Associate', 'QA Engineer', 'UI Developer', 'Database Administrator'],
    entranceExams: ['CUET UG', 'IPU CET', 'University Aptitude Tests', 'Direct Merit'],
    image: MEDIA_ASSETS.techEngineering,
    imageAlt: 'Students coding and prototyping applications on laptops in a campus lab',
    accentTone: 'royal',
  },
  {
    id: 'bpharm',
    code: 'B.Pharm',
    name: 'Bachelor of Pharmacy',
    fullTitle: 'B.Pharm – Bachelor of Pharmacy',
    category: 'Healthcare & Science',
    duration: '4 Years',
    description:
      'Professional degree focused on pharmaceutical chemistry, pharmacology, drug formulation, clinical safety, and regulatory standards.',
    eligibility: [
      'Completion of Class 12 (10+2) with Physics, Chemistry, and Biology or Mathematics',
      'Programme and institute must meet applicable regulatory council norms (e.g., PCI)',
      'State CET, CUET, or institutional merit-based selection as applicable',
    ],
    careers: ['Registered Pharmacist', 'Clinical Research Associate', 'Quality Assurance Analyst', 'Regulatory Affairs Officer'],
    entranceExams: ['MHT CET', 'KCET', 'WBJEE', 'CUET', 'State Pharmacy CETs'],
    image: MEDIA_ASSETS.pharmacyScience,
    imageAlt: 'Indian pharmacy students conducting laboratory analysis in white lab coats',
    accentTone: 'navy',
  },
  {
    id: 'mca',
    code: 'MCA',
    name: 'Master of Computer Applications',
    fullTitle: 'MCA – Master of Computer Applications',
    category: 'Technology',
    duration: '2 Years',
    description:
      'Postgraduate computing programme focused on software architecture, data systems, cybersecurity, and enterprise application engineering.',
    eligibility: [
      'Recognised bachelor’s degree (BCA, B.Sc CS/IT, or equivalent graduation)',
      'Mathematics at 10+2 or graduation level as specified by the institution',
      'National or state PG entrance score where applicable',
    ],
    careers: ['Software Architect', 'Backend Engineer', 'Data Analyst', 'Cybersecurity Analyst', 'Technical Lead'],
    entranceExams: ['NIMCET', 'CUET PG', 'MAH MCA CET', 'TANCET'],
    image: MEDIA_ASSETS.mcaComputing,
    imageAlt: 'Indian postgraduate computer science students working on software architecture across dual monitors',
    accentTone: 'royal',
  },
  {
    id: 'mtech',
    code: 'M.Tech',
    name: 'Master of Technology',
    fullTitle: 'M.Tech – Master of Technology',
    category: 'Technology',
    duration: '2 Years',
    description:
      'Specialised postgraduate engineering degree enabling deeper technical mastery, applied research, and advanced design capabilities.',
    eligibility: [
      'B.E. / B.Tech or relevant master’s degree in science from a recognised university',
      'Valid GATE score or university postgraduate entrance qualification where required',
      'Research aptitude or project background may be evaluated by select institutes',
    ],
    careers: ['R&D Engineer', 'AI / ML Specialist', 'VLSI Design Engineer', 'Structural Consultant', 'Academic Researcher'],
    entranceExams: ['GATE', 'CUET PG', 'State PG Engineering Exams'],
    image: MEDIA_ASSETS.mtechResearch,
    imageAlt: 'Indian graduate engineering researchers calibrating a robotic arm in an R&D laboratory',
    accentTone: 'navy',
  },
  {
    id: 'bcom',
    code: 'B.Com',
    name: 'Bachelor of Commerce',
    fullTitle: 'B.Com – Bachelor of Commerce',
    category: 'Law & Commerce',
    duration: '3 Years (or 4 Years under NEP)',
    description:
      'Core commerce degree building strong foundations in financial accounting, taxation, auditing, economics, and corporate law.',
    eligibility: [
      'Completion of Class 12 (10+2), typically with Commerce or Mathematics for Honours tracks',
      'Cutoffs and admission criteria vary across central, state, and private universities',
      'CUET UG or board-merit admissions depending on institution',
    ],
    careers: ['Accountant', 'Tax Analyst', 'Audit Associate', 'Banking Executive', 'Pathway to CA / CS / CMA'],
    entranceExams: ['CUET UG', 'University Merit Lists'],
    image: MEDIA_ASSETS.bcomFinance,
    imageAlt: 'Indian commerce students analysing financial charts and accounting textbooks in a sunlit library',
    accentTone: 'amber',
  },
  {
    id: 'bsc',
    code: 'B.Sc',
    name: 'Bachelor of Science',
    fullTitle: 'B.Sc – Bachelor of Science',
    category: 'Healthcare & Science',
    duration: '3 Years (or 4 Years under NEP)',
    description:
      'Undergraduate science degree spanning data science, biotechnology, physics, chemistry, microbiology, agriculture, and computer science.',
    eligibility: [
      'Completion of Class 12 (10+2) in Science stream with relevant core subjects',
      'Subject combinations depend on the chosen specialisation',
      'Merit or entrance-based admission as per university norms',
    ],
    careers: ['Research Assistant', 'Lab Analyst', 'Data Scientist', 'Biotech Associate', 'Higher Studies / M.Sc'],
    entranceExams: ['CUET UG', 'IAT', 'NEST', 'State & University Exams'],
    image: MEDIA_ASSETS.pharmacyScience,
    imageAlt: 'Science undergraduates examining specimens with a microscope in a bright lab',
    accentTone: 'slate',
  },
  {
    id: 'bhm',
    code: 'BHM',
    name: 'Hotel Management',
    fullTitle: 'BHM – Hotel & Hospitality Management',
    category: 'Management',
    duration: '3 to 4 Years',
    description:
      'Hands-on hospitality degree combining culinary arts, hotel operations, guest relations, event management, and tourism business leadership.',
    eligibility: [
      'Completion of Class 12 (10+2) from a recognised board in any stream',
      'English proficiency and communication readiness are commonly assessed',
      'National hospitality entrance exam or institutional interview as applicable',
    ],
    careers: ['Hotel Operations Manager', 'F&B Manager', 'Event Coordinator', 'Aviation Hospitality', 'Luxury Travel Lead'],
    entranceExams: ['NCHM JEE', 'University Entrance Tests', 'Personal Interview'],
    image: MEDIA_ASSETS.bhmHospitality,
    imageAlt: 'Indian hotel management students practising fine-dining table service in a modern hospitality institute',
    accentTone: 'amber',
  },
  {
    id: 'law',
    code: 'Law',
    name: 'LLB & Integrated Law',
    fullTitle: 'Law – LLB (3 Years) & Integrated BA/BBA LLB (5 Years)',
    category: 'Law & Commerce',
    duration: '3 Years (LLB) / 5 Years (Integrated)',
    description:
      'Legal education covering constitutional, corporate, criminal, intellectual property, and international law with courtroom advocacy training.',
    eligibility: [
      '5-Year Integrated LLB: Class 12 (10+2) from a recognised board',
      '3-Year LLB: Bachelor’s degree from a recognised university',
      'Programme should be recognised by applicable legal education regulatory authorities (e.g., BCI)',
    ],
    careers: ['Litigation Advocate', 'Corporate Counsel', 'Legal Researcher', 'Compliance Officer', 'Judicial Services Aspirant'],
    entranceExams: ['CLAT', 'AILET', 'SLAT', 'MH CET Law', 'CUET'],
    image: MEDIA_ASSETS.lawAdvocacy,
    imageAlt: 'Indian law students reviewing case briefs and statutes inside a sunlit moot court library',
    accentTone: 'navy',
  },
  {
    id: 'other',
    code: 'UG / PG',
    name: 'Other Undergraduate & Postgraduate Programmes',
    fullTitle: 'Other UG & PG Programmes',
    category: 'Law & Commerce',
    duration: 'Varies by Programme',
    description:
      'Guidance for BA, M.Com, M.Sc, Journalism & Mass Communication, Design, Allied Health Sciences, Education, and interdisciplinary degrees.',
    eligibility: [
      'UG programmes generally require Class 12 (10+2) completion from a recognised board',
      'PG programmes generally require a relevant recognised bachelor’s degree',
      'Exact subject prerequisites and entrance rounds vary by university',
    ],
    careers: ['Media & Communications', 'Public Policy', 'UX / Product Design', 'Education & Teaching', 'Allied Healthcare'],
    entranceExams: ['CUET UG / PG', 'NID / UCEED', 'Institute Assessments'],
    image: MEDIA_ASSETS.ugPgCampus,
    imageAlt: 'Diverse Indian undergraduate and postgraduate students collaborating on design and media projects',
    accentTone: 'slate',
  },
];

export const COURSE_DROPDOWN_OPTIONS = COURSES.map((c) => `${c.code} – ${c.name}`);
