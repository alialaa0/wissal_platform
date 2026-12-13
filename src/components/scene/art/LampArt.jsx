import { motion } from 'framer-motion';

const INK = '#3B2216';

/**
 * Hanging rattan lamp + pull cord — viewBox matches LAYERS.lamp (100 × 640).
 * The light beam is NOT part of this art; it is rendered in code (Scene.jsx).
 */
export default function LampArt({ isOn, cordControls }) {
  return (
    <svg viewBox="0 0 100 640" className="block h-full w-full overflow-visible" aria-hidden="true">
      {/* Ceiling cord (unfiltered: a zero-width bbox would break filters) */}
      <path d="M50 0 V448" stroke="#3A2A20" strokeWidth="1.3" />

      {/* Pull cord + tassel — springs on click */}
      <motion.g animate={cordControls} initial={{ y: 0 }}>
        <path d="M73 505 C 73.6 540, 72.6 580, 73.2 612" stroke="#4A372B" strokeWidth="0.9" fill="none" />
        <circle cx="73.2" cy="612" r="1.8" fill="#8E5229" stroke={INK} strokeWidth="0.5" />
        <path d="M71 614 L75.4 614 L76.6 630 C 74.5 632, 71.8 632, 69.8 630 Z" fill="#C9844C" stroke={INK} strokeWidth="0.7" />
        <path d="M71.6 618 L71.2 629 M73.2 618 V630 M74.8 618 L75.3 629" stroke="#7A4322" strokeWidth="0.4" />
      </motion.g>

      <g filter="url(#wc)">
        {/* Fitting */}
        <rect x="45.5" y="444" width="9" height="12" rx="1.5" fill="#6B4A33" stroke={INK} strokeWidth="0.9" />
        <rect x="43.5" y="453" width="13" height="4" rx="1" fill="#8E6544" stroke={INK} strokeWidth="0.8" />

        {/* Shade */}
        <path d="M50 456 C 34 456, 20 474, 12 512 L 88 512 C 80 474, 66 456, 50 456 Z" fill="url(#rattan)" />
        <path d="M50 456 C 34 456, 20 474, 12 512 L 88 512 C 80 474, 66 456, 50 456 Z" fill="url(#shadeLight)" />
        {/* Horizontal weave rings */}
        <g stroke="#7B4322" strokeWidth="0.7" fill="none" opacity="0.7">
          <path d="M33 466 C 44 469, 56 469, 67 466" />
          <path d="M24 480 C 41 484, 59 484, 76 480" />
          <path d="M18 495 C 38 500, 62 500, 82 495" />
        </g>
        <path d="M50 456 C 34 456, 20 474, 12 512 L 88 512 C 80 474, 66 456, 50 456 Z" fill="none" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M38 462 C 30 472, 24 488, 21 506" stroke="#FFE0B0" strokeWidth="2" opacity="0.45" fill="none" strokeLinecap="round" />

        {/* Rim + inner opening */}
        <ellipse cx="50" cy="512" rx="38.5" ry="4.6" fill="#9A5A32" stroke={INK} strokeWidth="1.1" />
        <ellipse cx="50" cy="513" rx="33" ry="2.6" fill={isOn ? '#FFD98A' : '#4E2C18'} style={{ transition: 'fill 0.8s ease' }} />

        {/* Bulb */}
        <path
          d="M44.5 514 C 41.5 522, 43.5 533, 50 535 C 56.5 533, 58.5 522, 55.5 514 Z"
          fill={isOn ? '#FFF4CC' : '#EEE7DA'}
          stroke="#8C6A4A"
          strokeWidth="0.8"
          style={{ transition: 'fill 0.8s ease' }}
        />
        <path
          d="M47.5 516 L48.5 526 L50 523 L51.5 526 L52.5 516"
          stroke={isOn ? '#E8892B' : '#A39785'}
          strokeWidth="0.7"
          fill="none"
          style={{ transition: 'stroke 0.8s ease' }}
        />
      </g>
    </svg>
  );
}
