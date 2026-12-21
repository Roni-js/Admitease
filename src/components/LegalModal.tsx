import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

export type LegalTab = 'privacy' | 'terms' | 'disclaimer' | null;

interface LegalModalProps {
  activeTab: LegalTab;
  onChangeTab: (tab: LegalTab) => void;
}

const CONTENT: Record<Exclude<LegalTab, null>, { title: string; paragraphs: string[] }> = {
  privacy: {
    title: 'Privacy Policy',
    paragraphs: [
      'AdmitEase collects only the information you voluntarily submit through our counselling, course enquiry, and appointment forms—such as your full name, mobile number, email address, preferred course, location, and optional academic notes.',
      'Submitted enquiry information is used exclusively to respond to your admission guidance request and coordinate counselling conversations. We do not sell your personal details.',
      'Optional marketing analytics (Google Analytics 4, Meta Pixel, or Google Ads conversion tags) activate strictly when configured by the site administrator and only after you grant explicit consent via our cookie notice.',
      'You may request updates or deletion of your submitted enquiry record by contacting the AdmitEase team through your active enquiry reference.',
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    paragraphs: [
      'By using the AdmitEase website, you agree to provide accurate contact and academic information when submitting counselling requests.',
      'Educational guides, course durations, and entrance exam summaries displayed on this site are for general informational purposes only. Programme structures and admission timelines change periodically and must be confirmed directly on official university and testing-agency websites.',
      'AdmitEase reserves the right to update website content, configurable institutional listings, and counselling availability without prior notice.',
    ],
  },
  disclaimer: {
    title: 'Admission Disclaimer',
    paragraphs: [
      'AdmitEase is an independent education admission consultancy providing information, shortlisting support, and counselling guidance. AdmitEase does not guarantee admission, seat allotment, entrance exam scores, scholarships, or education loan approval at any institution.',
      'Course guides, durations, and exam summaries displayed on this website are indicative only. Final eligibility decisions, fees, regulatory approvals (UGC, AICTE, BCI, PCI, etc.), and admission offers are governed solely by the respective institutions and authorised counselling bodies.',
      'Any tuition, hostel, or statutory examination fees must always be paid directly to the verified institution or official testing authority through authorised channels.',
    ],
  },
};

export function LegalModal({ activeTab, onChangeTab }: LegalModalProps) {
  return (
    <AnimatePresence>
      {activeTab && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => onChangeTab(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1433]/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={() => onChangeTab(null)}
              aria-label="Close legal notice"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-[#101C46] hover:bg-slate-200"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-5 flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4 pr-10">
              {(['privacy', 'terms', 'disclaimer'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => onChangeTab(tab)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    activeTab === tab
                      ? 'bg-[#101C46] text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-[#101C46]'
                  }`}
                >
                  {CONTENT[tab].title}
                </button>
              ))}
            </div>

            <h3
              id="legal-modal-title"
              className="font-display text-2xl font-extrabold text-[#101C46]"
            >
              {CONTENT[activeTab].title}
            </h3>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-600">
              {CONTENT[activeTab].paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
