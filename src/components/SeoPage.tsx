import { useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import type { SeoPageData } from '../data/seoData';
import { ARTICLES } from '../data/articles';
import { SITE_CONFIG } from '../data/siteConfig';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { LeadForm } from './LeadForm';
import { SeoHead } from './SeoHead';
import {
  CounsellingModal,
  type CounsellingModalState,
} from './CounsellingModal';
import { LegalModal, type LegalTab } from './LegalModal';

const CLOSED_MODAL: CounsellingModalState = {
  open: false,
  source: 'general',
  mode: 'counselling',
};

function Breadcrumbs({ page }: { page: SeoPageData }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-600">
      <ol className="flex flex-wrap items-center gap-2">
        {page.breadcrumbs.map((item, index) => (
          <li key={`${item.href}-${index}`} className="flex items-center gap-2">
            {index > 0 && <span aria-hidden="true">/</span>}
            {index === page.breadcrumbs.length - 1 ? (
              <span aria-current="page" className="font-medium text-[#101C46]">
                {item.label}
              </span>
            ) : (
              <a href={item.href} className="hover:text-[#4361EE]">
                {item.label}
              </a>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

function ArticleContent({ articleId }: { articleId: string }) {
  const article = ARTICLES.find((item) => item.id === articleId);
  if (!article) {
    return (
      <p className="text-slate-600">
        This article is awaiting editorial publication.
      </p>
    );
  }

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-[#4361EE]/15 bg-[#4361EE]/5 p-6">
        <h2 className="font-display text-xl font-bold text-[#101C46]">
          Key takeaways
        </h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
          {article.keyTakeaways.map((takeaway) => (
            <li key={takeaway}>{takeaway}</li>
          ))}
        </ul>
      </section>

      <nav aria-label="Table of contents" className="rounded-2xl border border-slate-200 p-6">
        <h2 className="font-display text-xl font-bold text-[#101C46]">
          Table of contents
        </h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-[#4361EE]">
          {article.sections.map((section) => (
            <li key={section.heading}>
              <a href={`#${section.heading.toLowerCase().replace(/[^a-z0-Z]+/g, '-')}`}>
                {section.heading}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {article.sections.map((section) => (
        <section
          key={section.heading}
          id={section.heading.toLowerCase().replace(/[^a-z0-Z]+/g, '-')}
        >
          <h2 className="font-display text-2xl font-bold text-[#101C46]">
            {section.heading}
          </h2>
          <div className="mt-4 space-y-4 text-base leading-7 text-slate-700">
            {section.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export function SeoPage({ page }: { page: SeoPageData }) {
  const [modalState, setModalState] =
    useState<CounsellingModalState>(CLOSED_MODAL);
  const [legalTab, setLegalTab] = useState<LegalTab>(null);

  function openCounselling(source: string) {
    setModalState({
      open: true,
      source,
      mode: 'counselling',
      defaultCourse: page.kind === 'course' ? page.h1 : undefined,
      defaultLocation: page.kind === 'location' ? page.h1 : undefined,
      defaultMessage:
        page.kind === 'institution'
          ? `I would like counselling for ${page.h1.replace(' Admission 2027', '')}.`
          : undefined,
    });
  }

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber.replace(
    /\D/g,
    '',
  )}?text=${encodeURIComponent(
    `Hello AdmitEase, I would like counselling about ${page.h1}.`,
  )}`;

  return (
    <>
      <SeoHead page={page} />
      <div className="min-h-screen bg-[#F8FAFF] text-[#101C46]">
        <Navbar
          seoMode
          onOpenCounselling={(options) =>
            setModalState({
              open: true,
              source: options?.source ?? 'seo_navbar',
              mode: options?.mode ?? 'counselling',
            })
          }
        />

        <main className="pt-24">
          <section className="bg-gradient-to-b from-[#101C46] to-[#1A2C67] py-14 text-white sm:py-18">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <Breadcrumbs page={page} />
              <p className="text-xs font-semibold tracking-[0.14em] text-[#FFC857] uppercase">
                Independent Admission Guidance
              </p>
              <h1 className="mt-3 max-w-4xl font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
                {page.h1}
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-7 text-slate-200 sm:text-lg">
                {page.intro}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openCounselling(`seo_${page.kind}_apply`)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#FFC857] px-5 py-3 text-sm font-bold text-[#101C46]"
                >
                  Apply for Counselling
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-5 py-3 text-sm font-bold text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Counselling
                </a>
              </div>
            </div>
          </section>

          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            {page.verificationNotice && (
              <div className="mb-8 rounded-xl border border-amber-300 bg-amber-50 p-5 text-sm leading-6 text-amber-950">
                <strong>Verification notice:</strong> {page.verificationNotice}
              </div>
            )}

            {page.kind === 'listing' && page.listItems && (
              <section aria-label={`${page.h1} directory`}>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {page.listItems.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="rounded-xl border border-slate-200 bg-white p-5 transition-shadow hover:shadow-md"
                    >
                      <span className="font-display text-lg font-bold text-[#101C46]">
                        {item.label}
                      </span>
                      {item.meta && (
                        <span className="mt-2 block text-xs font-semibold text-[#4361EE]">
                          {item.meta}
                        </span>
                      )}
                      {item.description && (
                        <span className="mt-2 block text-sm leading-6 text-slate-600">
                          {item.description}
                        </span>
                      )}
                    </a>
                  ))}
                </div>
              </section>
            )}

            {page.kind === 'blog' && page.articleId && (
              <ArticleContent articleId={page.articleId} />
            )}

            {page.sections.length > 0 && (
              <div className="space-y-10">
                {page.sections.map((section) => (
                  <section key={section.heading}>
                    <h2 className="font-display text-2xl font-bold text-[#101C46]">
                      {section.heading}
                    </h2>
                    <div className="mt-4 space-y-4 text-base leading-7 text-slate-700">
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            )}

            {page.kind === 'institution' && (
              <section className="mt-10 rounded-xl border border-slate-200 bg-white p-5">
                <h2 className="font-display text-xl font-bold text-[#101C46]">
                  Official Institution Website Reference
                </h2>
                <p className="mt-3 text-sm leading-6 text-slate-700">
                  Official website pending manual verification. Use the institution’s
                  official domain only after confirming the exact legal name and campus.
                </p>
              </section>
            )}

            {page.faqs.length > 0 && (
              <section className="mt-12">
                <h2 className="font-display text-2xl font-bold text-[#101C46]">
                  Frequently Asked Questions
                </h2>
                <div className="mt-5 space-y-4">
                  {page.faqs.map((faq) => (
                    <details
                      key={faq.question}
                      className="rounded-xl border border-slate-200 bg-white p-5"
                    >
                      <summary className="cursor-pointer font-semibold text-[#101C46]">
                        {faq.question}
                      </summary>
                      <p className="mt-3 text-sm leading-6 text-slate-700">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {page.relatedLinks.length > 0 && (
              <section className="mt-12">
                <h2 className="font-display text-2xl font-bold text-[#101C46]">
                  Related Pages
                </h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {page.relatedLinks.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="rounded-xl border border-slate-200 bg-white p-5 hover:border-[#4361EE]"
                    >
                      <span className="font-semibold text-[#101C46]">{item.label}</span>
                      {item.description && (
                        <span className="mt-2 block text-sm leading-6 text-slate-600">
                          {item.description}
                        </span>
                      )}
                    </a>
                  ))}
                </div>
              </section>
            )}

            <section className="mt-12 rounded-2xl bg-[#101C46] p-6 text-white sm:p-8">
              <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] text-[#FFC857] uppercase">
                    Free Initial Guidance
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-bold">
                    Request Admission Counselling
                  </h2>
                  <p className="mt-4 text-sm leading-6 text-slate-300">
                    Share your preferred course and location. We will help organise the
                    next questions to verify with the institution.
                  </p>
                </div>
                <LeadForm
                  source={`seo_${page.kind}_${page.path.replace(/\//g, '_')}`}
                  defaultCourse={page.kind === 'course' ? page.h1 : ''}
                  defaultLocation={page.kind === 'location' ? page.h1 : ''}
                  defaultMessage={
                    page.kind === 'institution'
                      ? `I would like guidance for ${page.h1}.`
                      : ''
                  }
                  submitLabel="Get Free Admission Guidance"
                  compact
                  onOpenLegal={(tab) => setLegalTab(tab)}
                />
              </div>
            </section>

            <p className="mt-8 text-xs text-slate-500">
              Last updated: {page.updatedAt}. Information is subject to official
              verification and may change.
            </p>
          </div>
        </main>

        <Footer
          seoMode
          onOpenCounselling={(options) =>
            setModalState({
              open: true,
              source: options.source,
              mode: 'counselling',
              defaultCourse: options.defaultCourse,
            })
          }
          onOpenLegal={(tab) => setLegalTab(tab)}
        />

        <CounsellingModal
          state={modalState}
          onClose={() => setModalState(CLOSED_MODAL)}
          onOpenLegal={(tab) => setLegalTab(tab)}
        />
        <LegalModal activeTab={legalTab} onChangeTab={setLegalTab} />
      </div>
    </>
  );
}
