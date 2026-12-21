import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { getConsentChoice, setConsentChoice } from '../utils/tracking';
import type { LegalTab } from './LegalModal';

interface ConsentBannerProps {
  onOpenLegal: (tab: LegalTab) => void;
}

export function ConsentBanner({ onOpenLegal }: ConsentBannerProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (getConsentChoice() !== 'unset') return;
    const timer = window.setTimeout(() => setVisible(true), 2400);
    return () => window.clearTimeout(timer);
  }, []);

  function choose(choice: 'granted' | 'denied') {
    setConsentChoice(choice);
    setVisible(false);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-16 left-4 right-4 z-40 max-w-sm rounded-xl border border-slate-200 bg-white p-4 shadow-lg lg:bottom-6 lg:right-auto lg:left-6"
          role="region"
          aria-label="Cookie and analytics preferences"
        >
          <p className="text-xs leading-relaxed text-slate-600">
            We use essential storage for form preferences. Optional analytics (GA4 / Pixel) only
            run with your consent.{' '}
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="font-medium text-[#4361EE] underline-offset-2 hover:underline"
            >
              Privacy Policy
            </button>
          </p>
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => choose('granted')}
              className="rounded-md bg-[#101C46] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#4361EE]"
            >
              Allow Optional
            </button>
            <button
              type="button"
              onClick={() => choose('denied')}
              className="rounded-md border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Essential Only
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
