import { HOW } from '../content.js';
import { Container, Eyebrow, Lead, Reveal, SectionTitle, StaggerGrid, StaggerItem } from './ui.jsx';

export default function HowItWorks() {
  return (
    <section
      id="how"
      className="scroll-mt-20 relative overflow-hidden bg-[#FAF6F2] py-20 transition-colors duration-700 ease-in-out dark:bg-[#1C1917] md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_60%_at_12%_15%,rgba(246,223,206,0.45),transparent_70%)] transition-opacity duration-700 ease-in-out dark:opacity-0"
      />
      <Container className="relative">
        <Reveal>
          <Eyebrow>{HOW.eyebrow}</Eyebrow>
          <SectionTitle>{HOW.title}</SectionTitle>
          <Lead>{HOW.lead}</Lead>
        </Reveal>

        <StaggerGrid as="ol" className="mt-12 grid gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {HOW.steps.map((step) => (
            <StaggerItem as="li" key={step.n}>
              <div className="flex h-full flex-col rounded-3xl border border-[#EADFD5]/80 bg-white p-7 shadow-card transition-all duration-700 ease-in-out hover:shadow-card-hover dark:border-[#342E28] dark:bg-[#25211D] dark:shadow-[0_12px_32px_rgba(0,0,0,0.35)]">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FDF2EA] font-sans text-[17px] font-bold text-[#C8560C] transition-colors duration-700 ease-in-out dark:bg-[#1E1B18] dark:text-[#E86A17]">
                    <span dir="ltr">{step.n}</span>
                  </span>
                  <span className="rounded-full border border-transparent bg-[#FDF2EA] px-3 py-1 font-sans text-[12px] font-medium text-[#C8560C] transition-colors duration-700 ease-in-out dark:border-[#36302A] dark:bg-[#1E1B18] dark:text-[#EAE2DA]">
                    {step.tag}
                  </span>
                </div>
                <h3 className="mt-6 font-heading text-[22px] font-bold leading-[1.32] text-ink transition-colors duration-700 ease-in-out dark:text-[#F5EFEA] sm:text-[24px]">
                  {step.title}
                </h3>
                <p className="mt-2.5 font-sans text-[15.5px] leading-[1.85] text-ink-body transition-colors duration-700 ease-in-out dark:text-[#B8B0A8]">
                  {step.body}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Container>
    </section>
  );
}
