import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ARTICLES } from '../content.js';
import { CALM_EASE, Container, Eyebrow, Lead, Reveal, SectionTitle, StaggerGrid, StaggerItem } from './ui.jsx';

export default function Articles({ onOpenBooking }) {
  const [activeArticle, setActiveArticle] = useState(null);

  useEffect(() => {
    if (!activeArticle) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveArticle(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeArticle]);

  return (
    <>
      <section
        id="articles"
        className="scroll-mt-20 relative overflow-hidden border-t border-[#EADFD5]/80 bg-white py-20 transition-colors duration-700 ease-in-out dark:border-[#2E2924] dark:bg-[#1C1917] md:py-28"
      >
        <Container className="relative">
          <Reveal>
            <Eyebrow>{ARTICLES.eyebrow}</Eyebrow>
            <SectionTitle>{ARTICLES.title}</SectionTitle>
            <Lead>{ARTICLES.lead}</Lead>
          </Reveal>

          <StaggerGrid as="ul" className="mt-12 grid gap-6 sm:mt-14 lg:grid-cols-3">
            {ARTICLES.items.map((article) => (
              <StaggerItem as="li" key={article.id}>
                <article className="flex h-full flex-col rounded-3xl border border-[#EADFD5]/80 bg-[#FAF6F2]/75 p-7 shadow-card transition-all duration-700 ease-in-out hover:shadow-card-hover dark:border-[#342E28] dark:bg-[#25211D] dark:shadow-[0_12px_32px_rgba(0,0,0,0.35)] sm:p-8">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-transparent bg-[#FDF2EA] px-3.5 py-1 font-sans text-[12.5px] font-bold text-[#C8560C] transition-colors duration-700 dark:border-[#36302A] dark:bg-[#1E1B18] dark:text-[#EAE2DA]">
                      {article.tag}
                    </span>
                    <span className="font-sans text-[13px] text-ink-muted transition-colors duration-700 dark:text-[#A39B93]">
                      {article.readTime}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-[23px] font-bold leading-[1.34] text-ink transition-colors duration-700 ease-in-out dark:text-[#F5EFEA] sm:text-[26px]">
                    {article.title}
                  </h3>

                  <p className="mt-3 flex-1 font-sans text-[15.5px] leading-[1.85] text-ink-body transition-colors duration-700 ease-in-out dark:text-[#B8B0A8]">
                    {article.excerpt}
                  </p>

                  <div className="mt-6 border-t border-[#EADFD5]/80 pt-4 transition-colors duration-700 dark:border-[#342E28]">
                    <button
                      type="button"
                      onClick={() => setActiveArticle(article)}
                      className="group inline-flex min-h-[44px] items-center gap-2 rounded-full px-1 font-sans text-[14.5px] font-bold text-[#C8560C] transition-colors hover:text-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A17]/40 dark:text-[#E86A17] dark:hover:text-[#F28B45]"
                    >
                      <span>اقرأ المقال</span>
                      {/* RTL forward arrow points left */}
                      <span aria-hidden="true" className="transition-transform duration-200 group-hover:-translate-x-1">
                        ←
                      </span>
                    </button>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </Container>
      </section>

      {/* Calm Article Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="article-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setActiveArticle(null)}
            className="fixed inset-0 z-[75] grid place-items-center bg-[#1E1B18]/50 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.28, ease: CALM_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88svh] w-full max-w-[640px] overflow-y-auto rounded-3xl border border-[#EADFD5] bg-[#FAF6F2] p-6 shadow-2xl transition-colors duration-700 dark:border-[#342E28] dark:bg-[#1E1B18] sm:p-9"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="rounded-full border border-transparent bg-[#FDF2EA] px-3.5 py-1 font-sans text-[12.5px] font-bold text-[#C8560C] dark:border-[#36302A] dark:bg-[#25211D] dark:text-[#EAE2DA]">
                    {activeArticle.tag}
                  </span>
                  <span className="font-sans text-[13px] text-ink-muted dark:text-[#A39B93]">{activeArticle.readTime}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  aria-label="إغلاق المقال"
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#EADFD5] bg-white text-ink-body transition-colors hover:border-brand/40 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A17]/40 dark:border-[#36302A] dark:bg-[#25211D] dark:text-[#EAE2DA]"
                >
                  ✕
                </button>
              </div>

              <h2
                id="article-modal-title"
                className="mt-5 font-heading text-[28px] font-bold leading-[1.32] text-ink dark:text-[#F5EFEA] sm:text-[34px]"
              >
                {activeArticle.title}
              </h2>

              <div className="mt-5 space-y-4 font-sans text-[16.5px] leading-[1.95] text-ink-body dark:text-[#B8B0A8]">
                {activeArticle.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="mt-8 flex flex-col items-stretch justify-between gap-3 border-t border-[#EADFD5] pt-6 dark:border-[#342E28] sm:flex-row sm:items-center">
                <p className="font-sans text-[14px] text-ink-muted dark:text-[#A39B93]">هل تشعر بحاجة إلى التحدث مع مختص؟</p>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(null)}
                    className="min-h-[44px] rounded-full border border-[#EADFD5] bg-white px-5 font-sans text-[14px] font-bold text-ink-body transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A17]/40 dark:border-[#36302A] dark:bg-[#25211D] dark:text-[#EAE2DA]"
                  >
                    إغلاق
                  </button>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setActiveArticle(null);
                      if (onOpenBooking) onOpenBooking();
                    }}
                    className="min-h-[44px] rounded-full bg-brand px-6 font-sans text-[14px] font-bold text-white shadow-cta transition-colors hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A17]/40"
                  >
                    احجز جلستك
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
