import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { AUTHENTIC_TESTIMONIALS } from '../data/testimonials';
import { MediaImage } from './MediaImage';

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!SITE_CONFIG.showTestimonialsSection || AUTHENTIC_TESTIMONIALS.length === 0) {
    return null;
  }

  const current = AUTHENTIC_TESTIMONIALS[activeIndex];

  return (
    <section id="stories" className="bg-[#F8FAFF] py-20 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#4361EE] uppercase">
            Student Success Stories
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#101C46]">
            Journeys Guided by AdmitEase
          </h2>
        </div>

        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
          <blockquote className="text-base leading-relaxed text-slate-700 sm:text-lg">
            “{current.quote}”
          </blockquote>
          <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
            <div className="flex items-center gap-3">
              {current.photoUrl && (
                <MediaImage
                  src={current.photoUrl}
                  alt={current.studentName}
                  className="h-11 w-11 rounded-full object-cover"
                />
              )}
              <div>
                <p className="font-display text-sm font-bold text-[#101C46]">
                  {current.studentName}
                </p>
                <p className="text-xs text-slate-500">
                  {current.course} · {current.institution}
                </p>
              </div>
            </div>

            {AUTHENTIC_TESTIMONIALS.length > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (prev) => (prev - 1 + AUTHENTIC_TESTIMONIALS.length) % AUTHENTIC_TESTIMONIALS.length,
                    )
                  }
                  aria-label="Previous testimonial"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-[#101C46] hover:bg-slate-50"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev + 1) % AUTHENTIC_TESTIMONIALS.length)
                  }
                  aria-label="Next testimonial"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-[#101C46] hover:bg-slate-50"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
