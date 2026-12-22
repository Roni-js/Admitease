import { lazy, Suspense, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { SITE_CONFIG } from './data/siteConfig';
import { captureUtmParams, initOptionalTrackers } from './utils/tracking';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BenefitsStrip } from './components/BenefitsStrip';
import { CoursesSection } from './components/CoursesSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { AdmissionProcessSection } from './components/AdmissionProcessSection';
import { MbaSpotlightSection } from './components/MbaSpotlightSection';
import { ParentsSection } from './components/ParentsSection';
import { ResourcesSection } from './components/ResourcesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { CounsellingModal, type CounsellingModalState } from './components/CounsellingModal';
import { LegalModal, type LegalTab } from './components/LegalModal';
import { MobileStickyNav } from './components/MobileStickyNav';
import { ConsentBanner } from './components/ConsentBanner';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { NotFoundPage } from './components/NotFoundPage';
import { getSeoPageByPath } from './data/seoData';

const CLOSED_MODAL: CounsellingModalState = {
  open: false,
  source: 'general',
  mode: 'counselling',
};

const SeoPage = lazy(() =>
  import('./components/SeoPage').then((module) => ({
    default: module.SeoPage,
  })),
);

function HomeApp() {
  const [modalState, setModalState] = useState<CounsellingModalState>(CLOSED_MODAL);
  const [legalTab, setLegalTab] = useState<LegalTab>(null);

  useEffect(() => {
    captureUtmParams();
    initOptionalTrackers();
  }, []);

  function openCounselling(options: Partial<CounsellingModalState> = {}) {
    setModalState({
      open: true,
      source: options.source ?? 'general_cta',
      mode: options.mode ?? 'counselling',
      defaultCourse: options.defaultCourse,
      defaultLocation: options.defaultLocation,
      defaultMessage: options.defaultMessage,
    });
  }

  function handleExpertChat() {
    const number = SITE_CONFIG.contact.whatsappNumber.replace(/\D/g, '');
    if (number) {
      const url = `https://wa.me/${number}?text=${encodeURIComponent(SITE_CONFIG.contact.whatsappMessage)}`;
      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
    openCounselling({
      source: 'whatsapp_expert_request',
      mode: 'counselling',
      defaultMessage: 'Requesting WhatsApp / quick chat admission guidance for 2027–28.',
    });
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8FAFF] text-[#101C46]">
        <Navbar onOpenCounselling={(opts) => openCounselling(opts)} />

        <main>
          <HeroSection
            onOpenCounselling={(opts) => openCounselling(opts)}
            onOpenLegal={(tab) => setLegalTab(tab)}
          />
          <BenefitsStrip />
          <CoursesSection onOpenLegal={(tab) => setLegalTab(tab)} />
          <WhyChooseSection />
          <AdmissionProcessSection onOpenCounselling={(opts) => openCounselling(opts)} />
          <MbaSpotlightSection onOpenMbaCounselling={(opts) => openCounselling(opts)} />
          <ParentsSection onSpeakWithCounsellor={(opts) => openCounselling({ ...opts, mode: 'appointment' })} />
          <ResourcesSection onOpenCounselling={(opts) => openCounselling(opts)} />
          <TestimonialsSection />
          <FaqSection />
          <FinalCtaSection
            onBookCounselling={(opts) => openCounselling(opts)}
            onChatExpert={handleExpertChat}
          />
        </main>

        <Footer
          onOpenCounselling={(opts) => openCounselling(opts)}
          onOpenLegal={(tab) => setLegalTab(tab)}
        />

        <CounsellingModal
          state={modalState}
          onClose={() => setModalState(CLOSED_MODAL)}
          onOpenLegal={(tab) => setLegalTab(tab)}
        />

        <LegalModal activeTab={legalTab} onChangeTab={setLegalTab} />

        <FloatingWhatsApp onClick={handleExpertChat} />

        <MobileStickyNav
          onWhatsAppClick={handleExpertChat}
          onApplyClick={() => openCounselling({ source: 'mobile_sticky_apply', mode: 'appointment' })}
        />

        <ConsentBanner onOpenLegal={(tab) => setLegalTab(tab)} />
      </div>
    </MotionConfig>
  );
}

export default function App() {
  const pathname = window.location.pathname;
  if (pathname !== '/') {
    const seoPage = getSeoPageByPath(pathname);
    return seoPage ? (
      <Suspense
        fallback={
          <div className="min-h-screen bg-[#F8FAFF] px-6 py-24 text-center text-[#101C46]">
            Loading page…
          </div>
        }
      >
        <SeoPage page={seoPage} />
      </Suspense>
    ) : (
      <NotFoundPage />
    );
  }
  return <HomeApp />;
}
