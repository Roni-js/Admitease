import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface AdmissionProcessSectionProps {
  onOpenCounselling: (options?: { source?: string }) => void;
}

const STEPS = [
  {
    number: '01',
    title: 'Connect With Us',
    description: 'Share your academic background, preferred stream, location, and career interests.',
  },
  {
    number: '02',
    title: 'Expert Counselling',
    description: 'Understand suitable courses, eligibility conditions, and realistic educational pathways.',
  },
  {
    number: '03',
    title: 'College Shortlisting',
    description: 'Explore institutions aligned to your preferences, entrance exams, and budget range.',
  },
  {
    number: '04',
    title: 'Application Assistance',
    description: 'Receive organised guidance across application timelines, forms, and required documents.',
  },
  {
    number: '05',
    title: 'Admission Support',
    description: 'Navigate counselling rounds, interviews, and fee verification checklists confidently.',
  },
  {
    number: '06',
    title: 'Begin Your Journey',
    description: 'Finalise enrolment with clarity and step into the next chapter of your academic life.',
  },
];

export function AdmissionProcessSection({ onOpenCounselling }: AdmissionProcessSectionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 60%'],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });

  return (
    <section id="process" ref={containerRef} className="bg-[#F8FAFF] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#4361EE] uppercase">
              How It Works
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#101C46] sm:text-4xl">
              Your Admission Journey, Simplified.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onOpenCounselling({ source: 'process_cta' })}
            className="group inline-flex w-fit items-center gap-2 rounded-lg bg-[#101C46] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#4361EE]"
          >
            <span className="whitespace-nowrap">Start Your Admission Journey</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        <div className="relative mt-14">
          {/* Desktop horizontal animated connector */}
          <div className="pointer-events-none absolute top-5 right-8 left-8 hidden h-[2px] bg-slate-200 lg:block">
            <motion.div
              style={{ scaleX: lineScale }}
              className="h-full origin-left bg-gradient-to-r from-[#4361EE] to-[#FFC857]"
            />
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-12">
            {STEPS.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: index * 0.06, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#4361EE] bg-white font-display text-sm font-bold text-[#101C46] tabular-nums shadow-xs">
                  {step.number}
                </div>
                <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-[#101C46]">
                  Step {step.number} – {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
