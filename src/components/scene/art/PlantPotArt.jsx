const INK = '#3B2216';

/** Terracotta pot (static base) — viewBox matches LAYERS.plantPot (67 × 65). */
export default function PlantPotArt() {
  const zig = Array.from({ length: 11 }, (_, i) => `${9 + i * 4.9},${i % 2 ? 36 : 30}`).join(' ');
  return (
    <svg viewBox="0 0 67 65" className="block h-full w-full overflow-visible" aria-hidden="true">
      <g filter="url(#wc)">
        <path d="M6 10 L61 10 C 60 35, 56 55, 50 63 L17 63 C 11 55, 7 35, 6 10 Z" fill="url(#pot)" stroke={INK} strokeWidth="1.1" strokeLinejoin="round" />
        <path d="M14 14 C 14 32, 16 48, 20 58" stroke="#F6D2AC" strokeWidth="2.4" opacity="0.55" fill="none" strokeLinecap="round" />
        {/* Tribal band */}
        <path d="M8.5 25 H58.5 M9.5 41 H57.5" stroke="#8A4F2E" strokeWidth="0.9" opacity="0.85" />
        <polyline points={zig} fill="none" stroke="#8A4F2E" strokeWidth="1" strokeLinejoin="round" />
        <g fill="#8A4F2E" opacity="0.8">
          {[16, 26, 36, 46].map((x) => (
            <circle key={x} cx={x + 2} cy="48" r="1" />
          ))}
        </g>
        {/* Rim + soil */}
        <rect x="2" y="1" width="63" height="10" rx="3" fill="#D99D6B" stroke={INK} strokeWidth="1.1" />
        <ellipse cx="33.5" cy="3.4" rx="28.5" ry="2.2" fill="#5A3B28" />
        <path d="M6 6.5 H61" stroke="#F3C79C" strokeWidth="1.2" opacity="0.6" />
      </g>
    </svg>
  );
}
