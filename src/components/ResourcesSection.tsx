import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, BookOpenText, CheckCircle2, X } from 'lucide-react';
import { ARTICLES, type GuidanceArticle } from '../data/articles';
import { MediaImage } from './MediaImage';

interface ResourcesSectionProps {
  onOpenCounselling: (options: { source: string; defaultMessage?: string }) => void;
}

export function ResourcesSection({ onOpenCounselling }: ResourcesSectionProps) {
  const [activeArticle, setActiveArticle] = useState<GuidanceArticle | null>(null);

  return (
    <section id="resources" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#4361EE] uppercase">
            Career Guidance Resources
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#101C46] sm:text-4xl">
            Clear Answers Before You Decide.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Practical reading guides written to help Indian students and families evaluate courses,
            exams, and higher education budgets.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ARTICLES.map((article) => (
            <article
              key={article.id}
              onClick={() => setActiveArticle(article)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFF] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4361EE]/40 hover:bg-white hover:shadow-md"
            >
              {article.image ? (
                <div className="h-44 overflow-hidden">
                  <MediaImage
                    src={article.image}
                    alt={article.imageAlt || article.title}
                    fallbackTitle={article.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              ) : (
                <div className="flex h-44 flex-col justify-between bg-gradient-to-br from-[#101C46] to-[#27408B] p-6 text-white">
                  <BookOpenText className="h-6 w-6 text-[#FFC857]" strokeWidth={1.6} />
                  <p className="text-xs font-medium text-white/80">{article.publishedLabel}</p>
                </div>
              )}

              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs text-slate-500">
                  {article.category} · {article.readTime}
                </p>
                <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#101C46] transition-colors group-hover:text-[#4361EE]">
                  {article.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{article.excerpt}</p>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveArticle(article);
                  }}
                  className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-[#4361EE]"
                >
                  <span>Read Article</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveArticle(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1433]/70 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="article-reader-title"
          >
            <motion.article
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article reader"
                className="sticky top-4 float-right z-10 mr-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#101C46] shadow-sm transition-colors hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>

              {activeArticle.image && (
                <div className="h-52 w-full overflow-hidden">
                  <MediaImage
                    src={activeArticle.image}
                    alt={activeArticle.imageAlt || activeArticle.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              <div className="p-6 sm:p-8">
                <p className="text-xs text-slate-500">
                  {activeArticle.category} · {activeArticle.readTime} · {activeArticle.publishedLabel}
                </p>
                <h3
                  id="article-reader-title"
                  className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#101C46]"
                >
                  {activeArticle.title}
                </h3>

                <div className="mt-6 rounded-xl bg-[#F8FAFF] p-5">
                  <h4 className="font-display text-sm font-bold text-[#101C46]">Key Takeaways</h4>
                  <ul className="mt-2.5 space-y-2 text-sm text-slate-700">
                    {activeArticle.keyTakeaways.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4361EE]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 space-y-6">
                  {activeArticle.sections.map((section) => (
                    <div key={section.heading}>
                      <h4 className="font-display text-lg font-bold text-[#101C46]">
                        {section.heading}
                      </h4>
                      {section.body.map((paragraph) => (
                        <p key={paragraph} className="mt-2 text-sm leading-relaxed text-slate-600">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
                  <p className="text-xs text-slate-500">
                    Have questions specific to your profile?
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      const title = activeArticle.title;
                      setActiveArticle(null);
                      onOpenCounselling({
                        source: 'article_reader_cta',
                        defaultMessage: `Reading "${title}" and would like personalised guidance.`,
                      });
                    }}
                    className="rounded-lg bg-[#FFC857] px-5 py-2.5 text-sm font-bold text-[#101C46] hover:bg-[#f5bc43]"
                  >
                    Book Free Counselling
                  </button>
                </div>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
