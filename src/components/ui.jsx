import { motion, useReducedMotion } from 'framer-motion';

export const CALM_EASE = [0.22, 1, 0.36, 1];

export function Container({ children, className = '' }) {
  return <div className={`mx-auto w-full max-w-page px-5 sm:px-8 lg:px-10 ${className}`}>{children}</div>;
}

export function Reveal({ children, delay = 0, className = '', as = 'div' }) {
  const reduce = useReducedMotion();
  const Tag = motion[as] || motion.div;
  if (reduce) {
    const Plain = as;
    return <Plain className={className}>{children}</Plain>;
  }
  return (
    <Tag
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05, margin: '80px' }}
      transition={{ duration: 0.65, delay, ease: CALM_EASE }}
      className={className}
    >
      {children}
    </Tag>
  );
}

const gridVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: CALM_EASE },
  },
};

export function StaggerGrid({ children, className = '', as = 'div' }) {
  const reduce = useReducedMotion();
  const Tag = motion[as] || motion.div;
  if (reduce) {
    const Plain = as;
    return <Plain className={className}>{children}</Plain>;
  }
  return (
    <Tag
      variants={gridVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.05, margin: '80px' }}
      className={className}
    >
      {children}
    </Tag>
  );
}

export function StaggerItem({ children, className = '', as = 'div', lift = true }) {
  const reduce = useReducedMotion();
  const Tag = motion[as] || motion.div;
  if (reduce) {
    const Plain = as;
    return <Plain className={className}>{children}</Plain>;
  }
  return (
    <Tag
      variants={cardVariants}
      whileHover={lift ? { y: -4, transition: { duration: 0.25, ease: 'easeOut' } } : undefined}
      className={className}
    >
      {children}
    </Tag>
  );
}

/**
 * Warm section eyebrow pill (adapts smoothly to Evening Calm dark mode).
 */
export function Eyebrow({ children }) {
  return (
    <p className="inline-flex items-center gap-2 rounded-full border border-[#EADFD5]/80 bg-[#FDF2EA] px-3.5 py-1.5 font-sans text-[13px] font-bold text-[#C8560C] transition-colors duration-700 ease-in-out dark:border-[#36302A] dark:bg-[#24201C] dark:text-[#EAE2DA] sm:text-[13.5px]">
      <span aria-hidden="true" className="inline-block h-2 w-2 rounded-full bg-brand" />
      <span>{children}</span>
    </p>
  );
}

/**
 * Section headline rendered strictly in WissalDisplay (font-heading).
 */
export function SectionTitle({ children, className = '' }) {
  return (
    <h2
      className={`mt-4 font-heading text-[30px] font-bold leading-[1.3] text-ink transition-colors duration-700 ease-in-out dark:text-[#F5EFEA] sm:text-[38px] sm:leading-[1.28] lg:text-[44px] lg:leading-[1.26] ${className}`}
    >
      {children}
    </h2>
  );
}

export function Lead({ children, className = '' }) {
  return (
    <p className={`mt-4 max-w-[65ch] font-sans text-[16px] leading-[1.9] text-ink-body transition-colors duration-700 ease-in-out dark:text-[#B8B0A8] sm:text-[17.5px] ${className}`}>
      {children}
    </p>
  );
}

export function Note({ children, className = '' }) {
  return (
    <p className={`font-sans text-[13.5px] leading-[1.75] text-ink-muted transition-colors duration-700 ease-in-out dark:text-[#A39B93] sm:text-[14px] ${className}`}>
      {children}
    </p>
  );
}

/**
 * Tactile warm card with vertical terracotta bar on the RTL start (right) edge.
 */
export function AccentCard({ children, className = '', surface = 'bg-white dark:bg-[#1E1B18]' }) {
  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-[#EADFD5]/80 ${surface} py-7 pe-6 ps-9 shadow-card transition-all duration-700 ease-in-out hover:shadow-card-hover dark:border-[#342E28] dark:shadow-[0_12px_32px_rgba(0,0,0,0.35)] sm:py-8 sm:pe-8 sm:ps-10 ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-6 start-3.5 w-[4px] rounded-full bg-gradient-to-b from-brand to-brand-hover"
      />
      {children}
    </div>
  );
}
