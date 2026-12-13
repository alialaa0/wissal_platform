import { STATS } from '../content.js';
import { Container, Eyebrow, Reveal, SectionTitle, StaggerGrid, StaggerItem } from './ui.jsx';

export default function Stats() {
  return (
    <section className="relative overflow-hidden border-b border-[#EADFD5]/80 bg-[#FDF6F0] py-20 transition-colors duration-700 ease-in-out dark:border-[#2E2924] dark:bg-[#141210] md:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(65%_70%_at_90%_10%,rgba(246,223,206,0.7),transparent_70%)] transition-opacity duration-700 ease-in-out dark:opacity-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(65%_70%_at_90%_10%,rgba(232,106,23,0.10),transparent_70%)] opacity-0 transition-opacity duration-700 ease-in-out dark:opacity-100"
      />
      <Container className="relative">
        <Reveal>
          <Eyebrow>{STATS.eyebrow}</Eyebrow>
          <SectionTitle>{STATS.title}</SectionTitle>
        </Reveal>

        <StaggerGrid as="ul" className="mt-12 grid gap-5 sm:mt-14 sm:grid-cols-3 sm:gap-6">
          {STATS.items.map((stat) => (
            <StaggerItem as="li" key={stat.label}>
              <div className="h-full rounded-3xl border border-[#EADFD5]/80 bg-white p-7 shadow-card transition-all duration-700 ease-in-out hover:shadow-card-hover dark:border-[#342E28] dark:bg-[#1E1B18] dark:shadow-[0_12px_32px_rgba(0,0,0,0.35)] sm:p-9">
                <span
                  aria-hidden="true"
                  className="block h-[4px] w-20 rounded-full bg-gradient-to-l from-brand-hover to-brand"
                />
                <p className="mt-5 font-sans text-[44px] font-bold leading-none text-brand sm:text-[52px] lg:text-[58px]">
                  <span dir="ltr">{stat.value}</span>
                </p>
                <p className="mt-3 font-sans text-[16px] font-medium text-ink-body transition-colors duration-700 ease-in-out dark:text-[#B8B0A8]">
                  {stat.label}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Container>
    </section>
  );
}
