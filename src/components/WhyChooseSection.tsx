import { motion } from 'framer-motion';
import {
  Award,
  BookOpen,
  Building2,
  ClipboardCheck,
  Compass,
  FileText,
  Landmark,
  Target,
} from 'lucide-react';
import { MEDIA_ASSETS } from '../data/siteConfig';
import { MediaImage } from './MediaImage';

const PILLARS = [
  {
    index: '01',
    title: 'Personalised Career Counselling',
    description:
      'One-on-one discussions aligned to your academic strengths, subject interests, and long-term career goals.',
    icon: Compass,
  },
  {
    index: '02',
    title: 'College & University Shortlisting',
    description:
      'Structured shortlists built around location preference, budget range, statutory approvals, and course fit.',
    icon: Building2,
  },
  {
    index: '03',
    title: 'Course Selection Guidance',
    description:
      'Clear comparisons between degrees such as MBA vs PGDM, BBA vs BCA, and honours versus integrated pathways.',
    icon: BookOpen,
  },
  {
    index: '04',
    title: 'Application Assistance',
    description:
      'Timeline awareness and practical guidance to keep university applications organised and error-free.',
    icon: ClipboardCheck,
  },
  {
    index: '05',
    title: 'Entrance Examination Guidance',
    description:
      'Understand which national, state, or institute-level tests apply to your target courses before you register.',
    icon: Target,
  },
  {
    index: '06',
    title: 'Scholarship Information',
    description:
      'Navigate merit, need-based, state, and institutional fee-waiver criteria transparently.',
    icon: Award,
  },
  {
    index: '07',
    title: 'Education Loan Guidance',
    description:
      'Understand documentation, moratorium windows, and how to evaluate total borrowing responsibility responsibly.',
    icon: Landmark,
  },
  {
    index: '08',
    title: 'Admission Documentation Support',
    description:
      'Checklist preparation for marksheets, migration certificates, scorecards, and verification rounds.',
    icon: FileText,
  },
];

export function WhyChooseSection() {
  return (
    <section id="why-choose" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#4361EE] uppercase">
            Why AdmitEase
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#101C46] sm:text-4xl">
            More Than Admission Counselling. A Partner in Your Future.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Choosing a college involves dozens of decisions. We bring clarity across eligibility,
            cost, exams, and paperwork so students and parents can move forward calmly.
          </p>
        </div>

        {/* Asymmetric bento layout */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {/* Feature visual card spanning 2 columns on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="relative min-h-[260px] overflow-hidden rounded-2xl border border-slate-200 md:col-span-2"
          >
            <MediaImage
              src={MEDIA_ASSETS.campusCourtyard}
              alt="Modern Indian university campus courtyard in golden afternoon light"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101C46]/90 via-[#101C46]/45 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#FFC857] uppercase">
                From Confusion to College
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight">
                {PILLARS[0].title}
              </h3>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-slate-200">
                {PILLARS[0].description}
              </p>
            </div>
          </motion.div>

          {/* Remaining 7 structured bento tiles */}
          {PILLARS.slice(1).map((pillar, idx) => {
            const Icon = pillar.icon;
            const isWide = idx === 6; // 8th item fills cleanly on 4-col grid
            return (
              <motion.div
                key={pillar.index}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.04, duration: 0.35 }}
                className={`group flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFF] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4361EE]/40 hover:bg-white ${
                  isWide ? 'md:col-span-2 lg:col-span-2 lg:flex-row lg:items-center lg:gap-8' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-[#4361EE] shadow-xs transition-colors group-hover:bg-[#4361EE] group-hover:text-white">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <span className="font-mono text-xs font-medium text-slate-400 tabular-nums">
                      {pillar.index}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-[#101C46]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
