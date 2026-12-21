import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/siteConfig';
import { MediaImage } from './MediaImage';

interface MbaSpotlightSectionProps {
  onOpenMbaCounselling: (options: {
    source: string;
    defaultCourse: string;
    defaultMessage?: string;
  }) => void;
}

const MBA_SPECIALISATIONS = [
  'MBA in Marketing',
  'MBA in Finance',
  'MBA in Human Resources',
  'MBA in Business Analytics',
  'MBA in International Business',
  'MBA in Operations Management',
  'MBA in Healthcare Management',
  'MBA in Digital Marketing',
];

const EXAM_GUIDES = [
  {
    code: 'CAT',
    title: 'Common Admission Test',
    detail:
      'Computer-based national management entrance examination accepted by IIMs and numerous leading Indian business schools. Evaluates VARC, DILR, and Quantitative Ability.',
  },
  {
    code: 'MAT',
    title: 'Management Aptitude Test',
    detail:
      'Flexible national test conducted multiple times a year, accepted by a wide network of AICTE-approved management institutes across India.',
  },
  {
    code: 'XAT',
    title: 'Xavier Aptitude Test',
    detail:
      'Annual entrance examination featuring Verbal Ability, Decision Making, Quantitative Aptitude, and General Knowledge sections.',
  },
  {
    code: 'CMAT',
    title: 'Common Management Admission Test',
    detail:
      'National test conducted by NTA and accepted by many university management departments and AICTE-approved colleges.',
  },
  {
    code: 'Others',
    title: 'SNAP, NMAT, State CETs & Institute Tests',
    detail:
      'Depending on your target colleges, regional CETs (like MAH MBA CET) and institute-specific exams expand your shortlist opportunities.',
  },
];

export function MbaSpotlightSection({ onOpenMbaCounselling }: MbaSpotlightSectionProps) {
  const [selectedExam, setSelectedExam] = useState(EXAM_GUIDES[0].code);
  const currentExam = EXAM_GUIDES.find((e) => e.code === selectedExam) ?? EXAM_GUIDES[0];

  return (
    <section id="mba" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial visual side */}
          <div className="relative min-h-[320px] overflow-hidden rounded-2xl border border-slate-200 lg:col-span-5">
            <MediaImage
              src={MEDIA_ASSETS.mbaBusiness}
              alt="Indian MBA students participating in a classroom strategy discussion"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101C46]/85 via-[#101C46]/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#FFC857] uppercase">
                Postgraduate Management Focus
              </p>
              <p className="mt-2 font-display text-xl font-bold">
                Compare MBA &amp; PGDM pathways objectively before you apply.
              </p>
            </div>
          </div>

          {/* Editorial copy & specialisations */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#4361EE] uppercase">
                Dedicated MBA Guidance
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#101C46] sm:text-4xl">
                Your Leadership Journey Starts Here.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Explore MBA programmes that align with your career ambitions, academic background,
                and professional goals across India.
              </p>

              {/* Specialisation list with clean hairline dividers */}
              <div className="mt-7 grid grid-cols-1 gap-x-6 gap-y-2.5 border-y border-slate-200 py-5 sm:grid-cols-2">
                {MBA_SPECIALISATIONS.map((spec) => (
                  <button
                    key={spec}
                    type="button"
                    onClick={() =>
                      onOpenMbaCounselling({
                        source: 'mba_specialisation_click',
                        defaultCourse: 'MBA – Master of Business Administration',
                        defaultMessage: `Interested in ${spec} admissions for 2027–28.`,
                      })
                    }
                    className="group flex items-center justify-between py-1 text-left text-sm font-medium text-[#101C46] transition-colors hover:text-[#4361EE]"
                  >
                    <span>{spec}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#4361EE]" />
                  </button>
                ))}
              </div>

              {/* Interactive Entrance Exam Selector */}
              <div className="mt-6">
                <p className="text-xs font-semibold text-slate-500">
                  Entrance Examination Guidance
                </p>
                <div className="no-scrollbar mt-2 flex items-center gap-1.5 overflow-x-auto pb-1">
                  {EXAM_GUIDES.map((exam) => {
                    const active = exam.code === selectedExam;
                    return (
                      <button
                        key={exam.code}
                        type="button"
                        onClick={() => setSelectedExam(exam.code)}
                        className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                          active
                            ? 'bg-[#101C46] text-white'
                            : 'bg-[#EEF2FF] text-[#101C46] hover:bg-[#dce4ff]'
                        }`}
                      >
                        {exam.code}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-3 rounded-xl bg-[#F8FAFF] p-4">
                  <h3 className="font-display text-sm font-bold text-[#101C46]">
                    {currentExam.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {currentExam.detail}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7">
              <button
                type="button"
                onClick={() =>
                  onOpenMbaCounselling({
                    source: 'mba_spotlight_cta',
                    defaultCourse: 'MBA – Master of Business Administration',
                  })
                }
                className="group inline-flex items-center gap-2 rounded-lg bg-[#FFC857] px-6 py-3.5 text-sm font-bold text-[#101C46] transition-colors hover:bg-[#f5bc43]"
              >
                <span>Explore MBA Admissions</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
