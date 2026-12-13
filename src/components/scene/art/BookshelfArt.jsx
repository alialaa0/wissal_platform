const INK = '#3B2216';
const PAL = ['#9C4A3A', '#6E7F68', '#C9A15B', '#5B6B7C', '#B5775A', '#7F5641', '#4E6A63', '#D9BE92', '#8E3F3A', '#77708C'];

function Book({ x, base, w, h, c, lean = 0 }) {
  const y = base - h;
  return (
    <g transform={lean ? `rotate(${lean} ${lean > 0 ? x : x + w} ${base})` : undefined}>
      <rect x={x} y={y} width={w} height={h} rx="0.8" fill={c} stroke={INK} strokeWidth="0.7" />
      <path d={`M${x + 0.8} ${y + 4} H${x + w - 0.8} M${x + 0.8} ${base - 5} H${x + w - 0.8}`} stroke="#F3E4C8" strokeWidth="0.7" opacity="0.7" />
      <path d={`M${x + 1.2} ${y + 1.5} V${base - 1.5}`} stroke="#fff" strokeWidth="0.8" opacity="0.25" />
    </g>
  );
}

function Row({ x0, base, specs }) {
  let x = x0;
  return specs.map(([w, h, c, lean], i) => {
    const el = <Book key={i} x={x} base={base} w={w} h={h} c={PAL[c]} lean={lean} />;
    x += w + 0.5;
    return el;
  });
}

function Stack({ x, base, books }) {
  let y = base;
  return books.map(([w, h, c, dx = 0], i) => {
    y -= h;
    return (
      <rect key={i} x={x + dx} y={y} width={w} height={h - 0.4} rx="0.8" fill={PAL[c]} stroke={INK} strokeWidth="0.7" />
    );
  });
}

/** Bookshelf, books, tray & teacup — viewBox matches LAYERS.bookshelf (176 × 182). */
export default function BookshelfArt() {
  return (
    <svg viewBox="0 0 176 182" className="block h-full w-full overflow-visible" aria-hidden="true">
      <g filter="url(#wc)">
        {/* Carcass */}
        <rect x="10" y="33" width="156" height="137" fill="url(#shelfBack)" stroke={INK} strokeWidth="0.8" />
        <path d="M12 40 H164 M12 104 H164" stroke="#B0825A" strokeWidth="0.6" opacity="0.6" />

        {/* Upper row */}
        <Row x0={15} base={96} specs={[[7, 52, 0], [6, 47, 1], [8, 55, 2], [5, 44, 3], [7, 50, 4]]} />
        <Stack x={70} base={96} books={[[32, 5, 7], [29, 5, 3, 1.5], [30, 5, 0, 0.5]]} />
        {/* tiny potted succulent */}
        <path d="M80 81 L92 81 L90.5 71 L81.5 71 Z" fill="#C98A5C" stroke={INK} strokeWidth="0.7" transform="translate(0 0)" />
        <g fill="#6E8F5E" stroke="#2F4A2E" strokeWidth="0.5">
          <path d="M86 71 C 82 66, 82 62, 84 60 C 86 63, 87 67, 86 71 Z" />
          <path d="M86 71 C 89 65, 92 63, 94 63 C 93 66, 90 69, 86 71 Z" />
          <path d="M86 71 C 82 69, 79 67, 78 64 C 81 64, 84 67, 86 71 Z" />
        </g>
        <Row x0={108} base={96} specs={[[6, 50, 5], [8, 54, 6], [7, 46, 8], [6, 52, 2], [9, 48, 9], [7, 53, 1, -9]]} />

        {/* Lower row */}
        <Row x0={15} base={160} specs={[[8, 48, 3], [6, 52, 8], [7, 45, 7], [7, 50, 1], [6, 47, 4]]} />
        <Stack x={60} base={160} books={[[40, 6, 4], [36, 5, 6, 2], [38, 6, 7, 1], [33, 5, 0, 3]]} />
        <Row x0={108} base={160} specs={[[7, 50, 9], [6, 46, 2], [8, 53, 0], [6, 49, 5], [7, 52, 3], [8, 47, 6]]} />

        {/* Shelves */}
        <rect x="10" y="96" width="156" height="7" fill="#9A5B36" stroke={INK} strokeWidth="0.8" />
        <rect x="10" y="160" width="156" height="8" fill="#9A5B36" stroke={INK} strokeWidth="0.8" />
        {/* Sides */}
        <rect x="4" y="33" width="9" height="143" fill="#8A4F2E" stroke={INK} strokeWidth="0.9" />
        <rect x="163" y="33" width="9" height="143" fill="#8A4F2E" stroke={INK} strokeWidth="0.9" />
        <path d="M6.5 36 V172 M165.5 36 V172" stroke="#C98A5C" strokeWidth="1" opacity="0.6" />
        {/* Base + feet */}
        <rect x="2" y="168" width="172" height="8" rx="1" fill="#8A4F2E" stroke={INK} strokeWidth="0.9" />
        <rect x="8" y="176" width="10" height="6" fill="#6E3B21" stroke={INK} strokeWidth="0.8" />
        <rect x="158" y="176" width="10" height="6" fill="#6E3B21" stroke={INK} strokeWidth="0.8" />
        {/* Top board */}
        <rect x="0" y="25" width="176" height="9" rx="1.5" fill="#A0603A" stroke={INK} strokeWidth="1" />
        <path d="M3 27.5 H172" stroke="#D9A06E" strokeWidth="1.2" opacity="0.6" />

        {/* Tray */}
        <rect x="32" y="18.5" width="100" height="7" rx="2" fill="#B07444" stroke={INK} strokeWidth="0.9" />
        <path d="M34 20.5 H130" stroke="#E2B07E" strokeWidth="1" opacity="0.6" />
        {/* Book on tray */}
        <rect x="82" y="12" width="40" height="6.5" rx="1" fill="#EADBBF" stroke={INK} strokeWidth="0.8" />
        <path d="M84 15.2 H120" stroke="#B9A27C" strokeWidth="0.6" />
        {/* Saucer + teacup */}
        <ellipse cx="56" cy="18.2" rx="13" ry="2.4" fill="#F1E6D4" stroke={INK} strokeWidth="0.8" />
        <path d="M64 9 C 70 9, 70.5 15.5, 63 15.5" stroke={INK} strokeWidth="1.6" fill="none" />
        <path d="M64 9 C 70 9, 70.5 15.5, 63 15.5" stroke="#F1E6D4" strokeWidth="0.7" fill="none" />
        <path d="M47.5 7 L64.5 7 C 64.5 14, 61.5 18, 56 18 C 50.5 18, 47.5 14, 47.5 7 Z" fill="#F5ECDD" stroke={INK} strokeWidth="0.9" />
        <ellipse cx="56" cy="7" rx="8.5" ry="1.6" fill="#9A6A3E" stroke={INK} strokeWidth="0.6" />
        <path d="M49.5 11 C 50 14, 52 16, 55 16.6" stroke="#C78F6A" strokeWidth="0.9" fill="none" opacity="0.7" />
      </g>
    </svg>
  );
}
