import { motion, useReducedMotion } from 'framer-motion';
import Scene from './scene/Scene.jsx';

const ease = [0.22, 1, 0.36, 1];
const container = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } } };
const item = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } };

const BADGES = ['مجاني', 'سري', 'بدون حكم'];

export const HERO_MOODS = [
  { id: 'anxiety', label: 'قلق وتوتر', filter: 'anxiety', topic: 'قلق أو توتر مستمر' },
  { id: 'stress', label: 'إرهاق وضغط', filter: 'mood', topic: 'ضغط نفسي وإرهاق' },
  { id: 'listen', label: 'أحتاج لمن يسمعني', filter: 'all', topic: 'أحتاج فقط لمن يسمعني' },
  { id: 'growth', label: 'تطوير الذات', filter: 'growth', topic: 'تطوير الذات' },
];

export default function Hero({
  isOn,
  onToggleLamp,
  selectedMoodId = null,
  onSelectMood,
  onScrollCue,
}) {
  const reduce = useReducedMotion();

  return (
    <>
      {/* Global Evening Calm dark backdrop when pendant lamp is toggled OFF */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(ellipse 65% 80% at 92% 12%, rgba(56, 40, 28, 0.78) 0%, rgba(28, 25, 23, 0.96) 48%, #141210 100%)',
        }}
        initial={false}
        animate={{ opacity: isOn ? 0 : 1 }}
        transition={{ duration: 0.7, ease: 'easeInOut' }}
      />
      {/* Paper grain */}
      <div
        aria-hidden="true"
        className={`paper-grain pointer-events-none absolute inset-0 z-[2] transition-opacity duration-700 ease-in-out ${
          isOn ? 'opacity-40 mix-blend-multiply' : 'opacity-15 mix-blend-overlay'
        }`}
      />

      <main className="relative z-10 mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-6 px-5 pb-2 pt-8 sm:px-8 lg:min-h-[calc(100svh-116px)] lg:grid-cols-[1fr_1.05fr] lg:gap-0 lg:px-10 lg:pt-0">
        {/* Right column (RTL first): content */}
        <motion.section
          variants={container}
          initial="hidden"
          animate="show"
          className="mx-auto w-full max-w-[615px] text-center lg:mx-0 lg:pb-8 lg:text-right"
          aria-labelledby="hero-title"
        >
          <motion.ul variants={item} className="flex flex-wrap items-center justify-center gap-2 lg:justify-start">
            {BADGES.map((b) => (
              <li
                key={b}
                className="rounded-full border border-ink/[0.06] bg-white/90 px-4 py-1.5 text-[13px] font-bold text-ink shadow-[0_4px_14px_-6px_rgba(90,60,40,0.22)] transition-colors duration-700 ease-in-out dark:border-[#36302A] dark:bg-[#24201C] dark:text-[#EAE2DA] dark:shadow-[0_6px_16px_-6px_rgba(0,0,0,0.5)]"
              >
                {b}
              </li>
            ))}
          </motion.ul>

          <motion.h1
            id="hero-title"
            variants={item}
            className="mt-6 font-heading text-[42px] font-bold leading-[1.3] text-ink transition-colors duration-700 ease-in-out dark:text-[#F5EFEA] sm:text-[52px] lg:whitespace-nowrap lg:text-[48px] xl:text-[58px]"
          >
            <span className="relative inline-block">
              جسر
              <BrushUnderline isOn={isOn} />
            </span>{' '}
            الدعم نحو حياة أفضل
          </motion.h1>

          <motion.p
            variants={item}
            className="mx-auto mt-5 max-w-[520px] text-[17px] leading-[1.95] text-ink-body transition-colors duration-700 ease-in-out dark:text-[#B8B0A8] sm:text-[19px] lg:mx-0"
          >
            مساحة عربية آمنة للدعم النفسي، مجانية وسرية، مع اختصاصي صحة نفسية يسمعك بدون حكم.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start">
            <motion.a
              id="book"
              href="#book"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 22 }}
              className="inline-flex h-14 items-center justify-center rounded-full bg-brand px-10 text-[17px] font-bold text-white shadow-cta transition-colors duration-200 hover:bg-brand-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              احجز جلستك
            </motion.a>
            <motion.a
              href="#about"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 22 }}
              className="inline-flex h-14 items-center justify-center rounded-full border-[1.5px] border-[#3D4A66]/45 bg-white/40 px-9 text-[17px] font-bold text-ink backdrop-blur-sm transition-colors duration-700 ease-in-out hover:border-ink/60 hover:bg-white/70 dark:border-[#36302A] dark:bg-[#24201C]/80 dark:text-[#F5EFEA] dark:hover:border-[#E86A17]/60 dark:hover:bg-[#2E2721]"
            >
              تعرف على وصال
            </motion.a>
          </motion.div>

          <motion.p
            variants={item}
            className="mt-6 text-[14px] text-ink-muted transition-colors duration-700 ease-in-out dark:text-[#A39B93]"
          >
            متى كنت مستعدًا. نحن هنا. لا نماذج طويلة، ولا حكم.
          </motion.p>

          {/* Interactive "كيف تشعر اليوم؟" Mood-Check Selector Bar */}
          <motion.div
            variants={item}
            className="mt-7 border-t border-[#E4D8CC] pt-4 transition-colors duration-700 ease-in-out dark:border-[#2E2924]"
          >
            <div className="flex flex-wrap items-center justify-center gap-2 lg:justify-start">
              <span className="me-1 text-[13.5px] font-bold text-ink transition-colors duration-700 ease-in-out dark:text-[#F5EFEA]">
                كيف تشعر اليوم؟
              </span>
              {HERO_MOODS.map((mood) => {
                const active = selectedMoodId === mood.id;
                return (
                  <motion.button
                    key={mood.id}
                    type="button"
                    whileHover={{ scale: 1.02, y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    aria-pressed={active}
                    onClick={() => onSelectMood && onSelectMood(mood)}
                    className={`min-h-[36px] rounded-full border px-3.5 py-1.5 font-sans text-[12.5px] font-medium transition-colors duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A17]/40 sm:text-[13px] ${
                      active
                        ? 'border-[#E86A17] bg-[#FDF2EA] font-bold text-[#C8560C] shadow-sm dark:border-[#E86A17] dark:bg-[#2E231B] dark:text-[#F5EFEA]'
                        : 'border-[#D8CCC0] bg-white/60 text-ink-body hover:border-[#E86A17] hover:bg-[#FDF2EA] hover:text-[#C8560C] dark:border-[#36302A] dark:bg-[#24201C] dark:text-[#EAE2DA] dark:hover:border-[#E86A17] dark:hover:bg-[#2E231B]'
                    }`}
                  >
                    {mood.label}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </motion.section>

        {/* Left column: illustration scene, grounded with floor line & connected shadows */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.1 }}
          className="relative mx-auto w-full max-w-[620px] self-end lg:-ml-10 lg:max-w-none xl:-ml-16"
        >
          <Scene isOn={isOn} onToggleLamp={onToggleLamp} />
        </motion.div>
      </main>

      {/* Centered Bottom Scroll Cue */}
      <div className="relative z-20 flex justify-center pb-4 pt-1">
        <motion.button
          type="button"
          onClick={() => onScrollCue && onScrollCue()}
          animate={reduce ? undefined : { y: [0, 5, 0] }}
          transition={reduce ? undefined : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 py-1.5 font-sans text-[13px] font-medium text-[#7D756E] transition-colors duration-500 hover:text-[#1E1B18] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A17]/40 dark:text-[#A39B93] dark:hover:text-[#F5EFEA]"
        >
          <span>اكتشف كيف نساعدك</span>
          <span aria-hidden="true">↓</span>
        </motion.button>
      </div>
    </>
  );
}

function BrushUnderline({ isOn = true }) {
  const stroke = isOn ? '#1E1B18' : '#E86A17';
  return (
    <svg
      viewBox="0 0 120 24"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -bottom-[0.3em] left-[-6%] h-[0.28em] w-[112%] overflow-visible"
      aria-hidden="true"
    >
      <g filter="url(#brush)">
        {/* Drawn right → left to follow the Arabic writing direction */}
        <motion.path
          d="M116 9 C 92 6, 58 7, 30 11 C 20 12.5, 10 14, 4 16"
          stroke={stroke}
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
          style={{ transition: 'stroke 700ms ease-in-out' }}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.9, duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
        />
        <motion.path
          d="M110 13 C 84 11, 54 12, 22 16"
          stroke={stroke}
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
          opacity="0.55"
          style={{ transition: 'stroke 700ms ease-in-out' }}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 1.05, duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
        />
      </g>
    </svg>
  );
}
