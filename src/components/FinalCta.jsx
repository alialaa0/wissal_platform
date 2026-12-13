import { motion } from 'framer-motion';
import { FINAL_CTA } from '../content.js';
import { Container, Reveal } from './ui.jsx';

export default function FinalCta({ onOpenBooking }) {
  return (
    <section
      id="start"
      className="scroll-mt-20 relative overflow-hidden bg-[#141414] py-20 transition-colors duration-700 ease-in-out dark:border-t dark:border-[#2E2924] dark:bg-[#141210] md:py-28"
    >
      {/* Preserved warm terracotta top radial spotlight glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(65%_60%_at_50%_0%,rgba(232,106,23,0.44),transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#D15A0E]/20 to-transparent"
      />
      <Container className="relative text-center">
        <Reveal>
          <h2 className="font-heading text-[36px] font-bold leading-[1.3] text-[#F5EFEA] sm:text-[48px] lg:text-[56px]">
            {FINAL_CTA.title}
          </h2>
          <p className="mx-auto mt-4 max-w-[52ch] font-sans text-[16px] leading-[1.85] text-[#FAF6F2]/85 sm:text-[18.5px]">
            {FINAL_CTA.lead}
          </p>
          <motion.button
            type="button"
            onClick={() => onOpenBooking && onOpenBooking()}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="mt-9 inline-flex min-h-[56px] w-full items-center justify-center rounded-full bg-brand px-10 font-sans text-[17px] font-bold text-white shadow-cta transition-colors duration-200 hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A17]/60 sm:w-auto sm:min-w-[280px]"
          >
            {FINAL_CTA.button}
          </motion.button>
          <p className="mt-4 font-sans text-[14px] text-[#FAF6F2]/70 sm:text-[15px]">{FINAL_CTA.note}</p>
        </Reveal>
      </Container>
    </section>
  );
}
