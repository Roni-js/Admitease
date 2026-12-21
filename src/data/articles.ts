import { MEDIA_ASSETS } from './siteConfig';

export interface GuidanceArticle {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  publishedLabel: string;
  image?: string;
  imageAlt?: string;
  keyTakeaways: string[];
  sections: Array<{
    heading: string;
    body: string[];
  }>;
}

export const ARTICLES: GuidanceArticle[] = [
  {
    id: 'mba-vs-pgdm',
    category: 'Management',
    title: 'MBA vs PGDM: Understanding the Difference',
    excerpt:
      'Learn how degree-granting universities differ from autonomous PGDM institutions across curriculum flexibility, recognition, and career goals.',
    readTime: '5 min read',
    publishedLabel: 'Admissions Guide',
    image: MEDIA_ASSETS.mbaBusiness,
    imageAlt: 'Business school students reviewing case studies together',
    keyTakeaways: [
      'An MBA is a degree awarded by UGC-recognised universities, whereas a PGDM is a diploma offered by AICTE-approved autonomous institutes.',
      'PGDM curricula can often be updated more rapidly in response to industry changes.',
      'Verify official approvals, accreditation status, and total fee structure before enrolling in either programme.',
    ],
    sections: [
      {
        heading: 'Core Structural Difference',
        body: [
          'In India, only universities established by a Central or State Act, or deemed-to-be universities, are authorised to award an MBA degree. Standalone autonomous business schools approved by AICTE award a Post Graduate Diploma in Management (PGDM).',
          'For corporate roles, employers generally evaluate the institution’s academic rigour, internship exposure, and project depth rather than focusing solely on the degree-versus-diploma label.',
        ],
      },
      {
        heading: 'When Each Option Fits Better',
        body: [
          'If you plan to pursue a PhD or certain government positions requiring a university degree, check whether the PGDM you are considering holds AIU equivalence. University-affiliated MBA programmes naturally carry degree recognition and often lower tuition fees at public institutions.',
          'Regardless of format, compare faculty profiles, curriculum structure, alumni roles, and documented financial outlay across every shortlisted option.',
        ],
      },
    ],
  },
  {
    id: 'bba-vs-bca',
    category: 'Undergraduate Choices',
    title: 'BBA vs BCA: Which Course Is Right for You?',
    excerpt:
      'Compare management fundamentals with applied computing to pick the undergraduate stream that best matches your aptitude after Class 12.',
    readTime: '4 min read',
    publishedLabel: 'Career Planning',
    image: MEDIA_ASSETS.techEngineering,
    imageAlt: 'Students collaborating with laptops inside a modern campus lab',
    keyTakeaways: [
      'Choose BBA if you enjoy strategy, communication, finance, marketing, and people management.',
      'Choose BCA if you enjoy coding, databases, web applications, and logical problem solving.',
      'Both pathways allow progression to an MBA; BCA graduates also frequently pursue MCA or M.Sc IT.',
    ],
    sections: [
      {
        heading: 'Understanding Course Focus',
        body: [
          'BBA builds literacy across business operations, economics, organisational behaviour, accounting, and marketing. It suits students who want an early introduction to corporate workflows or family business management.',
          'BCA emphasises software engineering fundamentals—programming languages, data structures, operating systems, web development, and cloud computing basics.',
        ],
      },
      {
        heading: 'Combining Both Worlds',
        body: [
          'Modern technology companies increasingly value hybrid talent. A BCA graduate who later completes an MBA can target product management or technology consulting roles, while BBA graduates who build analytics and SQL skills stand out in business operations.',
        ],
      },
    ],
  },
  {
    id: 'choosing-engineering-college',
    category: 'Engineering',
    title: 'How to Choose the Right Engineering College',
    excerpt:
      'A practical checklist covering accreditation, laboratory infrastructure, curriculum updates, total cost, and branch flexibility.',
    readTime: '6 min read',
    publishedLabel: 'College Selection',
    image: MEDIA_ASSETS.campusCourtyard,
    imageAlt: 'Sunlit modern Indian university campus courtyard',
    keyTakeaways: [
      'Always verify statutory approvals and accreditation directly on official regulatory portals.',
      'Balance branch preference with institutional quality, lab access, and peer ecosystem.',
      'Calculate the full 4-year cost including hostel, mess, examination, and project expenses.',
    ],
    sections: [
      {
        heading: 'Look Beyond Headline Claims',
        body: [
          'When shortlisting engineering institutions, speak directly with current students and recent graduates about lab availability, active coding or robotics clubs, teaching consistency, and internship support.',
          'Check whether the syllabus keeps pace with current industry tools, elective flexibility, and capstone project expectations.',
        ],
      },
      {
        heading: 'Location & Return on Effort',
        body: [
          'Proximity to technology or industrial hubs can widen internship opportunities and guest lectures, while strong residential campuses foster deep peer learning. Match these factors carefully against your family’s budget.',
        ],
      },
    ],
  },
  {
    id: 'careers-after-graduation',
    category: 'Career Strategy',
    title: 'Career Opportunities After Graduation',
    excerpt:
      'Explore realistic postgraduate degrees, skill certifications, competitive exams, and early-career tracks available to Indian graduates.',
    readTime: '5 min read',
    publishedLabel: 'Pathways Guide',
    image: MEDIA_ASSETS.articlePathways,
    imageAlt: 'Indian university graduates discussing career pathways over laptops on a sunlit campus terrace',
    keyTakeaways: [
      'Graduates can choose between full-time postgraduate degrees, work experience before PG, or specialised professional certifications.',
      'Gain clarity on your preferred role family before committing tuition to a master’s programme.',
      'Internships and portfolio projects often bridge the gap between classroom degrees and employer expectations.',
    ],
    sections: [
      {
        heading: 'Higher Studies vs Early Work Experience',
        body: [
          'Fields such as pharmacy, law, engineering R&D, and clinical science benefit from timely postgraduate specialisation. In contrast, management aspirants often gain deeper value from an MBA after 12 to 36 months of full-time work experience.',
        ],
      },
      {
        heading: 'Building Practical Readiness',
        body: [
          'Alongside any qualification, strong written communication, structured problem solving, and demonstrable project work create durable career options across sectors.',
        ],
      },
    ],
  },
  {
    id: 'mba-entrance-exams',
    category: 'Entrance Exams',
    title: 'Understanding MBA Entrance Examinations',
    excerpt:
      'An overview of CAT, XAT, MAT, CMAT, SNAP, and NMAT timelines, exam formats, and how to plan your test strategy smartly.',
    readTime: '5 min read',
    publishedLabel: 'Exam Prep',
    image: MEDIA_ASSETS.articleExamPrep,
    imageAlt: 'Indian graduate students preparing for MBA entrance exams with practice books and laptops',
    keyTakeaways: [
      'CAT and XAT are typically held annually for premier national business schools.',
      'MAT and CMAT expand your application pool across a wide range of AICTE-approved institutes.',
      'Check exact eligibility rules, application deadlines, and score acceptance directly on each institute’s website.',
    ],
    sections: [
      {
        heading: 'Matching Exams to Target Schools',
        body: [
          'Rather than writing every examination indiscriminately, shortlist 2 to 4 exams that cover your realistic target institutions and match your test-taking strengths.',
          'All major exams evaluate variations of quantitative aptitude, verbal reasoning, data interpretation, and logical reasoning; some include decision making or general awareness.',
        ],
      },
      {
        heading: 'Preparing Without Burnout',
        body: [
          'Consistency beats last-minute cramming. Start with timed mock analysis to identify recurring error patterns and leave buffer time for Personal Interview and Written Ability preparation.',
        ],
      },
    ],
  },
  {
    id: 'education-budget-planning',
    category: 'Financial Planning',
    title: 'How to Plan Your Higher Education Budget',
    excerpt:
      'A transparent framework for students and parents to evaluate total degree cost, scholarship eligibility, and education loan terms.',
    readTime: '6 min read',
    publishedLabel: 'For Families',
    image: MEDIA_ASSETS.parentStudent,
    imageAlt: 'Indian parents and daughter reviewing college brochures and laptop at home',
    keyTakeaways: [
      'Budget beyond tuition: account for hostel, dining, books, laptop, commute, and exam fees.',
      'Explore central, state, merit, and need-based scholarships before borrowing.',
      'Review interest rates, moratorium periods, collateral terms, and repayment timelines on education loans.',
    ],
    sections: [
      {
        heading: 'Mapping Total Cost of Attendance',
        body: [
          'Ask every shortlisted institution for a written year-wise fee breakdown distinguishing refundable caution deposits, mandatory charges, and optional campus living expenses.',
        ],
      },
      {
        heading: 'Balancing Loans & Scholarships',
        body: [
          'Keep projected monthly EMIs comfortably aligned with realistic entry-level salaries in your chosen discipline. Verify scholarship renewal criteria such as minimum attendance and semester grades before relying on fee waivers.',
        ],
      },
    ],
  },
];
