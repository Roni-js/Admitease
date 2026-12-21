export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: 'services',
    question: 'What services does AdmitEase provide?',
    answer:
      'AdmitEase offers personalised career and course guidance, college and university shortlisting based on your profile, entrance exam awareness, application and documentation assistance, scholarship information, and general education loan guidance for students and parents across India.',
  },
  {
    id: 'free-counselling',
    question: 'Is admission counselling free?',
    answer:
      'Yes, your initial admission counselling session with AdmitEase—including discussing your academic background, exploring suitable course pathways, and clarifying general admission processes—is free of charge. Any separate application fees payable to universities or testing agencies go directly to those institutions.',
  },
  {
    id: 'courses',
    question: 'Which courses can I apply for?',
    answer:
      'We provide guidance across undergraduate and postgraduate programmes including MBA, BBA, BCA, B.Tech, MCA, M.Tech, B.Com, B.Sc, B.Pharm, BHM (Hotel Management), Law (LLB & Integrated Law), and other recognised UG/PG disciplines.',
  },
  {
    id: 'without-exam',
    question: 'Can I apply without an entrance examination?',
    answer:
      'Some private, deemed, or state universities offer merit-based admission or conduct their own institutional assessments depending on the course and regulatory guidelines. However, many regulated or competitive programmes (such as certain engineering, law, or top management seats) require designated entrance exams. We will help you understand accurate eligibility for your preferred course.',
  },
  {
    id: 'choose-college',
    question: 'How do I choose the right college?',
    answer:
      'Evaluate five core factors: official statutory approvals (UGC/AICTE/BCI/PCI as relevant), curriculum and faculty relevance, total year-wise cost including living expenses, location and internship access, and alignment with your long-term career goals.',
  },
  {
    id: 'scholarships',
    question: 'Can AdmitEase help with scholarships?',
    answer:
      'We help students understand publicly available merit-based, need-based, state, central government, and institutional scholarship schemes, along with their eligibility conditions and documentation timelines. Final scholarship awards are determined solely by the granting institution or authority.',
  },
  {
    id: 'guarantee',
    question: 'Does AdmitEase guarantee admission?',
    answer:
      'No. AdmitEase provides guidance, information, and application support only. Admission decisions, seat allotments, cutoffs, scholarships, and eligibility approvals are made exclusively by the respective colleges, universities, and authorised counselling bodies.',
  },
  {
    id: 'parents',
    question: 'Can parents participate in counselling sessions?',
    answer:
      'Absolutely—and we encourage it. Parents are welcome to join every counselling conversation to review course options, fee breakdowns, location safety, documentation checklists, and career pathways together.',
  },
  {
    id: 'documents',
    question: 'What documents are required for admission?',
    answer:
      'Common requirements include Class 10 and 12 marksheets, graduation marksheets (for PG programmes), entrance exam scorecards (if applicable), transfer or migration certificate, valid government photo ID, passport-size photographs, and category or income certificates where relevant. Exact checklists vary by institution.',
  },
  {
    id: 'book-session',
    question: 'How can I book a counselling session?',
    answer:
      'Use the Get Free Counselling form on this page, click any course enquiry button, or select Book Free Counselling to pick your preferred date and time slot. Once submitted, your enquiry receives a reference ID and our team follows up using your provided contact details.',
  },
];
