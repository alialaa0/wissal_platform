import { motion } from 'framer-motion';
import { CRISIS } from '../content.js';
import { Container, Reveal } from './ui.jsx';

function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-4 w-4 text-[#C8560C] dark:text-[#E86A17]"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export default function Crisis() {
  return (
    <section
      aria-label="إن كنت في خطر الآن"
      className="bg-[#FAF6F2] py-20 transition-colors duration-700 ease-in-out dark:bg-[#1C1917] md:py-24"
    >
      <Container>
        <Reveal>
          <div className="relative mx-auto max-w-[860px] overflow-hidden rounded-3xl border border-brand/30 bg-white shadow-[0_18px_50px_-24px_rgba(232,106,23,0.28)] transition-colors duration-700 ease-in-out dark:border-brand/40 dark:bg-[#25211D] dark:shadow-[0_20px_54px_-24px_rgba(0,0,0,0.65)]">
            <div aria-hidden="true" className="absolute inset-y-0 start-0 w-[6px] bg-gradient-to-b from-brand to-brand-hover" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_100%_0%,rgba(246,223,206,0.6),transparent_62%)] transition-opacity duration-700 dark:opacity-0"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_100%_0%,rgba(232,106,23,0.14),transparent_62%)] opacity-0 transition-opacity duration-700 dark:opacity-100"
            />
            <div className="relative px-6 py-8 sm:px-10 sm:py-10">
              <p className="inline-flex items-center gap-2 rounded-full bg-brand px-4 py-1.5 font-sans text-[13px] font-bold text-white shadow-sm">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-white" />
                <span>خطر الآن</span>
              </p>
              <h2 className="mt-4 font-heading text-[30px] font-bold leading-[1.3] text-ink transition-colors duration-700 ease-in-out dark:text-[#F5EFEA] sm:text-[38px]">
                {CRISIS.title}
              </h2>
              <p className="mt-3 max-w-[62ch] font-sans text-[15.5px] leading-[1.85] text-ink-body transition-colors duration-700 ease-in-out dark:text-[#B8B0A8] sm:text-[17px]">
                {CRISIS.body}
              </p>

              <p className="mt-7 font-sans text-[14px] font-bold text-ink transition-colors duration-700 ease-in-out dark:text-[#F5EFEA]">
                {CRISIS.label}
              </p>
              <ul className="mt-3.5 grid gap-3.5 sm:grid-cols-2">
                {CRISIS.lines.map((line) => (
                  <li key={line.tel}>
                    <motion.a
                      href={`tel:${line.tel}`}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.99 }}
                      className="flex min-h-[72px] items-center justify-between gap-3 rounded-2xl border border-[#EADFD5] bg-[#FDF6F0] px-5 py-3.5 transition-colors duration-500 hover:border-brand hover:bg-[#FDF2EA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A17]/40 dark:border-[#342E28] dark:bg-[#1E1B18] dark:hover:border-brand dark:hover:bg-[#2C231C]"
                    >
                      <span className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap font-sans text-[13px] font-bold text-[#C8560C] dark:text-[#E86A17]">
                        <PhoneIcon />
                        <span>اتصل الآن</span>
                      </span>
                      <span
                        dir="ltr"
                        className="font-sans text-[24px] font-bold leading-none text-ink transition-colors duration-700 ease-in-out dark:text-[#F5EFEA] sm:text-[28px]"
                      >
                        {line.display}
                      </span>
                    </motion.a>
                  </li>
                ))}
              </ul>
              <p className="mt-4 font-sans text-[13.5px] text-ink-muted transition-colors duration-700 dark:text-[#A39B93]">
                اضغط على الرقم للاتصال مباشرة.
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
