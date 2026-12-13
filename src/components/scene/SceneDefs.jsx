import { LEAF_PATH, LEAF_SLITS } from './art/PlantLeavesArt.jsx';

/** Shared SVG filters / patterns / masks used by every illustration layer. */
export default function SceneDefs() {
  return (
    <svg width="0" height="0" className="pointer-events-none absolute" aria-hidden="true" focusable="false">
      <defs>
        {/* Watercolor: wobbly hand-drawn edges + pigment mottling */}
        <filter id="wc" x="-8%" y="-8%" width="116%" height="116%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="4" result="warp" />
          <feDisplacementMap in="SourceGraphic" in2="warp" scale="2.6" xChannelSelector="R" yChannelSelector="G" result="wob" />
          <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="2" seed="11" result="grain" />
          <feColorMatrix
            in="grain"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.85 1.3"
            result="ga"
          />
          <feComposite in="wob" in2="ga" operator="in" />
        </filter>

        {/* Ink brush for the headline underline */}
        <filter id="brush" x="-10%" y="-60%" width="120%" height="220%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9 0.25" numOctaves="2" seed="2" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.4" xChannelSelector="R" yChannelSelector="G" />
        </filter>

        {/* Woven rattan texture */}
        <pattern id="rattan" width="3.6" height="3.6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="3.6" height="3.6" fill="#C9844C" />
          <path d="M0 0 V3.6" stroke="#8E5229" strokeWidth="0.9" opacity="0.7" />
          <path d="M0 1.8 H3.6" stroke="#F1C493" strokeWidth="0.7" opacity="0.65" />
        </pattern>

        <linearGradient id="shadeLight" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5E3216" stopOpacity="0.35" />
          <stop offset="0.45" stopColor="#FFE2B0" stopOpacity="0.22" />
          <stop offset="1" stopColor="#5E3216" stopOpacity="0.45" />
        </linearGradient>

        <linearGradient id="cushion" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F4EBDA" />
          <stop offset="0.7" stopColor="#E9DCC3" />
          <stop offset="1" stopColor="#D6C29F" />
        </linearGradient>

        <linearGradient id="pot" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#B8774A" />
          <stop offset="0.35" stopColor="#E3AF80" />
          <stop offset="1" stopColor="#B06C40" />
        </linearGradient>

        <linearGradient id="shelfBack" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E2BE94" />
          <stop offset="1" stopColor="#C99B6C" />
        </linearGradient>

        {/* Monstera fenestration cut-outs (leaf-local coordinates) */}
        <mask id="leafCut" maskUnits="userSpaceOnUse" x="-40" y="-66" width="80" height="76">
          <path d={LEAF_PATH} fill="#fff" />
          <g stroke="#000" strokeWidth="3.2" strokeLinecap="round" fill="none">
            {LEAF_SLITS.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
        </mask>
      </defs>
    </svg>
  );
}
