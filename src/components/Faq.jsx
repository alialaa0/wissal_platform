import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FAQ } from '../content.js';
import { CALM_EASE, Container, Eyebrow, Reveal, SectionTitle, StaggerGrid, StaggerItem } from './ui.jsx';

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      className="scroll-mt-20 border-t border-[#EADFD5]/80 bg-white py-20 transition-colors duration-700 ease-in-out dark:border-[#2E2924] dark:bg-[#141210] md:py-28"
    >
      <Container>
        <div className="mx-auto max-w-[860px]">
          <Reveal>
            <Eyebrow>{FAQ.eyebrow}</Eyebrow>
            <SectionTitle>{FAQ.title}</SectionTitle>
          </Reveal>

          <StaggerGrid className="mt-10 space-y-3.5 sm:mt-12">
            {FAQ.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const btnId = `faq-btn-${idx}`;
              return (
                <StaggerItem key={item.q} lift={false}>
                  <div
                    className={`overflow-hidden rounded-3xl border transition-colors duration-500 ${
                      isOpen
                        ? 'border-brand/35 bg-[#FDF6F0] shadow-card dark:border-brand/45 dark:bg-[#25211D] dark:shadow-[0_12px_32px_rgba(0,0,0,0.35)]'
                        : 'border-[#EADFD5]/80 bg-[#FAF6F2]/70 hover:border-brand/25 hover:bg-[#FDF6F0]/70 dark:border-[#342E28] dark:bg-[#1E1B18] dark:hover:border-brand/35 dark:hover:bg-[#25211D]'
                    }`}
                  >
                    <h3>
                      <button
                        id={btnId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                        className="flex min-h-[64px] w-full items-center justify-between gap-4 px-6 py-5 text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E86A17]/40 sm:px-7 sm:py-6"
                      >
                        <span className="font-heading text-[21px] font-bold leading-[1.35] text-ink transition-colors duration-700 ease-in-out dark:text-[#F5EFEA] sm:text-[24px]">
                          {item.q}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-colors duration-300 ${
                            isOpen
                              ? 'border-brand bg-brand text-white'
                              : 'border-[#EADFD5] bg-white text-ink-body dark:border-[#36302A] dark:bg-[#24201C] dark:text-[#EAE2DA]'
                          }`}
                        >
                          <motion.svg
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            animate={{ rotate: isOpen ? 180 : 0 }}
                            transition={{ duration: 0.25, ease: CALM_EASE }}
                            className="h-4 w-4"
                          >
                            <path d="M5 8l5 5 5-5" />
                          </motion.svg>
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={btnId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: CALM_EASE }}
                        >
                          <div className="border-t border-[#EADFD5]/80 px-6 pb-6 pt-4 font-sans text-[15.5px] leading-[1.9] text-ink-body transition-colors duration-700 dark:border-[#342E28] dark:text-[#B8B0A8] sm:px-7 sm:text-[17px]">
                            {item.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </Container>
    </section>
  );
}
