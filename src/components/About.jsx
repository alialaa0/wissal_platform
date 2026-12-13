import { ABOUT } from '../content.js';
import { Container, Eyebrow, Lead, Reveal, SectionTitle, StaggerGrid, StaggerItem } from './ui.jsx';

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 relative overflow-hidden border-t border-[#EADFD5]/80 bg-white py-20 transition-colors duration-700 ease-in-out dark:border-[#2E2924] dark:bg-[#141210] md:py-28"
    >
      <Container className="relative">
        <Reveal>
          <Eyebrow>{ABOUT.eyebrow}</Eyebrow>
          <SectionTitle>{ABOUT.title}</SectionTitle>
          <Lead>{ABOUT.lead}</Lead>
        </Reveal>

        <StaggerGrid as="ul" className="mt-12 grid gap-5 sm:mt-14 sm:grid-cols-3 sm:gap-6">
          {ABOUT.axes.map((axis) => (
            <StaggerItem as="li" key={axis.title}>
              <div className="h-full rounded-3xl border border-[#EADFD5]/80 bg-[#FDF6F0]/80 p-7 shadow-card transition-all duration-700 ease-in-out hover:shadow-card-hover dark:border-[#342E28] dark:bg-[#1E1B18] dark:shadow-[0_12px_32px_rgba(0,0,0,0.35)] sm:p-8">
                <div className="flex items-center gap-2.5">
                  <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-brand" />
                  <h3 className="font-heading text-[22px] font-bold leading-[1.32] text-ink transition-colors duration-700 ease-in-out dark:text-[#F5EFEA] sm:text-[25px]">
                    {axis.title}
                  </h3>
                </div>
                <p className="mt-3 font-sans text-[15.5px] leading-[1.85] text-ink-body transition-colors duration-700 ease-in-out dark:text-[#B8B0A8] sm:text-[16.5px]">
                  {axis.body}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Container>
    </section>
  );
}
