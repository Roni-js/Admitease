import { ArrowRight, Check } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/siteConfig';
import { MediaImage } from './MediaImage';

interface ParentsSectionProps {
  onSpeakWithCounsellor: (options: { source: string; defaultMessage?: string }) => void;
}

const PARENT_POINTS = [
  'Clear comparisons of course duration, regulatory recognition, and curriculum depth.',
  'Transparent budgeting guidance covering tuition, hostel, exam, and living expenses.',
  'Objective explanation of eligibility criteria, entrance tests, and realistic backup options.',
  'Joint family counselling sessions so students and parents decide together calmly.',
];

export function ParentsSection({ onSpeakWithCounsellor }: ParentsSectionProps) {
  return (
    <section id="parents" className="bg-[#F8FAFF] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#4361EE] uppercase">
              For Parents &amp; Families
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#101C46] sm:text-4xl">
              Their Dreams. Your Trust. Our Responsibility.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Higher education is one of the most meaningful investments a family makes. AdmitEase
              gives parents structured, jargon-free clarity on options, expenses, and admission
              timelines so every decision is well informed and free of pressure.
            </p>

            <ul className="mt-6 space-y-3">
              {PARENT_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-slate-700">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[#4361EE]">
                    <Check className="h-3 w-3" strokeWidth={2.5} />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() =>
                onSpeakWithCounsellor({
                  source: 'parents_section_cta',
                  defaultMessage: 'Family/parent counselling session requested for 2027–28 admissions.',
                })
              }
              className="group mt-8 inline-flex items-center gap-2 rounded-lg bg-[#101C46] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#4361EE]"
            >
              <span>Speak With an Admission Counsellor</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <MediaImage
                src={MEDIA_ASSETS.parentStudent}
                alt="Smiling Indian parents reviewing college brochures and laptop with their daughter at home"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
