import { TRUST } from '../content.js';
import { Container } from './ui.jsx';

export default function TrustBand() {
  return (
    <section
      aria-label="لماذا وصال"
      className="border-y border-[#EADFD5]/80 bg-white transition-colors duration-700 ease-in-out dark:border-[#2E2924] dark:bg-[#1C1917]"
    >
      <Container>
        <ul className="flex flex-col divide-y divide-[#EADFD5]/70 py-2 dark:divide-[#2E2924] sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:divide-y-0 sm:py-6">
          {TRUST.map((item) => (
            <li key={item} className="flex min-h-[46px] items-center gap-2.5 sm:min-h-0">
              <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-brand" />
              <span className="font-sans text-[15.5px] font-bold text-ink transition-colors duration-700 ease-in-out dark:text-[#F5EFEA] sm:text-[16.5px]">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
