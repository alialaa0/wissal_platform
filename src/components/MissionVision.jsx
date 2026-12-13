import { MVV } from '../content.js';
import { AccentCard, Container, Eyebrow, Reveal, SectionTitle, StaggerGrid, StaggerItem } from './ui.jsx';

export default function MissionVision() {
  return (
    <section className="relative overflow-hidden border-y border-[#EADFD5]/80 bg-[#FDF6F0] py-20 transition-colors duration-700 ease-in-out dark:border-[#2E2924] dark:bg-[#1C1917] md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_85%_85%,rgba(246,223,206,0.55),transparent_72%)] transition-opacity duration-700 ease-in-out dark:opacity-0"
      />
      <Container className="relative">
        <Reveal>
          <Eyebrow>{MVV.eyebrow}</Eyebrow>
          <SectionTitle>{MVV.title}</SectionTitle>
        </Reveal>

        <StaggerGrid className="mt-12 grid gap-5 sm:mt-14 sm:gap-6 lg:grid-cols-3">
          {MVV.cards.map((card) => (
            <StaggerItem key={card.n} className="h-full">
              <AccentCard surface="bg-white dark:bg-[#25211D]" className="flex h-full flex-col">
                <span className="inline-flex w-fit items-center rounded-full border border-transparent bg-[#FDF2EA] px-3 py-1 font-sans text-[13px] font-bold text-[#C8560C] transition-colors duration-700 ease-in-out dark:border-[#36302A] dark:bg-[#1E1B18] dark:text-[#E86A17]">
                  <span dir="ltr">{card.n}</span>
                </span>
                <h3 className="mt-4 font-heading text-[24px] font-bold leading-[1.32] text-ink transition-colors duration-700 ease-in-out dark:text-[#F5EFEA] sm:text-[27px]">
                  {card.title}
                </h3>
                {card.list ? (
                  <ul className="mt-3.5 space-y-2.5">
                    {card.list.map((value) => (
                      <li
                        key={value}
                        className="flex items-center gap-2.5 font-sans text-[15.5px] text-ink-body transition-colors duration-700 ease-in-out dark:text-[#B8B0A8] sm:text-[16.5px]"
                      >
                        <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-brand" />
                        <span>{value}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3.5 font-sans text-[15.5px] leading-[1.85] text-ink-body transition-colors duration-700 ease-in-out dark:text-[#B8B0A8] sm:text-[16.5px]">
                    {card.body}
                  </p>
                )}
              </AccentCard>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Container>
    </section>
  );
}
