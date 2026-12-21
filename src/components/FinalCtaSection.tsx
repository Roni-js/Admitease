import { motion } from 'framer-motion';
import { ArrowRight, GraduationCap, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

interface FinalCtaSectionProps {
  onBookCounselling: (options: { source: string; mode?: 'counselling' | 'appointment' }) => void;
  onChatExpert: () => void;
}

export function FinalCtaSection({ onBookCounselling, onChatExpert }: FinalCtaSectionProps) {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-to-br from-[#101C46] via-[#1C2F72] to-[#4361EE] py-20 text-white lg:py-24"
    >
      {/* Subtle animated geometric rings and glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-[#FFC857]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 -bottom-24 h-80 w-80 rounded-full bg-white/10 blur-3xl"
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-[#FFC857] backdrop-blur-sm">
          <GraduationCap className="h-6 w-6" strokeWidth={1.7} />
        </div>

        <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.1rem)] leading-[1.12] font-extrabold tracking-tight text-white">
          Your Future Is Too Important to Leave to Guesswork.
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
          Take the first step towards the right college, the right course, and a future built around
          your ambitions. {SITE_CONFIG.sessionLabel}.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => onBookCounselling({ source: 'final_cta_book', mode: 'appointment' })}
            className="group inline-flex items-center gap-2 rounded-lg bg-[#FFC857] px-7 py-3.5 text-sm font-bold text-[#101C46] transition-all hover:bg-[#f5bc43] active:scale-[0.99]"
          >
            <span>Book Free Counselling</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>

          <button
            type="button"
            onClick={onChatExpert}
            className="inline-flex items-center gap-2 rounded-lg border border-white/35 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-white/70 hover:bg-white/20"
          >
            <MessageCircle className="h-4 w-4 text-[#FFC857]" />
            <span>Chat With an Expert</span>
          </button>
        </div>

        <p className="mt-6 text-sm text-slate-200">
          Or call us directly:{' '}
          <a
            href={`tel:${SITE_CONFIG.contact.phone}`}
            className="font-semibold text-[#FFC857] underline-offset-4 hover:underline tabular-nums"
          >
            {SITE_CONFIG.contact.displayPhone}
          </a>
        </p>
      </motion.div>
    </section>
  );
}
