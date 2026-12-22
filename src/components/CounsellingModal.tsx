import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { MEDIA_ASSETS, SITE_CONFIG } from '../data/siteConfig';
import { LeadForm } from './LeadForm';
import type { LegalTab } from './LegalModal';

export interface CounsellingModalState {
  open: boolean;
  source: string;
  mode: 'counselling' | 'appointment';
  defaultCourse?: string;
  defaultLocation?: string;
  defaultMessage?: string;
}

interface CounsellingModalProps {
  state: CounsellingModalState;
  onClose: () => void;
  onOpenLegal: (tab: LegalTab) => void;
}

export function CounsellingModal({ state, onClose, onOpenLegal }: CounsellingModalProps) {
  return (
    <AnimatePresence>
      {state.open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1433]/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="counselling-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close counselling form"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-[#101C46] transition-colors hover:bg-slate-200"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="pr-10">
              <img
                src={MEDIA_ASSETS.logo}
                alt={`${SITE_CONFIG.brandName} – ${SITE_CONFIG.tagline}`}
                width={1926}
                height={619}
                className="mb-2 h-9 w-auto object-contain"
              />
              <p className="text-xs font-semibold tracking-[0.12em] text-[#4361EE] uppercase">
                Free Initial Guidance
              </p>
              <h3
                id="counselling-modal-title"
                className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#101C46]"
              >
                {state.mode === 'appointment'
                  ? 'Book Your Counselling Slot'
                  : 'Get Free Admission Counselling'}
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Students and parents are welcome to join. Share your preferences and our team will
                reach out with structured next steps.
              </p>
            </div>

            <div className="mt-6">
              <LeadForm
                key={`${state.source}-${state.defaultCourse ?? ''}-${state.defaultLocation ?? ''}`}
                source={state.source}
                defaultCourse={state.defaultCourse}
                defaultLocation={state.defaultLocation}
                defaultMessage={state.defaultMessage}
                showAppointmentFields={state.mode === 'appointment'}
                submitLabel={
                  state.mode === 'appointment'
                    ? 'Confirm Counselling Request'
                    : 'Get Free Admission Guidance'
                }
                onOpenLegal={(tab) => {
                  onClose();
                  onOpenLegal(tab);
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
