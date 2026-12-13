import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SPECIALISTS } from '../content.js';
import { CALM_EASE } from './ui.jsx';

const TOPICS = [
  'قلق أو توتر مستمر',
  'ضغط نفسي وإرهاق',
  'حزن أو تقلب في المزاج',
  'العلاقات والأسرة',
  'تطوير الذات',
  'أحتاج فقط لمن يسمعني',
];

const SESSION_MODES = [
  { id: 'audio', label: 'مكالمة صوتية' },
  { id: 'video', label: 'مكالمة فيديو' },
  { id: 'chat', label: 'محادثة كتابية' },
];

const TIME_SLOTS = [
  'غدًا • 6:00 م',
  'غدًا • 8:30 م',
  'الخميس • 5:00 م',
  'الخميس • 7:30 م',
  'السبت • 5:00 م',
  'السبت • 8:00 م',
];

const STEP_LABELS = ['موضوع الدعم', 'الاختصاصي والموعد', 'تأكيد الحجز'];

export default function BookingModal({ isOpen, initialSpecialist = null, initialTopic = null, onClose }) {
  const [step, setStep] = useState(0);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [mode, setMode] = useState('audio');
  const [specialistId, setSpecialistId] = useState('auto');
  const [slot, setSlot] = useState(TIME_SLOTS[0]);
  const [alias, setAlias] = useState('');
  const [contact, setContact] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setError('');
      if (initialTopic && TOPICS.includes(initialTopic)) {
        setTopic(initialTopic);
      }
      if (initialSpecialist) {
        setSpecialistId(initialSpecialist.id);
        if (initialSpecialist.nextSlot) setSlot(initialSpecialist.nextSlot);
        setStep(1);
      } else {
        setStep(0);
      }
    }
  }, [isOpen, initialSpecialist, initialTopic]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const selectedSpecialist = SPECIALISTS.cards.find((c) => c.id === specialistId) || null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!alias.trim()) {
      setError('يرجى كتابة اسمك الأول أو لقب تفضله لنخاطبك به.');
      return;
    }
    if (!contact.trim()) {
      setError('يرجى إضافة بريد إلكتروني أو رقم واتساب لإرسال رابط الجلسة السري.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] grid place-items-center bg-[#1E1B18]/55 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.3, ease: CALM_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[92svh] w-full max-w-[580px] overflow-y-auto rounded-3xl border border-[#EADFD5] bg-[#FAF6F2] p-6 shadow-2xl transition-colors duration-700 dark:border-[#342E28] dark:bg-[#1E1B18] sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-transparent bg-[#FDF2EA] px-3 py-1 font-sans text-[12px] font-bold text-[#C8560C] dark:border-[#36302A] dark:bg-[#25211D] dark:text-[#EAE2DA]">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand" />
                  <span>جلسة مجانية وسرية</span>
                </span>
                <h2
                  id="booking-modal-title"
                  className="mt-2.5 font-heading text-[28px] font-bold leading-[1.3] text-ink dark:text-[#F5EFEA] sm:text-[32px]"
                >
                  {submitted ? 'تم استلام طلبك بكل ود' : 'احجز جلستك بهدوء'}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="إغلاق نافذة الحجز"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#EADFD5] bg-white text-ink-body transition-colors hover:border-brand/40 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A17]/40 dark:border-[#36302A] dark:bg-[#25211D] dark:text-[#EAE2DA]"
              >
                ✕
              </button>
            </div>

            {/* Subtle Step Progress Indicator */}
            {!submitted && (
              <div className="mt-5">
                <div className="flex items-center justify-between font-sans text-[12.5px] font-medium text-ink-muted dark:text-[#A39B93]">
                  {STEP_LABELS.map((label, idx) => (
                    <span
                      key={label}
                      className={idx <= step ? 'font-bold text-[#C8560C] dark:text-[#E86A17]' : 'text-ink-muted dark:text-[#A39B93]'}
                    >
                      <span dir="ltr">{idx + 1}.</span> {label}
                    </span>
                  ))}
                </div>
                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#EADFD5]/80 dark:bg-[#342E28]">
                  <motion.div
                    className="h-full rounded-full bg-brand"
                    initial={false}
                    animate={{ width: `${((step + 1) / STEP_LABELS.length) * 100}%` }}
                    transition={{ duration: 0.35, ease: CALM_EASE }}
                  />
                </div>
              </div>
            )}

            {/* Step Body with AnimatePresence mode="wait" */}
            <div className="mt-6">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.28, ease: CALM_EASE }}
                    className="rounded-2xl border border-[#EADFD5] bg-white p-6 text-center dark:border-[#342E28] dark:bg-[#25211D]"
                  >
                    <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#FDF2EA] text-[#C8560C] dark:bg-[#1E1B18] dark:text-[#E86A17]">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7" aria-hidden="true">
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                    </div>
                    <h3 className="mt-4 font-heading text-[25px] font-bold leading-[1.3] text-ink dark:text-[#F5EFEA]">
                      أهلاً بك يا {alias}، خطوتك الأولى اكتملت
                    </h3>
                    <p className="mx-auto mt-2 max-w-[46ch] font-sans text-[15px] leading-[1.85] text-ink-body dark:text-[#B8B0A8]">
                      سنرسل رابط الجلسة السري وتأكيد الموعد إلى وسيلة التواصل التي اخترتها خلال وقت قصير.
                    </p>

                    <dl className="mt-5 grid gap-2.5 rounded-2xl border border-[#EADFD5]/80 bg-[#FDF6F0] p-4 text-right font-sans text-[14px] dark:border-[#342E28] dark:bg-[#1E1B18]">
                      <div className="flex items-center justify-between gap-2">
                        <dt className="text-ink-muted dark:text-[#A39B93]">الاختصاصي:</dt>
                        <dd className="font-bold text-ink dark:text-[#F5EFEA]">
                          {selectedSpecialist ? selectedSpecialist.name : 'ترشيح تلقائي لأقرب اختصاصي مناسب'}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <dt className="text-ink-muted dark:text-[#A39B93]">الموعد المبدئي:</dt>
                        <dd className="font-bold text-ink dark:text-[#F5EFEA]">{slot}</dd>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <dt className="text-ink-muted dark:text-[#A39B93]">طريقة الجلسة:</dt>
                        <dd className="font-bold text-ink dark:text-[#F5EFEA]">
                          {SESSION_MODES.find((m) => m.id === mode)?.label}
                        </dd>
                      </div>
                    </dl>

                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={onClose}
                      className="mt-6 inline-flex min-h-[48px] items-center justify-center rounded-full bg-brand px-9 font-sans text-[15px] font-bold text-white shadow-cta transition-colors hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A17]/40"
                    >
                      العودة إلى الصفحة
                    </motion.button>
                  </motion.div>
                ) : step === 0 ? (
                  <motion.div
                    key="step-0"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: CALM_EASE }}
                  >
                    <p className="font-sans text-[15px] font-bold text-ink dark:text-[#F5EFEA]">ما الذي تود التحدث حوله؟</p>
                    <p className="mt-1 font-sans text-[13.5px] text-ink-muted dark:text-[#A39B93]">
                      اختر الأقرب لما تشعر به الآن — يمكنك تغييره لاحقًا بحرية.
                    </p>
                    <div className="mt-3.5 flex flex-wrap gap-2">
                      {TOPICS.map((t) => {
                        const active = topic === t;
                        return (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setTopic(t)}
                            aria-pressed={active}
                            className={`min-h-[44px] rounded-full px-4 py-2 font-sans text-[14px] font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A17]/40 ${
                              active
                                ? 'border border-brand bg-brand font-bold text-white shadow-sm'
                                : 'border border-[#EADFD5] bg-white text-ink-body hover:border-brand/40 hover:text-ink dark:border-[#36302A] dark:bg-[#25211D] dark:text-[#EAE2DA] dark:hover:border-brand/50'
                            }`}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>

                    <p className="mt-6 font-sans text-[15px] font-bold text-ink dark:text-[#F5EFEA]">كيف تفضل إجراء الجلسة؟</p>
                    <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {SESSION_MODES.map((m) => {
                        const active = mode === m.id;
                        return (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => setMode(m.id)}
                            aria-pressed={active}
                            className={`min-h-[48px] rounded-2xl border px-4 py-2.5 font-sans text-[14px] font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A17]/40 ${
                              active
                                ? 'border-brand bg-[#FDF2EA] text-[#C8560C] dark:bg-[#2E231B] dark:text-[#F5EFEA]'
                                : 'border-[#EADFD5] bg-white text-ink-body hover:border-brand/35 dark:border-[#36302A] dark:bg-[#25211D] dark:text-[#EAE2DA]'
                            }`}
                          >
                            {m.label}
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-7 flex justify-end">
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setStep(1)}
                        className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-brand px-8 font-sans text-[15px] font-bold text-white shadow-cta transition-colors hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A17]/40"
                      >
                        <span>المتابعة لاختيار الموعد</span>
                        <span aria-hidden="true">←</span>
                      </motion.button>
                    </div>
                  </motion.div>
                ) : step === 1 ? (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: CALM_EASE }}
                  >
                    <p className="font-sans text-[15px] font-bold text-ink dark:text-[#F5EFEA]">اختر الاختصاصي</p>
                    <div className="mt-3 space-y-2">
                      <button
                        type="button"
                        onClick={() => setSpecialistId('auto')}
                        aria-pressed={specialistId === 'auto'}
                        className={`flex min-h-[52px] w-full items-center justify-between rounded-2xl border px-4 py-3 text-right font-sans transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A17]/40 ${
                          specialistId === 'auto'
                            ? 'border-brand bg-[#FDF2EA] text-ink dark:bg-[#2E231B] dark:text-[#F5EFEA]'
                            : 'border-[#EADFD5] bg-white text-ink-body hover:border-brand/35 dark:border-[#36302A] dark:bg-[#25211D] dark:text-[#EAE2DA]'
                        }`}
                      >
                        <span className="text-[14.5px] font-bold">ترشيح تلقائي لأقرب اختصاصي مناسب</span>
                        <span className="rounded-full bg-white px-2.5 py-0.5 text-[12px] font-bold text-[#C8560C] dark:bg-[#1E1B18] dark:text-[#E86A17]">
                          موصى به
                        </span>
                      </button>
                      {SPECIALISTS.cards.map((sp) => {
                        const active = specialistId === sp.id;
                        return (
                          <button
                            key={sp.id}
                            type="button"
                            onClick={() => setSpecialistId(sp.id)}
                            aria-pressed={active}
                            className={`flex min-h-[52px] w-full items-center justify-between rounded-2xl border px-4 py-3 text-right font-sans transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A17]/40 ${
                              active
                                ? 'border-brand bg-[#FDF2EA] text-ink dark:bg-[#2E231B] dark:text-[#F5EFEA]'
                                : 'border-[#EADFD5] bg-white text-ink-body hover:border-brand/35 dark:border-[#36302A] dark:bg-[#25211D] dark:text-[#EAE2DA]'
                            }`}
                          >
                            <div>
                              <p className="text-[14.5px] font-bold text-ink dark:text-[#F5EFEA]">{sp.name}</p>
                              <p className="text-[12.5px] text-ink-muted dark:text-[#A39B93]">{sp.title}</p>
                            </div>
                            <span className="text-[12.5px] font-medium text-[#C8560C] dark:text-[#E86A17]">{sp.nextSlot}</span>
                          </button>
                        );
                      })}
                    </div>

                    <p className="mt-5 font-sans text-[15px] font-bold text-ink dark:text-[#F5EFEA]">المواعيد المتاحة</p>
                    <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {TIME_SLOTS.map((ts) => {
                        const active = slot === ts;
                        return (
                          <button
                            key={ts}
                            type="button"
                            onClick={() => setSlot(ts)}
                            aria-pressed={active}
                            className={`min-h-[44px] rounded-2xl border px-3 py-2 font-sans text-[13.5px] font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A17]/40 ${
                              active
                                ? 'border-brand bg-brand text-white'
                                : 'border-[#EADFD5] bg-white text-ink-body hover:border-brand/35 dark:border-[#36302A] dark:bg-[#25211D] dark:text-[#EAE2DA]'
                            }`}
                          >
                            {ts}
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-7 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setStep(0)}
                        className="min-h-[46px] rounded-full border border-[#EADFD5] bg-white px-6 font-sans text-[14px] font-bold text-ink-body transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A17]/40 dark:border-[#36302A] dark:bg-[#25211D] dark:text-[#EAE2DA]"
                      >
                        السابق
                      </button>
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setStep(2)}
                        className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-brand px-8 font-sans text-[15px] font-bold text-white shadow-cta transition-colors hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A17]/40"
                      >
                        <span>المتابعة للتأكيد</span>
                        <span aria-hidden="true">←</span>
                      </motion.button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="step-2"
                    onSubmit={handleSubmit}
                    noValidate
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: CALM_EASE }}
                    className="space-y-4 font-sans"
                  >
                    <div>
                      <label htmlFor="booking-alias" className="block text-[14px] font-bold text-ink dark:text-[#F5EFEA]">
                        الاسم الأول أو لقب تفضله
                      </label>
                      <input
                        id="booking-alias"
                        type="text"
                        value={alias}
                        onChange={(e) => {
                          setAlias(e.target.value);
                          if (error) setError('');
                        }}
                        placeholder="مثال: نور (لا يشترط الاسم الكامل)"
                        className="mt-1.5 min-h-[48px] w-full rounded-2xl border border-[#EADFD5] bg-white px-4 text-[15px] text-ink placeholder:text-ink-muted/70 focus:border-brand focus:outline-none focus:ring-2 focus:ring-[#E86A17]/30 dark:border-[#36302A] dark:bg-[#25211D] dark:text-[#F5EFEA] dark:placeholder:text-[#8E857C]"
                      />
                    </div>

                    <div>
                      <label htmlFor="booking-contact" className="block text-[14px] font-bold text-ink dark:text-[#F5EFEA]">
                        البريد الإلكتروني أو رقم واتساب (لإرسال رابط الجلسة)
                      </label>
                      <input
                        id="booking-contact"
                        type="text"
                        dir="ltr"
                        value={contact}
                        onChange={(e) => {
                          setContact(e.target.value);
                          if (error) setError('');
                        }}
                        placeholder="name@example.com / +20 10..."
                        className="mt-1.5 min-h-[48px] w-full rounded-2xl border border-[#EADFD5] bg-white px-4 text-left text-[15px] text-ink placeholder:text-ink-muted/70 focus:border-brand focus:outline-none focus:ring-2 focus:ring-[#E86A17]/30 dark:border-[#36302A] dark:bg-[#25211D] dark:text-[#F5EFEA] dark:placeholder:text-[#8E857C]"
                      />
                    </div>

                    <div>
                      <label htmlFor="booking-note" className="block text-[14px] font-medium text-ink-body dark:text-[#B8B0A8]">
                        ملاحظة مختصرة للاختصاصي <span className="text-ink-muted dark:text-[#A39B93]">(اختياري تماماً)</span>
                      </label>
                      <textarea
                        id="booking-note"
                        rows={2}
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="إن أردت مشاركة سطر واحد عما تمر به..."
                        className="mt-1.5 w-full rounded-2xl border border-[#EADFD5] bg-white p-3.5 text-[14.5px] text-ink placeholder:text-ink-muted/70 focus:border-brand focus:outline-none focus:ring-2 focus:ring-[#E86A17]/30 dark:border-[#36302A] dark:bg-[#25211D] dark:text-[#F5EFEA] dark:placeholder:text-[#8E857C]"
                      />
                    </div>

                    {error && (
                      <p
                        role="alert"
                        className="rounded-2xl border border-[#E86A17]/30 bg-[#FDF2EA] px-4 py-2.5 text-[13.5px] font-medium text-[#C8560C] dark:border-[#E86A17]/45 dark:bg-[#2E231B] dark:text-[#F5EFEA]"
                      >
                        {error}
                      </p>
                    )}

                    <div className="flex items-center justify-between gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="min-h-[46px] rounded-full border border-[#EADFD5] bg-white px-6 text-[14px] font-bold text-ink-body transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A17]/40 dark:border-[#36302A] dark:bg-[#25211D] dark:text-[#EAE2DA]"
                      >
                        السابق
                      </button>
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="min-h-[48px] rounded-full bg-brand px-9 text-[15.5px] font-bold text-white shadow-cta transition-colors hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A17]/40"
                      >
                        تأكيد حجز الجلسة
                      </motion.button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            {/* Mandatory reassuring privacy note */}
            <div className="mt-6 flex items-center justify-center gap-2 border-t border-[#EADFD5]/80 pt-4 text-center font-sans text-[12.5px] text-ink-muted dark:border-[#342E28] dark:text-[#A39B93] sm:text-[13px]">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 shrink-0 text-[#C8560C] dark:text-[#E86A17]" aria-hidden="true">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              <span>بياناتك مشفرة وسرية تماماً — لا نشارك أي معلومات مع أي طرف</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
