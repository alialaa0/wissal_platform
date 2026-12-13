/** Unit Monstera leaf: base (petiole notch) at 0,0, pointing up (−y). */
export const LEAF_PATH =
  'M0 0 C -10 -2, -26 -10, -28 -28 C -29 -44, -14 -54, 2 -53 C 18 -52, 30 -40, 28 -24 C 26 -8, 10 -2, 0 0 Z';

// Fenestrations: angled cuts from the margin toward the midrib
export const LEAF_SLITS = [
  'M-31 -11 L-11 -17',
  'M-32 -25 L-10 -28',
  'M-28 -41 L-8 -38',
  'M-17 -55 L-4 -45',
  'M30 -9 L10 -16',
  'M32 -23 L10 -27',
  'M30 -38 L9 -37',
  'M20 -53 L6 -45',
];

const ORIGIN = { x: 75, y: 168 };

// [endX, endY, rotation°, scale, tone]
const LEAVES = [
  [28, 110, -68, 0.85, '#4A7444'],
  [34, 72, -45, 1.0, '#557F4B'],
  [62, 48, -12, 1.1, '#4E7A47'],
  [122, 96, 62, 0.92, '#4A7444'],
  [100, 52, 22, 1.05, '#5A8650'],
  [108, 128, 78, 0.66, '#618C55'],
  [84, 92, 6, 0.78, '#5F8A52'],
];

function Leaf({ x, y, rot, s, tone }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <g mask="url(#leafCut)">
        <path d={LEAF_PATH} fill={tone} />
        <ellipse cx="-11" cy="-34" rx="13" ry="11" fill="#A3C486" opacity="0.45" />
        <ellipse cx="12" cy="-14" rx="12" ry="8" fill="#2F5432" opacity="0.28" />
        <path d={LEAF_PATH} fill="none" stroke="#24391F" strokeWidth="1.3" />
      </g>
      <path d="M0 -1 C 0.4 -18, 0.6 -34, 2 -50" stroke="#24391F" strokeWidth="1" fill="none" />
      <path d="M-1.2 -4 C -0.9 -18, -0.6 -32, 0.6 -46" stroke="#B7D39A" strokeWidth="0.6" fill="none" opacity="0.7" />
    </g>
  );
}

/** Monstera leaves & stems anchored at the pot rim — viewBox matches LAYERS.plantLeaves (150 × 170). */
export default function PlantLeavesArt() {
  return (
    <svg viewBox="0 0 150 170" className="block h-full w-full overflow-visible" aria-hidden="true">
      <g filter="url(#wc)">
        {LEAVES.map(([ex, ey, rot]) => {
          const r = (rot * Math.PI) / 180;
          const c1x = ORIGIN.x + (ex - ORIGIN.x) * 0.12;
          const c1y = ey + (ORIGIN.y - ey) * 0.55;
          const c2x = ex - Math.sin(r) * 14;
          const c2y = ey + Math.cos(r) * 14;
          return (
            <path
              key={`s${ex}${ey}`}
              d={`M${ORIGIN.x} ${ORIGIN.y} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${ex} ${ey}`}
              stroke="#5E7E4A"
              strokeWidth="2.2"
              fill="none"
              strokeLinecap="round"
            />
          );
        })}
        {LEAVES.map(([x, y, rot, s, tone]) => (
          <Leaf key={`l${x}${y}`} x={x} y={y} rot={rot} s={s} tone={tone} />
        ))}
      </g>
    </svg>
  );
}
