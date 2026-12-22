import { motion } from 'framer-motion';
import { ArrowRight, Compass, GraduationCap, ShieldCheck } from 'lucide-react';
import { MEDIA_ASSETS, SITE_CONFIG } from '../data/siteConfig';
import { MediaImage } from './MediaImage';
import { LeadForm } from './LeadForm';

interface HeroSectionProps {
  onOpenCounselling: (options?: { source?: string }) => void;
  onOpenLegal: (tab: 'privacy') => void;
}

export function HeroSection({ onOpenCounselling, onOpenLegal }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#101C46] pt-24 pb-16 lg:pt-28 lg:pb-20"
    >
      {/* Full-bleed campus photography with measured navy contrast scrim */}
      <div className="pointer-events-none absolute inset-0">
        <MediaImage
          src={MEDIA_ASSETS.heroStudents}
          srcSet={`${MEDIA_ASSETS.heroStudentsSmall} 640w, ${MEDIA_ASSETS.heroStudentsMedium} 960w, ${MEDIA_ASSETS.heroStudents} 1376w`}
          sizes="100vw"
          alt="Confident Indian college students holding books and a laptop on a sunlit university campus"
          loading="eager"
          fetchPriority="high"
          width={1376}
          height={768}
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1433]/94 via-[#101C46]/82 to-[#101C46]/58" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1433]/90 via-transparent to-[#0B1433]/40" />
      </div>

      {/* Subtle floating academic graphic lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[18%] h-80 w-80 rounded-full bg-[#4361EE]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-[5%] h-64 w-64 rounded-full bg-[#FFC857]/12 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial headline block */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-white lg:col-span-7"
          >
            <p className="mb-4 text-xs font-semibold tracking-[0.14em] text-[#FFC857] uppercase">
              {SITE_CONFIG.sessionLabel}
            </p>

            <h1 className="font-display text-[clamp(2.35rem,4.6vw,4rem)] leading-[1.08] font-extrabold tracking-tight text-white">
              Your Dream College.
              <br />
              Your Future.
              <br />
              <span className="animate-gradient-text bg-gradient-to-r from-[#FFC857] via-[#FFE29E] to-[#7D9BFF] bg-clip-text text-transparent">
                Made Easier.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              From choosing the right course to navigating college admissions, AdmitEase helps you
              take the next step towards your academic and professional future with confidence.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenCounselling({ source: 'hero_primary_cta' })}
                className="group inline-flex items-center gap-2 rounded-lg bg-[#FFC857] px-6 py-3.5 text-sm font-bold text-[#101C46] transition-all duration-200 hover:bg-[#f5bc43] active:scale-[0.99]"
              >
                <span className="whitespace-nowrap">Get Free Counselling</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              <a
                href="#courses"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-white/60 hover:bg-white/20"
              >
                <span className="whitespace-nowrap">Explore Courses</span>
              </a>
            </div>

            {/* Quiet floating service highlights (no fabricated statistics) */}
            <div className="mt-10 grid max-w-xl grid-cols-1 gap-4 border-t border-white/15 pt-6 sm:grid-cols-3">
              <div className="flex items-center gap-2.5 text-sm text-slate-100">
                <Compass className="h-4 w-4 shrink-0 text-[#FFC857]" />
                <span>Course Fit Guidance</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-slate-100">
                <GraduationCap className="h-4 w-4 shrink-0 text-[#FFC857]" />
                <span>UG &amp; PG Pathways</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-slate-100">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#FFC857]" />
                <span>Parent-Friendly Support</span>
              </div>
            </div>
          </motion.div>

          {/* Right compact hero lead generation form */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-white/20 bg-white/95 p-5 shadow-2xl backdrop-blur-md sm:p-6">
              <div className="mb-4">
                <h2 className="font-display text-lg font-bold tracking-tight text-[#101C46] sm:text-xl">
                  Start With Free Guidance
                </h2>
                <p className="mt-1 text-xs text-slate-600">
                  Share your preferences to connect with an admission counsellor for 2027–28.
                </p>
              </div>
              <LeadForm
                source="hero_lead_form"
                compact
                sendToWhatsApp
                submitLabel="Send on WhatsApp for Free Guidance"
                onOpenLegal={onOpenLegal}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
