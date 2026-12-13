import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FOOTER } from '../content.js';
import { CALM_EASE, Container } from './ui.jsx';

const POLICY_DIALOGS = {
  '#privacy': {
    title: 'سياسة الخصوصية',
    points: [
      'سرية تامة: ما يُقال في الجلسة يبقى بينك وبين الاختصاصي وفق سياسة الخصوصية.',
      'بيانات أساسية فقط لحجز الموعد، بدون نماذج طويلة أو مشاركة مع أطراف خارجية.',
      'لا نستخدم أدوات تتبع إعلانية أو ملفات تعريف ارتباط تسويقية.',
    ],
  },
  '#consent': {
    title: 'الموافقة والإذن',
    points: [
      'وصال مساحة دعم نفسي مجانية وسرية، ولا تقدم تشخيصًا أو وصفًا طبيًا.',
      'القرار النهائي في اختيار الاختصاصي والموعد يعود إليك، ويمكنك تغيير الموعد أو إلغاؤه.',
      'وصال ليست خدمة طوارئ؛ في حالات الخطر المباشر يُرجى الاتصال بخطوط الدعم المختصة فورًا.',
    ],
  },
};

export default function Footer({ onNavigate, onOpenBooking }) {
  const [policyKey, setPolicyKey] = useState(null);
  const activePolicy = policyKey ? POLICY_DIALOGS[policyKey] : null;

  useEffect(() => {
    if (!activePolicy) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setPolicyKey(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activePolicy]);

  const handleFooterLink = (e, href) => {
    if (POLICY_DIALOGS[href]) {
      e.preventDefault();
      setPolicyKey(href);
      return;
    }
    if (href === '#book-modal') {
      e.preventDefault();
      if (onOpenBooking) onOpenBooking();
      return;
    }
    if (href.startsWith('#') && onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <>
      <footer className="border-t border-white/10 bg-[#141414] pb-10 pt-14 transition-colors duration-700 ease-in-out dark:border-[#2E2924] dark:bg-[#141210] sm:pt-16">
        <Container>
          {/* Preserved 4-column dark footer */}
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div>
              <a
                href="#top"
                onClick={(e) => handleFooterLink(e, '#top')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A17]/50"
                aria-label="وصال — الصفحة الرئيسية"
              >
                <span className="font-display text-[26px] font-extrabold leading-none text-[#F5EFEA]">{FOOTER.brand}</span>
                <span aria-hidden="true" className="mt-1 h-[9px] w-[9px] rounded-full bg-brand" />
              </a>
              <p className="mt-3 max-w-[28ch] font-sans text-[15px] leading-[1.75] text-[#B8B0A8]">{FOOTER.tagline}</p>
            </div>

            {FOOTER.columns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h3 className="font-heading text-[18px] font-bold leading-[1.3] text-[#F5EFEA]/80">{column.title}</h3>
                <ul className="mt-2.5">
                  {column.links.map((link) => (
                    <li key={link.href + link.label}>
                      <a
                        href={link.href}
                        dir={link.ltr ? 'ltr' : undefined}
                        onClick={(e) => handleFooterLink(e, link.href)}
                        className="inline-flex min-h-[44px] items-center rounded-lg px-1 font-sans text-[15px] text-[#EAE2DA]/90 transition-colors duration-200 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A17]/50"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 font-sans text-[13.5px] text-[#A39B93] dark:border-[#2E2924] sm:flex-row sm:items-center sm:justify-between">
            <p>{FOOTER.copyright}</p>
            <p className="font-sans font-semibold" dir="ltr">
              {FOOTER.latin}
            </p>
          </div>
        </Container>
      </footer>

      <AnimatePresence>
        {activePolicy && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="policy-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setPolicyKey(null)}
            className="fixed inset-0 z-[75] grid place-items-center bg-[#1E1B18]/50 p-5 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.28, ease: CALM_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[520px] rounded-3xl border border-[#EADFD5] bg-[#FAF6F2] p-6 shadow-2xl transition-colors duration-700 dark:border-[#342E28] dark:bg-[#1E1B18] sm:p-8"
            >
              <div className="flex items-center justify-between gap-4">
                <h3 id="policy-modal-title" className="font-heading text-[26px] font-bold leading-[1.3] text-ink dark:text-[#F5EFEA]">
                  {activePolicy.title}
                </h3>
                <button
                  type="button"
                  onClick={() => setPolicyKey(null)}
                  aria-label="إغلاق"
                  className="grid h-11 w-11 place-items-center rounded-full border border-[#EADFD5] bg-white text-ink-body transition-colors hover:border-brand/40 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A17]/40 dark:border-[#36302A] dark:bg-[#25211D] dark:text-[#EAE2DA]"
                >
                  ✕
                </button>
              </div>
              <ul className="mt-5 space-y-3 font-sans">
                {activePolicy.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-[15.5px] leading-[1.85] text-ink-body dark:text-[#B8B0A8]">
                    <span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-brand" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex justify-end">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setPolicyKey(null)}
                  className="min-h-[44px] rounded-full bg-brand px-7 font-sans text-[14.5px] font-bold text-white shadow-cta transition-colors hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A17]/40"
                >
                  حسناً
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
