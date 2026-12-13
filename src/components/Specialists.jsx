import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import portrait1 from '../assets/portrait-1.svg?raw';
import portrait2 from '../assets/portrait-2.svg?raw';
import portrait3 from '../assets/portrait-3.svg?raw';
import { SPECIALISTS } from '../content.js';
import { CALM_EASE, Container, Eyebrow, Lead, Note, Reveal, SectionTitle } from './ui.jsx';

const PORTRAITS = {
  'sp-1': portrait1,
  'sp-2': portrait2,
  'sp-3': portrait3,
};

export default function Specialists({ activeMood = null, onClearMood, onBookSpecialist, onOpenBookingWithMood }) {
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    if (activeMood?.filter) {
      setFilter(activeMood.filter);
    }
  }, [activeMood]);

  const visibleCards =
    filter === 'all'
      ? SPECIALISTS.cards
      : SPECIALISTS.cards.filter((c) => (c.categories ? c.categories.includes(filter) : c.category === filter));

  return (
    <section
      id="specialists"
      className="scroll-mt-20 relative overflow-hidden bg-[#FAF6F2] py-20 transition-colors duration-700 ease-in-out dark:bg-[#141210] md:py-28"
    >
      <Container className="relative">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <Eyebrow>{SPECIALISTS.eyebrow}</Eyebrow>
            <SectionTitle>{SPECIALISTS.title}</SectionTitle>
            <Lead>{SPECIALISTS.lead}</Lead>
          </Reveal>

          {/* Calm specialty filter pills */}
          <Reveal delay={0.1}>
            <div role="tablist" aria-label="تصفية الاختصاصيين حسب المجال" className="flex flex-wrap items-center gap-2">
              {SPECIALISTS.filters.map((f) => {
                const active = filter === f.id;
                return (
                  <motion.button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setFilter(f.id)}
                    className={`min-h-[44px] rounded-full px-4 py-2 font-sans text-[13.5px] font-bold transition-colors duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A17]/40 ${
                      active
                        ? 'bg-brand text-white shadow-cta'
                        : 'border border-[#EADFD5]/90 bg-white text-ink-body hover:border-brand/35 hover:text-ink dark:border-[#36302A] dark:bg-[#24201C] dark:text-[#EAE2DA] dark:hover:border-[#E86A17]/50'
                    }`}
                  >
                    {f.label}
                  </motion.button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Active mood banner when user arrived via the Hero "كيف تشعر اليوم؟" bar */}
        <AnimatePresence>
          {activeMood && (
            <motion.div
              key={activeMood.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: CALM_EASE }}
              className="mt-8 flex flex-col items-start justify-between gap-3 rounded-2xl border border-[#E86A17]/30 bg-[#FDF2EA] px-5 py-3.5 transition-colors duration-700 dark:border-[#E86A17]/40 dark:bg-[#251E19] sm:flex-row sm:items-center"
            >
              <p className="font-sans text-[14px] text-ink dark:text-[#F5EFEA]">
                <span className="font-bold text-[#C8560C] dark:text-[#F28B45]">اخترت «{activeMood.label}»</span> — نعرض لك الاختصاصيين الأنسب لدعمك الآن.
              </p>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onOpenBookingWithMood && onOpenBookingWithMood()}
                  className="min-h-[38px] rounded-full bg-brand px-4 py-1.5 font-sans text-[13px] font-bold text-white shadow-sm transition-colors hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A17]/40"
                >
                  متابعة الحجز السريع
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFilter('all');
                    if (onClearMood) onClearMood();
                  }}
                  className="min-h-[38px] rounded-full border border-[#EADFD5] bg-white px-3.5 py-1.5 font-sans text-[12.5px] font-medium text-ink-muted transition-colors hover:text-ink dark:border-[#36302A] dark:bg-[#24201C] dark:text-[#A39B93] dark:hover:text-[#F5EFEA]"
                >
                  عرض الكل
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.ul layout className="mt-10 grid gap-6 sm:mt-12 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleCards.map((card, i) => (
              <motion.li
                layout
                key={card.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.45, delay: i * 0.06, ease: CALM_EASE }}
                whileHover={{ y: -4, transition: { duration: 0.25, ease: 'easeOut' } }}
                className="h-full"
              >
                <article
                  className={`flex h-full flex-col rounded-3xl border bg-white p-7 shadow-card transition-all duration-700 ease-in-out hover:shadow-card-hover dark:bg-[#1E1B18] dark:shadow-[0_12px_32px_rgba(0,0,0,0.35)] sm:p-8 ${
                    activeMood
                      ? 'border-[#E86A17]/35 ring-1 ring-[#E86A17]/15 dark:border-[#E86A17]/45'
                      : 'border-[#EADFD5]/80 dark:border-[#342E28]'
                  }`}
                >
                  {/* Top row: avatar + availability status pill */}
                  <div className="flex items-start justify-between gap-3">
                    <div
                      aria-hidden="true"
                      className="h-[78px] w-[78px] shrink-0 overflow-hidden rounded-full ring-2 ring-[#EADFD5] transition-all duration-700 dark:ring-[#342E28] sm:h-[86px] sm:w-[86px] [&>svg]:block [&>svg]:h-full [&>svg]:w-full"
                      dangerouslySetInnerHTML={{ __html: PORTRAITS[card.id] || portrait1 }}
                    />
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CBE4CE] bg-[#F1F8F2] px-3 py-1.5 font-sans text-[12.5px] font-bold text-[#2B6634] transition-colors duration-700 dark:border-[#2C4731] dark:bg-[#19281C] dark:text-[#84D48F]">
                      <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#388E44] dark:bg-[#52B760]" />
                      <span>{card.availability}</span>
                    </span>
                  </div>

                  {/* Identity & role */}
                  <div className="mt-5">
                    <h3 className="font-heading text-[24px] font-bold leading-[1.3] text-ink transition-colors duration-700 ease-in-out dark:text-[#F5EFEA] sm:text-[26px]">
                      {card.name}
                    </h3>
                    <p className="mt-1 font-sans text-[14.5px] font-medium text-ink-body transition-colors duration-700 ease-in-out dark:text-[#B8B0A8]">
                      {card.title}
                    </p>
                  </div>

                  {/* Soft specialty pills */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-transparent bg-[#FDF2EA] px-3.5 py-1 font-sans text-[12.5px] font-bold text-[#C8560C] transition-colors duration-700 ease-in-out dark:border-[#36302A] dark:bg-[#25211D] dark:text-[#EAE2DA]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Calm summary */}
                  <p className="mt-4 flex-1 font-sans text-[15px] leading-[1.85] text-ink-body transition-colors duration-700 ease-in-out dark:text-[#B8B0A8]">
                    {card.bio}
                  </p>

                  {/* Session metadata bar */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#EADFD5]/70 pt-4 font-sans text-[13px] text-ink-muted transition-colors duration-700 ease-in-out dark:border-[#342E28] dark:text-[#A39B93]">
                    <span>اللغات: {card.languages}</span>
                    <span>جلسة {card.duration}</span>
                  </div>

                  {/* Uncluttered booking CTA */}
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onBookSpecialist && onBookSpecialist(card)}
                    className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-brand px-7 font-sans text-[15px] font-bold text-white shadow-cta transition-colors duration-200 hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A17]/40"
                  >
                    {SPECIALISTS.cta}
                  </motion.button>
                </article>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <Note className="mt-8">{SPECIALISTS.note}</Note>
      </Container>
    </section>
  );
}
