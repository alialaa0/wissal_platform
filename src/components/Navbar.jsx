import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const NAV_ITEMS = [
  { label: 'الرئيسية', href: '#top', id: 'top' },
  { label: 'عن وصال', href: '#about', id: 'about' },
  { label: 'الدعم النفسي', href: '#how', id: 'how' },
  { label: 'الاختصاصيون', href: '#specialists', id: 'specialists' },
  { label: 'المقالات', href: '#articles', id: 'articles' },
  { label: 'الأسئلة الشائعة', href: '#faq', id: 'faq' },
];

export default function Navbar({ activeSection = 'top', onNavigate, onOpenBooking }) {
  const [lang, setLang] = useState('AR');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 28);
      const heroEl = document.getElementById('top');
      const threshold = heroEl ? Math.max(360, heroEl.offsetHeight - 140) : 560;
      setPastHero(y > threshold);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const handleLinkClick = (e, href, id) => {
    e.preventDefault();
    setOpen(false);
    if (onNavigate) onNavigate(href, id);
  };

  const handleBookClick = (e) => {
    e.preventDefault();
    setOpen(false);
    if (onOpenBooking) onOpenBooking();
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-700 ease-in-out ${
          scrolled
            ? 'border-b border-[#EADFD5]/60 bg-[#FAF6F2]/85 py-3 shadow-[0_8px_30px_rgb(30,27,24,0.04)] backdrop-blur-md dark:border-[#2E2924] dark:bg-[#1C1917]/85 dark:shadow-[0_8px_30px_rgba(0,0,0,0.35)]'
            : 'border-b border-transparent bg-transparent pt-5 pb-2'
        }`}
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
          <nav aria-label="التنقل الرئيسي" className="grid grid-cols-[1fr_auto] items-center gap-4 lg:grid-cols-[1fr_auto_1fr]">
            {/* Right: brand "وصال •" */}
            <a
              href="#top"
              onClick={(e) => handleLinkClick(e, '#top', 'top')}
              className="flex min-h-[44px] items-center gap-1.5 justify-self-start rounded-full px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A17]/40"
              aria-label="وصال — الصفحة الرئيسية"
            >
              <span className="font-display text-[28px] font-extrabold leading-none tracking-tight text-ink transition-colors duration-700 ease-in-out dark:text-[#F5EFEA]">
                وصال
              </span>
              <span className="mt-2 h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
            </a>

            {/* Center: floating pill with sliding layoutId active indicator */}
            <ul
              className={`hidden items-center gap-1 rounded-full border px-2 py-1.5 transition-colors duration-700 ease-in-out lg:flex ${
                scrolled
                  ? 'border-[#EADFD5]/80 bg-white/90 shadow-[0_4px_20px_-8px_rgba(30,27,24,0.08)] dark:border-[#2E2924] dark:bg-[#24201C]/90 dark:shadow-[0_6px_24px_-8px_rgba(0,0,0,0.45)]'
                  : 'border-white/70 bg-white/85 shadow-pill backdrop-blur dark:border-[#2E2924] dark:bg-[#1C1917]/85 dark:shadow-[0_10px_28px_-12px_rgba(0,0,0,0.55)]'
              }`}
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id} className="relative">
                    <a
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item.href, item.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`relative z-10 flex min-h-[38px] items-center rounded-full px-4 py-1.5 text-[14px] font-medium transition-colors duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A17]/40 ${
                        isActive
                          ? 'font-bold text-ink dark:text-[#F5EFEA]'
                          : 'text-ink-body hover:text-ink dark:text-[#A39B93] dark:hover:text-[#F5EFEA]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="activeNav"
                          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-full border border-[#E86A17]/20 bg-[#FDF2EA] transition-colors duration-700 ease-in-out dark:border-[#E86A17]/35 dark:bg-[#2E241C]"
                          aria-hidden="true"
                        />
                      )}
                      {isActive && (
                        <motion.span
                          layoutId="activeNavBar"
                          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                          className="absolute inset-x-4 -bottom-0.5 mx-auto h-[2.5px] w-4 rounded-full bg-brand"
                          aria-hidden="true"
                        />
                      )}
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Left: clean AR / EN in Hero + Smart Sticky CTA Reveal once scrolled past Hero */}
            <div className="flex items-center gap-3 justify-self-end">
              <div
                className="flex items-center text-[12.5px] font-medium text-ink-muted transition-colors duration-700 ease-in-out dark:text-[#A39B93]"
                dir="ltr"
              >
                {['AR', 'EN'].map((code, i) => (
                  <span key={code} className="flex items-center">
                    {i > 0 && <span className="px-1 opacity-50">/</span>}
                    <button
                      type="button"
                      onClick={() => setLang(code)}
                      aria-pressed={lang === code}
                      className={`min-h-[36px] rounded-md px-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A17]/40 ${
                        lang === code
                          ? 'font-bold text-ink dark:text-[#F5EFEA]'
                          : 'hover:text-ink dark:hover:text-[#F5EFEA]'
                      }`}
                    >
                      {code}
                    </button>
                  </span>
                ))}
              </div>

              {/* Smart Sticky Reveal: appears smoothly only once user scrolls past the Hero */}
              <AnimatePresence>
                {pastHero && (
                  <motion.a
                    key="sticky-book-cta"
                    href="#start"
                    onClick={handleBookClick}
                    initial={{ opacity: 0, x: -12, scale: 0.94 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -10, scale: 0.94 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ scale: 1.02, y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    className="hidden min-h-[42px] items-center rounded-full bg-brand px-5 py-2 text-[13.5px] font-bold text-white shadow-cta transition-colors hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A17]/40 sm:inline-flex"
                  >
                    احجز جلستك
                  </motion.a>
                )}
              </AnimatePresence>

              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-nav-drawer"
                aria-label={open ? 'إغلاق القائمة' : 'فتح القائمة'}
                className="grid h-11 w-11 place-items-center rounded-full border border-ink/10 bg-white text-ink shadow-pill transition-colors duration-700 hover:border-brand/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A17]/40 dark:border-[#36302A] dark:bg-[#24201C] dark:text-[#F5EFEA] lg:hidden"
              >
                <span className="relative block h-3 w-4">
                  <span
                    className={`absolute right-0 h-[2px] w-4 rounded bg-ink transition-all dark:bg-[#F5EFEA] ${
                      open ? 'top-1.5 rotate-45' : 'top-0'
                    }`}
                  />
                  <span
                    className={`absolute right-0 top-1.5 h-[2px] w-3 rounded bg-ink transition-opacity dark:bg-[#F5EFEA] ${
                      open ? 'opacity-0' : ''
                    }`}
                  />
                  <span
                    className={`absolute right-0 h-[2px] w-4 rounded bg-ink transition-all dark:bg-[#F5EFEA] ${
                      open ? 'top-1.5 -rotate-45' : 'top-3'
                    }`}
                  />
                </span>
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      {/* Slide-in RTL mobile navigation drawer with frosted backdrop */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[55] bg-[#1E1B18]/40 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="قائمة التنقل"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 right-0 z-[60] flex w-[min(86vw,340px)] flex-col border-l border-[#EADFD5] bg-[#FAF6F2]/95 p-6 shadow-2xl backdrop-blur-xl transition-colors duration-700 dark:border-[#2E2924] dark:bg-[#1C1917]/95 lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-[#EADFD5]/80 pb-4 dark:border-[#2E2924]">
                <a
                  href="#top"
                  onClick={(e) => handleLinkClick(e, '#top', 'top')}
                  className="flex items-center gap-1.5"
                >
                  <span className="font-display text-[26px] font-extrabold leading-none text-ink dark:text-[#F5EFEA]">
                    وصال
                  </span>
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="إغلاق القائمة"
                  className="grid h-11 w-11 place-items-center rounded-full border border-[#EADFD5] bg-white text-ink-body transition-colors hover:border-brand/40 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A17]/40 dark:border-[#36302A] dark:bg-[#24201C] dark:text-[#EAE2DA]"
                >
                  ✕
                </button>
              </div>

              <ul className="mt-5 flex-1 space-y-1.5 overflow-y-auto">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        onClick={(e) => handleLinkClick(e, item.href, item.id)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`flex min-h-[48px] items-center justify-between rounded-2xl px-4 py-3 text-[15.5px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A17]/40 ${
                          isActive
                            ? 'border border-[#E86A17]/25 bg-[#FDF2EA] font-bold text-[#C8560C] dark:border-[#E86A17]/40 dark:bg-[#2E241C] dark:text-[#F5EFEA]'
                            : 'font-medium text-ink-body hover:bg-white/80 hover:text-ink dark:text-[#A39B93] dark:hover:bg-[#24201C] dark:hover:text-[#F5EFEA]'
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && <span aria-hidden="true" className="h-2 w-2 rounded-full bg-brand" />}
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 border-t border-[#EADFD5]/80 pt-5 dark:border-[#2E2924]">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  onClick={handleBookClick}
                  className="flex min-h-[52px] w-full items-center justify-center rounded-full bg-brand px-6 text-[16px] font-bold text-white shadow-cta transition-colors hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A17]/40"
                >
                  احجز جلستك
                </motion.button>
                <p className="mt-3 text-center text-[12.5px] text-ink-muted dark:text-[#A39B93]">
                  جلسات مجانية وسرية تماماً بدون حكم
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
