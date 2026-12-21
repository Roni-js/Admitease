import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, BookOpen, Briefcase, Clock, X } from 'lucide-react';
import {
  COURSE_CATEGORIES,
  COURSES,
  type CourseCategory,
  type CourseItem,
} from '../data/courses';
import { MediaImage } from './MediaImage';
import { LeadForm } from './LeadForm';

interface CoursesSectionProps {
  onOpenLegal: (tab: 'privacy') => void;
}

const TONE_GRADIENTS: Record<CourseItem['accentTone'], string> = {
  royal: 'from-[#101C46] via-[#263C8C] to-[#4361EE]',
  navy: 'from-[#0B1433] via-[#101C46] to-[#233876]',
  amber: 'from-[#1E2B58] via-[#101C46] to-[#594726]',
  slate: 'from-[#152042] via-[#24345E] to-[#3B5284]',
};

export function CoursesSection({ onOpenLegal }: CoursesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CourseCategory>('All');
  const [selectedCourse, setSelectedCourse] = useState<CourseItem | null>(null);

  const visibleCourses =
    activeCategory === 'All'
      ? COURSES
      : COURSES.filter((course) => course.category === activeCategory);

  return (
    <section id="courses" className="bg-[#F8FAFF] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#4361EE] uppercase">
              Explore Your Future
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#101C46] sm:text-4xl">
              One Platform. Endless Career Possibilities.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Discover academic programmes aligned with your interests, ambitions, and career goals.
              Eligibility criteria and duration may vary by institution.
            </p>
          </div>

          {/* Interactive category segmented filter */}
          <div
            className="no-scrollbar flex items-center gap-1 overflow-x-auto rounded-lg bg-slate-200/70 p-1"
            role="tablist"
            aria-label="Filter courses by stream"
          >
            {COURSE_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-white text-[#101C46] shadow-xs'
                      : 'text-slate-600 hover:text-[#101C46]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Swipeable on small mobile, clean multi-column grid on tablet/desktop */}
        <div className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-3">
          {visibleCourses.map((course) => (
            <motion.article
              layout
              key={course.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35 }}
              className="group flex w-[84vw] max-w-[340px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4361EE]/40 hover:shadow-md sm:w-auto sm:max-w-none"
            >
              {/* Card media header: real photography for featured slots, intentional editorial gradient for secondary slots */}
              <div className="relative h-44 w-full overflow-hidden">
                {course.image ? (
                  <>
                    <MediaImage
                      src={course.image}
                      alt={course.imageAlt || course.fullTitle}
                      fallbackTitle={course.code}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#101C46]/75 via-[#101C46]/15 to-transparent" />
                  </>
                ) : (
                  <div
                    className={`flex h-full w-full flex-col justify-between bg-gradient-to-br p-5 text-white ${TONE_GRADIENTS[course.accentTone]}`}
                  >
                    <BookOpen className="h-5 w-5 text-[#FFC857]" strokeWidth={1.7} />
                    <div>
                      <p className="font-display text-3xl font-extrabold tracking-tight text-white">
                        {course.code}
                      </p>
                      <p className="mt-1 text-xs text-white/75">{course.category}</p>
                    </div>
                  </div>
                )}

                {course.image && (
                  <div className="absolute right-4 bottom-3 left-4 flex items-end justify-between text-white">
                    <span className="font-display text-xl font-extrabold tracking-tight">
                      {course.code}
                    </span>
                    <span className="text-xs font-medium text-white/90">{course.category}</span>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-[#4361EE]" />
                  <span>{course.duration}</span>
                </div>

                <h3 className="mt-2 font-display text-lg font-bold leading-snug tracking-tight text-[#101C46]">
                  {course.name}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600">{course.description}</p>

                <div className="mt-4 border-t border-slate-100 pt-3">
                  <p className="text-xs font-medium text-slate-500">Typical Career Paths</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#101C46]">
                    {course.careers.slice(0, 3).join(' · ')}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCourse(course)}
                  className="mt-auto inline-flex items-center justify-between pt-5 text-sm font-semibold text-[#4361EE] transition-colors hover:text-[#101C46]"
                >
                  <span>Explore Programme</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          Note: Typical duration, entrance requirements, and eligibility criteria vary by
          institution, regulatory council, and academic session.
        </p>
      </div>

      {/* Animated Course Details & Enquiry Modal */}
      <AnimatePresence>
        {selectedCourse && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1433]/70 p-4 backdrop-blur-xs"
            onClick={() => setSelectedCourse(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="course-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
                aria-label="Close course details"
                className="sticky top-4 float-right z-10 mr-4 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-[#101C46] transition-colors hover:bg-slate-200"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Course information panel */}
                <div className="bg-[#F8FAFF] p-6 sm:p-8 lg:col-span-6">
                  <p className="text-xs font-semibold text-[#4361EE]">
                    {selectedCourse.category} · {selectedCourse.duration}
                  </p>
                  <h3
                    id="course-modal-title"
                    className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#101C46]"
                  >
                    {selectedCourse.fullTitle}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {selectedCourse.description}
                  </p>

                  <div className="mt-6">
                    <h4 className="font-display text-sm font-bold text-[#101C46]">
                      General Eligibility Guidelines
                    </h4>
                    <ul className="mt-2 space-y-2 text-sm text-slate-600">
                      {selectedCourse.eligibility.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4361EE]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6">
                    <h4 className="flex items-center gap-1.5 font-display text-sm font-bold text-[#101C46]">
                      <Briefcase className="h-4 w-4 text-[#4361EE]" />
                      <span>Career Opportunities</span>
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">
                      {selectedCourse.careers.join(' · ')}
                    </p>
                  </div>

                  <div className="mt-6">
                    <h4 className="font-display text-sm font-bold text-[#101C46]">
                      Commonly Accepted Exams
                    </h4>
                    <p className="mt-1.5 text-sm text-slate-700">
                      {selectedCourse.entranceExams.join(' · ')}
                    </p>
                  </div>

                  <p className="mt-6 border-t border-slate-200 pt-4 text-xs leading-relaxed text-slate-500">
                    Disclaimer: Eligibility, course duration, and entrance test acceptance may vary
                    significantly across universities and regulatory bodies. Verify final criteria on
                    official institutional portals.
                  </p>
                </div>

                {/* Course-specific enquiry form */}
                <div className="p-6 sm:p-8 lg:col-span-6">
                  <h4 className="font-display text-lg font-bold text-[#101C46]">
                    Request {selectedCourse.code} Admission Guidance
                  </h4>
                  <p className="mt-1 mb-5 text-xs text-slate-600">
                    Speak with a counsellor about eligibility, exams, and suitable colleges for this
                    programme.
                  </p>
                  <LeadForm
                    key={selectedCourse.id}
                    source={`course_modal_${selectedCourse.id}`}
                    defaultCourse={`${selectedCourse.code} – ${selectedCourse.name}`}
                    submitLabel={`Enquire for ${selectedCourse.code}`}
                    onOpenLegal={(tab) => {
                      setSelectedCourse(null);
                      onOpenLegal(tab);
                    }}
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
