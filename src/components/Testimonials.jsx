import { TESTIMONIALS } from '../content.js';
import { AccentCard, Container, Eyebrow, Note, Reveal, SectionTitle, StaggerGrid, StaggerItem } from './ui.jsx';

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden border-y border-[#EADFD5]/80 bg-[#FDF6F0] py-20 transition-colors duration-700 ease-in-out dark:border-[#2E2924] dark:bg-[#141210] md:py-28"
    >
      <Container className="relative">
        <Reveal>
          <Eyebrow>{TESTIMONIALS.eyebrow}</Eyebrow>
          <SectionTitle>{TESTIMONIALS.title}</SectionTitle>
        </Reveal>

        <StaggerGrid as="ul" className="mt-12 grid gap-6 sm:mt-14 md:grid-cols-2">
          {TESTIMONIALS.cards.map((card) => (
            <StaggerItem as="li" key={card.n}>
              <AccentCard surface="bg-white dark:bg-[#1E1B18]" className="flex h-full flex-col">
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-transparent bg-[#FDF2EA] px-3 py-1 font-sans text-[12.5px] font-bold text-[#C8560C] transition-colors duration-700 dark:border-[#36302A] dark:bg-[#25211D] dark:text-[#EAE2DA]">
                    <span dir="ltr">{card.n}</span>
                  </span>
                  <span aria-hidden="true" className="font-heading text-[36px] leading-none text-brand/35 dark:text-brand/50">
                    «
                  </span>
                </div>
                <blockquote className="mt-4 flex-1 font-sans text-[18px] font-medium leading-[1.9] text-ink transition-colors duration-700 ease-in-out dark:text-[#F5EFEA] sm:text-[19.5px]">
                  {card.quote}
                </blockquote>
                <div className="mt-6 border-t border-[#EADFD5]/80 pt-3.5 transition-colors duration-700 dark:border-[#342E28]">
                  <p className="font-sans text-[14px] font-medium text-ink-muted transition-colors duration-700 dark:text-[#A39B93] sm:text-[14.5px]">
                    {card.meta}
                  </p>
                </div>
              </AccentCard>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <Note className="mt-8">{TESTIMONIALS.note}</Note>
      </Container>
    </section>
  );
}
