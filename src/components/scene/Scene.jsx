import { useRef, useState } from 'react';
import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from 'framer-motion';
import SwappableLayer from './SwappableLayer.jsx';
import { HORIZON_Y, LAYERS, SHADOWS, box } from './layout.js';
import RockingChairSVG, { ChairFloorHatch } from '../RockingChairSVG.jsx';
import LampArt from './art/LampArt.jsx';
import BookshelfArt from './art/BookshelfArt.jsx';
import PlantPotArt from './art/PlantPotArt.jsx';
import PlantLeavesArt from './art/PlantLeavesArt.jsx';

const loop = (duration, extra = {}) => ({ duration, ease: 'easeInOut', repeat: Infinity, ...extra });

const COMFORT_NOTES = [
  'مش لازم تملك كل الإجابات النهاردة، مجرد إنك هنا دي خطوة شجاعة.',
  'خد نفس عميق.. إحنا هنا عشان نسمعك من غير أي حكم.',
  'خطوة صغيرة النهاردة ممكن تفرق في راحتك بكرة.',
];

/**
 * Depth-matched watercolor contact shadow positioned at each element's Y-plane.
 */
function ContactShadow({ b, isOn = true, zClass = 'z-[6]', intensity = 1, children, ...rest }) {
  const lightAlpha = (0.3 * intensity).toFixed(2);
  const lightMid = (0.13 * intensity).toFixed(2);
  const darkAlpha = (0.62 * intensity).toFixed(2);
  const darkMid = (0.28 * intensity).toFixed(2);

  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none ${zClass} transition-[background] duration-700 ease-in-out`}
      style={{
        ...box(b),
        borderRadius: '50%',
        background: isOn
          ? `radial-gradient(closest-side, rgba(88, 58, 36, ${lightAlpha}) 0%, rgba(116, 80, 52, ${lightMid}) 60%, rgba(116, 80, 52, 0) 100%)`
          : `radial-gradient(closest-side, rgba(4, 3, 2, ${darkAlpha}) 0%, rgba(10, 8, 6, ${darkMid}) 62%, rgba(10, 8, 6, 0) 100%)`,
        filter: 'blur(2.2px)',
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/**
 * Hand-drawn 3D-perspective room corner & watercolor floor plane:
 * - Subtle wall-to-floor baseboard horizon line higher up behind the furniture
 * - Wide warm-parchment watercolor floor wash below the horizon (#211D19 warm-umber in dark mode)
 * - 3 delicate perspective floorboard sketch lines angling gently toward the foreground
 */
function PerspectiveRoomFloor({ isOn }) {
  const baseboardStroke = isOn ? '#B8AA9C' : '#3D3630';
  const plankStroke = isOn ? '#A89888' : '#38312B';

  return (
    <svg
      viewBox="0 0 600 540"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[2] h-full w-full overflow-visible"
    >
      <defs>
        <linearGradient id="perspectiveFloorLight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgb(224, 208, 190)" stopOpacity="0.42" />
          <stop offset="70%" stopColor="rgb(224, 208, 190)" stopOpacity="0.12" />
          <stop offset="100%" stopColor="rgb(224, 208, 190)" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="perspectiveFloorDark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#211D19" stopOpacity="0.78" />
          <stop offset="70%" stopColor="#211D19" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#211D19" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Wide perspective floor wash below the corner baseboard */}
      <path
        d={`M -20 ${HORIZON_Y + 30} L 46 ${HORIZON_Y} L 614 ${HORIZON_Y} L 614 540 L -20 540 Z`}
        fill="url(#perspectiveFloorLight)"
        style={{
          opacity: isOn ? 1 : 0,
          transition: 'opacity 700ms ease-in-out',
        }}
      />
      <path
        d={`M -20 ${HORIZON_Y + 30} L 46 ${HORIZON_Y} L 614 ${HORIZON_Y} L 614 540 L -20 540 Z`}
        fill="url(#perspectiveFloorDark)"
        style={{
          opacity: isOn ? 0 : 1,
          transition: 'opacity 700ms ease-in-out',
        }}
      />

      {/* Very faint vertical back-corner wall crease */}
      <path
        d={`M 46 ${HORIZON_Y} C 46.2 355, 45.8 292, 46 232`}
        stroke={baseboardStroke}
        strokeWidth="0.85"
        strokeLinecap="round"
        opacity="0.32"
        fill="none"
        style={{ transition: 'stroke 700ms ease-in-out' }}
      />

      {/* Wall-to-floor baseboard horizon line (angled left return + long back wall) */}
      <g
        stroke={baseboardStroke}
        fill="none"
        strokeLinecap="round"
        style={{ transition: 'stroke 700ms ease-in-out' }}
      >
        {/* Upper baseboard trim whisper */}
        <path
          d={`M -18 ${HORIZON_Y + 24.5} L 46 ${HORIZON_Y - 4.5} C 210 ${HORIZON_Y - 5.2}, 420 ${HORIZON_Y - 4.2}, 606 ${HORIZON_Y - 4.6}`}
          strokeWidth="0.7"
          opacity="0.42"
        />
        {/* Primary hand-drawn baseboard horizon line */}
        <path
          d={`M -18 ${HORIZON_Y + 29} C 6 ${HORIZON_Y + 18}, 27 ${HORIZON_Y + 8.5}, 46 ${HORIZON_Y} C 195 ${HORIZON_Y - 0.8}, 395 ${HORIZON_Y + 0.6}, 608 ${HORIZON_Y + 0.2}`}
          strokeWidth="1.3"
          opacity="0.88"
        />
      </g>

      {/* 3 faint perspective floorboard sketch lines angling gently toward the foreground */}
      <g
        stroke={plankStroke}
        strokeWidth="0.9"
        strokeLinecap="round"
        fill="none"
        opacity={isOn ? 0.28 : 0.34}
        style={{ transition: 'stroke 700ms ease-in-out, opacity 700ms ease-in-out' }}
      >
        <path d={`M 134 ${HORIZON_Y + 1} C 108 452, 80 488, 50 526`} />
        <path d={`M 288 ${HORIZON_Y + 1} C 276 454, 263 492, 250 530`} />
        <path d={`M 442 ${HORIZON_Y + 1} C 454 454, 467 491, 480 528`} />
      </g>
    </svg>
  );
}

/* -------- Plane 1 (Background, z-10): Bookshelf (~0.88 scale) + Teacup -------- */
function BookshelfLayer({ reduce, isOn }) {
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteIdx, setNoteIdx] = useState(0);

  const handleTeacupClick = () => {
    if (!noteOpen) {
      setNoteOpen(true);
    } else {
      setNoteIdx((i) => (i + 1) % COMFORT_NOTES.length);
    }
  };

  return (
    <>
      <ContactShadow b={SHADOWS.bookshelf} isOn={isOn} zClass="z-[8]" intensity={0.85} />
      <div style={box(LAYERS.bookshelf)} className="z-10">
        <SwappableLayer src="/images/bookshelf.png" alt="">
          <BookshelfArt />
        </SwappableLayer>
      </div>

      {/* Wavy steam rising from teacup */}
      <div style={box(LAYERS.steam)} className="pointer-events-none z-10" aria-hidden="true">
        <svg viewBox="0 0 26 44" className="block h-full w-full overflow-visible">
          {[
            { d: 'M9 42 C 4 35, 13 30, 8 22 C 4 15, 12 10, 9 3', delay: 0 },
            { d: 'M17 42 C 13 36, 21 31, 17 24 C 13 17, 20 13, 17 7', delay: 1.6 },
          ].map(({ d, delay }) => (
            <motion.path
              key={d}
              d={d}
              stroke={isOn ? '#8F7E70' : '#C8B9AA'}
              strokeWidth="1.3"
              strokeLinecap="round"
              fill="none"
              initial={{ y: 0, opacity: 0 }}
              animate={reduce ? { opacity: 0.45 } : { y: [0, -14], opacity: [0, 0.72, 0] }}
              transition={reduce ? undefined : { duration: 3.2, ease: 'easeInOut', repeat: Infinity, delay, times: [0, 0.45, 1] }}
            />
          ))}
        </svg>
      </div>

      {/* Clickable steaming teacup target with subtle warm hover ring */}
      <button
        type="button"
        onClick={handleTeacupClick}
        aria-expanded={noteOpen}
        aria-label="فنجان الشاي — اضغط لقراءة رسالة طمأنينة"
        style={box(LAYERS.teacupHit)}
        className="group pointer-events-auto z-[35] cursor-pointer rounded-full transition-all duration-300 hover:bg-[#F6DFCE]/30 hover:ring-2 hover:ring-[#E86A17]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A17]/70"
      >
        <span
          aria-hidden="true"
          className="mx-auto block h-2 w-2 rounded-full bg-[#E86A17]/0 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#E86A17]/70"
        />
      </button>

      {/* Hand-drawn-style floating reassurance card above the bookshelf */}
      <AnimatePresence>
        {noteOpen && (
          <motion.div
            key="teacup-comfort-card"
            dir="rtl"
            role="status"
            initial={{ opacity: 0, y: 10, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.94 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            style={{ left: '1.5%', bottom: '52.5%' }}
            className="pointer-events-auto absolute z-50 w-[235px] rounded-2xl border-[1.5px] border-[#DFCBB8] bg-[#FCF8F2]/98 p-3.5 text-right shadow-[0_14px_30px_-10px_rgba(40,26,14,0.28)] transition-colors duration-700 dark:border-[#342E28] dark:bg-[#25211D]/98 dark:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.65)] sm:w-[255px]"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-sans text-[11.5px] font-bold text-[#C8560C] dark:text-[#F28B45]">
                <span aria-hidden="true">☕</span>
                <span>همسة طمأنينة</span>
              </span>
              <button
                type="button"
                onClick={() => setNoteOpen(false)}
                aria-label="إغلاق الرسالة"
                className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-[12px] text-[#7D756E] transition-colors hover:bg-[#EADFD5]/60 hover:text-[#1E1B18] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A17]/40 dark:text-[#A39B93] dark:hover:bg-[#342E28] dark:hover:text-[#F5EFEA]"
              >
                ✕
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.p
                key={noteIdx}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="mt-2 font-sans text-[13px] font-medium leading-[1.75] text-[#2B241F] dark:text-[#F5EFEA]"
              >
                {COMFORT_NOTES[noteIdx]}
              </motion.p>
            </AnimatePresence>

            <div className="mt-2.5 flex items-center justify-between border-t border-[#EADFD5]/80 pt-2 transition-colors duration-700 dark:border-[#342E28]">
              <button
                type="button"
                onClick={() => setNoteIdx((i) => (i + 1) % COMFORT_NOTES.length)}
                className="font-sans text-[11.5px] font-bold text-[#C8560C] transition-colors hover:text-[#D15A0E] focus-visible:outline-none focus-visible:underline dark:text-[#F28B45]"
              >
                رسالة أخرى ↻
              </button>
              <span className="font-sans text-[11px] text-[#7D756E] dark:text-[#A39B93]" dir="ltr">
                {noteIdx + 1} / {COMFORT_NOTES.length}
              </span>
            </div>

            <span
              aria-hidden="true"
              style={{ left: '22%' }}
              className="absolute -bottom-[7px] h-3 w-3 rotate-45 border-b-[1.5px] border-r-[1.5px] border-[#DFCBB8] bg-[#FCF8F2] transition-colors duration-700 dark:border-[#342E28] dark:bg-[#25211D]"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* -------- Plane 2 (Midground, z-20): Potted Monstera (~0.85 scale) -------- */
function PlantLayer({ reduce, isOn }) {
  return (
    <>
      <ContactShadow b={SHADOWS.plantPot} isOn={isOn} zClass="z-[18]" intensity={0.95} />
      <div style={box(LAYERS.plantLeaves)} className="z-20">
        <motion.div
          className="h-full w-full will-change-transform"
          style={{ transformOrigin: '50% 99%' }}
          animate={reduce ? undefined : { rotate: [-2.5, 2, -2.5] }}
          transition={loop(4.4)}
        >
          <SwappableLayer src="/images/plant-leaves.png" alt="">
            <PlantLeavesArt />
          </SwappableLayer>
        </motion.div>
      </div>
      <div style={box(LAYERS.plantPot)} className="z-20">
        <SwappableLayer src="/images/plant-pot.png" alt="">
          <PlantPotArt />
        </SwappableLayer>
      </div>
    </>
  );
}

/* -------- Plane 3 (Foreground, z-30): Rocking Chair (1.0 scale, pivot 50% 88%) -------- */
function ChairLayer({ reduce, isOn }) {
  const impulseControls = useAnimationControls();
  const busyRef = useRef(false);

  const triggerChairImpulse = async () => {
    if (reduce || busyRef.current) return;
    busyRef.current = true;
    await impulseControls.start({
      rotate: [0, 4.6, -3.2, 1.7, -0.7, 0],
      transition: { duration: 2.1, ease: 'easeInOut' },
    });
    busyRef.current = false;
  };

  return (
    <>
      <ContactShadow
        b={SHADOWS.chair}
        isOn={isOn}
        zClass="z-[26]"
        intensity={1.15}
        animate={reduce ? undefined : { x: ['-4%', '4%', '-4%'], scaleX: [0.95, 1.05, 0.95], opacity: [0.86, 1, 0.86] }}
        transition={loop(4.8)}
      />
      <div style={box(LAYERS.chair)} className="pointer-events-none z-[27]">
        <ChairFloorHatch />
      </div>
      <div style={box(LAYERS.chair)} className="z-30">
        <motion.div
          className="h-full w-full will-change-transform"
          style={{ transformOrigin: '50% 88%' }}
          animate={reduce ? undefined : { rotate: [-3.2, 3.2, -3.2] }}
          transition={loop(4.8)}
        >
          <motion.div
            onMouseEnter={triggerChairImpulse}
            onClick={triggerChairImpulse}
            animate={impulseControls}
            style={{ transformOrigin: '50% 88%' }}
            className="h-full w-full cursor-pointer"
            title="كرسي الراحة"
          >
            <SwappableLayer src="/images/chair.png" alt="">
              <RockingChairSVG />
            </SwappableLayer>
          </motion.div>
        </motion.div>
      </div>
    </>
  );
}

/* -------- Overhead Back-Corner Pendant Lamp + Global Dark Mode Toggle -------- */
function LampLayer({ isOn, onToggle, reduce }) {
  const cord = useAnimationControls();
  const [hasInteracted, setHasInteracted] = useState(false);

  const handleClick = async () => {
    setHasInteracted(true);
    onToggle();
    await cord.start({ y: 18, transition: { duration: 0.14, ease: 'easeOut' } });
    cord.start({ y: 0, transition: { type: 'spring', stiffness: 520, damping: 7, mass: 0.6 } });
  };

  return (
    <>
      <motion.div
        className="pointer-events-none z-40 will-change-transform"
        style={{ ...box(LAYERS.lamp), transformOrigin: '50% 0%' }}
        animate={reduce ? undefined : { rotate: [-1.2, 1.2, -1.2] }}
        transition={loop(6.5)}
      >
        {/* Warm light cone falling over the bookshelf & back corner */}
        <motion.div
          aria-hidden="true"
          className="absolute"
          style={{ left: '-62%', width: '224%', top: '80.2%', height: '56%', filter: 'blur(6px)' }}
          animate={isOn ? { opacity: [0, 1, 0.72, 1] } : { opacity: 0 }}
          transition={isOn ? { duration: 1.1, times: [0, 0.22, 0.45, 1], ease: 'easeOut' } : { duration: 1.0, ease: 'easeInOut' }}
        >
          <div
            className="h-full w-full"
            style={{
              clipPath: 'polygon(37% 0, 63% 0, 100% 100%, 0 100%)',
              background: 'linear-gradient(180deg, rgba(255, 223, 148, 0.55) 0%, rgba(255, 223, 148, 0) 100%)',
            }}
          />
        </motion.div>

        <SwappableLayer src="/images/lamp.png" alt="">
          <LampArt isOn={isOn} cordControls={cord} />
        </SwappableLayer>

        {/* Glowing bulb core */}
        <motion.div
          aria-hidden="true"
          className="absolute rounded-full"
          style={{
            left: '50%',
            top: '82.3%',
            width: '82%',
            aspectRatio: '1 / 1',
            x: '-50%',
            y: '-50%',
            background:
              'radial-gradient(circle, rgba(255, 246, 210, 0.95) 0%, rgba(255, 220, 140, 0.55) 22%, rgba(255, 214, 130, 0.18) 48%, rgba(255, 214, 130, 0) 70%)',
          }}
          animate={isOn ? { opacity: [0, 1, 0.75, 1], scale: [0.5, 1.15, 0.95, 1] } : { opacity: 0, scale: 0.55 }}
          transition={isOn ? { duration: 1.1, times: [0, 0.22, 0.45, 1] } : { duration: 1.0, ease: 'easeInOut' }}
        />

        {/* Hit area: shade + pull cord */}
        <button
          type="button"
          onClick={handleClick}
          aria-pressed={isOn}
          aria-label={isOn ? 'إطفاء المصباح وتفعيل الوضع الليلي الهادئ للموقع' : 'تشغيل المصباح والعودة للوضع النهاري'}
          className="pointer-events-auto absolute cursor-pointer rounded-full outline-none focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-offset-4 focus-visible:ring-offset-transparent"
          style={{ left: '2%', top: '69%', width: '90%', height: '30%' }}
        />
      </motion.div>

      {/* Floating interactive tooltip pill to the right of the lamp shade */}
      <AnimatePresence>
        {!hasInteracted && (
          <motion.button
            key="lamp-tooltip"
            type="button"
            dir="rtl"
            onClick={handleClick}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={
              reduce
                ? { opacity: 1, scale: 1 }
                : { opacity: 1, scale: 1, y: [0, -3, 0] }
            }
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.25 } }}
            transition={{
              opacity: { duration: 0.5, delay: 0.8 },
              scale: { duration: 0.5, delay: 0.8 },
              y: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' },
            }}
            style={{ left: '24%', top: '29%' }}
            className="pointer-events-auto absolute z-40 inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-[#E6DCD2] bg-[#FCF8F2]/95 px-3.5 py-1.5 font-sans text-[12px] font-bold text-[#3A322C] shadow-[0_8px_20px_-6px_rgba(60,40,20,0.16)] transition-colors hover:border-[#E86A17]/50 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A17]/40 dark:border-[#342E28] dark:bg-[#25211D]/95 dark:text-[#F5EFEA] sm:text-[12.5px]"
          >
            <span>جرّب إطفاء الإضاءة</span>
            <svg
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
              className="h-3.5 w-3.5 shrink-0 text-[#E88917]"
            >
              <path
                d="M10 2.5a4.8 4.8 0 0 0-3.1 8.46c.55.47.9 1.13.97 1.84h4.26c.07-.71.42-1.37.97-1.84A4.8 4.8 0 0 0 10 2.5Z"
                fill="#FFE4A3"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <path d="M8.3 14.8h3.4M8.9 16.8h2.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

export default function Scene({ isOn, onToggleLamp }) {
  const reduce = useReducedMotion();
  return (
    <div
      dir="ltr"
      role="img"
      aria-label="زاوية غرفة هادئة ثلاثية الأبعاد: رف كتب في الخلفية مع مصباح معلق، نبتة مونستيرا في الوسط، وكرسي هزاز خشبي في المقدمة"
      className={`relative w-full select-none overflow-hidden transition-[filter] duration-700 ease-in-out [mask-image:linear-gradient(to_bottom,transparent,#000_14%)] lg:overflow-visible lg:[mask-image:none] ${
        isOn ? '' : 'brightness-[0.88] contrast-[1.03]'
      }`}
      style={{ aspectRatio: '600 / 540' }}
    >
      {/* Warm back-corner room glow under the lamp */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute z-[1]"
        style={{
          left: '-14%',
          top: '4%',
          width: '60%',
          height: '84%',
          background: 'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(255, 214, 150, 0.34), rgba(255, 214, 150, 0) 70%)',
        }}
        animate={{ opacity: isOn ? 1 : 0 }}
        transition={{ duration: isOn ? 0.9 : 1.0, ease: 'easeInOut' }}
      />

      {/* Perspective corner baseboard + parchment watercolor floor wash + plank lines */}
      <PerspectiveRoomFloor isOn={isOn} />

      {/* Plane 1: Background (z-10) */}
      <BookshelfLayer reduce={reduce} isOn={isOn} />

      {/* Plane 2: Midground (z-20) — outer leaves subtly tuck behind foreground chair */}
      <PlantLayer reduce={reduce} isOn={isOn} />

      {/* Plane 3: Foreground (z-30) — full 1.0 focal scale closest to viewer */}
      <ChairLayer reduce={reduce} isOn={isOn} />

      {/* Overhead corner lamp & pull cord (z-40) */}
      <LampLayer isOn={isOn} onToggle={onToggleLamp} reduce={reduce} />
    </div>
  );
}
