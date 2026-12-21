import { motion } from 'framer-motion';
import { BookOpenCheck, Building2, Compass, Headset, Layers3 } from 'lucide-react';

const BENEFITS = [
  { label: 'Personalised Career Guidance', icon: Compass },
  { label: 'Expert Admission Counselling', icon: Headset },
  { label: 'Multiple Course Options', icon: Layers3 },
  { label: 'College Selection Assistance', icon: Building2 },
  { label: 'End-to-End Admission Support', icon: BookOpenCheck },
];

export function BenefitsStrip() {
  return (
    <section
      aria-label="Key AdmitEase benefits"
      className="border-y border-slate-200/80 bg-white py-6"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="no-scrollbar flex items-center gap-6 overflow-x-auto pb-1 lg:grid lg:grid-cols-5 lg:gap-4 lg:overflow-visible lg:pb-0">
          {BENEFITS.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.label}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ delay: index * 0.05, duration: 0.35 }}
                className="flex shrink-0 items-center gap-3 lg:justify-center"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EEF2FF] text-[#4361EE]">
                  <Icon className="h-4 w-4" strokeWidth={1.9} />
                </span>
                <span className="text-sm font-medium whitespace-nowrap text-[#101C46] lg:whitespace-normal">
                  {benefit.label}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
