---
name: web-design-guidelines
description: >-
  Enforces RTL Arabic layout correctness, mobile-first responsiveness, touch-target sizing,
  keyboard navigation, and WCAG accessibility for Wesal (وصال). Activate this skill when writing
  or auditing HTML/JSX markup, Tailwind CSS classes, responsive grids, navigation, forms, SVGs,
  or interactive UI controls.
---

# Web Design Guidelines — RTL Arabic, Responsiveness & Accessibility

Use this skill when authoring, refactoring, or auditing components in **وصال (Wesal)** to guarantee flawless Right-to-Left (`dir="rtl"`, `lang="ar"`) behavior, mobile ergonomics, and WCAG AA accessibility.

## 1. RTL (`dir="rtl"`) Layout & Bidirectional Text Rules

The root `<html>` element is `<html lang="ar" dir="rtl">`. Every layout and directional flourish must respect RTL reading order:

1. **Logical Properties Over Physical Sides**:
   - Prefer logical Tailwind utilities (`ps-*`, `pe-*`, `ms-*`, `me-*`, `start-*`, `end-*`, `text-start`) over physical `pl-*`/`pr-*`/`left-*`/`right-*` whenever positioning UI relative to reading flow (for example, `AccentCard`'s vertical bar sits on `start-3.5`—the right edge in RTL).
   - Use physical `left`/`right` **only** inside explicitly `dir="ltr"` art canvases (such as the illustrated room scene) where coordinates map to an illustration asset.
2. **Bidirectional (`bidi`) Isolation for Numbers, Emails & Latin Text**:
   - Always wrap phone numbers (`08008880700`, `16328`), statistics (`800+`, `5,000+`), step counters (`01`–`04`), email addresses (`hello@wissal.org`), and language toggles (`AR / EN`) in `<span dir="ltr">` (or `dir="ltr"` on the link) so `+` signs, punctuation, and digits never flip order in RTL context.
3. **Directional Icons & Motion**:
   - Chevrons, arrows, progress bars, and brush underlines must flow **right-to-left** for forward progression in Arabic.
   - Never apply CSS `letter-spacing` to Arabic text.

## 2. Mobile Responsiveness & Viewport Discipline

Test and design across `390×844` (mobile), `768×1024` (tablet), `1280×800` (laptop), and `1440×900` (desktop):

- **Zero Horizontal Overflow**:
  - Bleed decorations, radial glows, and off-canvas art layers must be contained within an `overflow-hidden` wrapper so `document.documentElement.scrollWidth <= window.innerWidth` at every breakpoint.
- **Fluid Stacking**:
  - Stack multi-column grids to `grid-cols-1` on `< 640px`, expanding to `sm:grid-cols-2` and `lg:grid-cols-3` / `lg:grid-cols-4`.
  - Full-width primary/secondary CTA buttons on mobile (`flex-col items-stretch sm:flex-row sm:items-center`) so thumb reach is effortless on narrow screens.
  - Add `scroll-mt-8` (or `scroll-mt-24` for nested cards) to every anchor target (`#how`, `#about`, `#articles`, `#specialists`, `#faq`, `#start`) so smooth-scrolled headings never sit jammed against the top viewport edge.

## 3. Touch Targets & Pointer Ergonomics

- **Minimum `44×44px` Hit Area**:
  - Every interactive button, navbar hamburger, accordion header, language switch, and footer link must provide at least `44px` of tap height (`min-h-[44px]` or generous padding), with `>= 8px` spacing between adjacent targets.
  - Hotline call cards (`Crisis`) should use tall `min-h-[72px]` full-width tap rows on mobile for unmistakable one-thumb dialing.

## 4. Accessibility (WCAG 2.1 AA) & Reduced Motion

- **Color Contrast**:
  - Primary body text `#5A534D` and headings `#1E1B18` on `#FAF6F2` / `#FDF8F4` / `#FFFFFF` exceed 7:1 contrast.
  - Small warm accent text on light backgrounds must use `#D15A0E` (`text-brand-hover`) rather than lighter oranges to preserve crisp readability.
- **Semantic Landmarks & ARIA**:
  - Maintain one clear heading hierarchy (`h1` in Hero → `h2` per section → `h3` per card/FAQ item).
  - Accordions must wire `aria-expanded`, `aria-controls`, and `role="region"` + `aria-labelledby`.
  - Modals/dialogs must include `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, `Escape` key dismissal, and an accessible close button (`aria-label="إغلاق"`).
  - Decorative SVGs, background glows, and paper grain overlays must carry `aria-hidden="true"` and `pointer-events-none`.
  - Unique SVG `<defs>` IDs (`clipPath`, `linearGradient`, `radialGradient`, `filter`) across all inline SVGs on the page so browser ID references never collide.
- **Keyboard & Focus Visibility**:
  - Never remove focus outlines without a clear `:focus-visible` replacement (`focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand` or `focus-visible:ring-2`).
- **Reduced Motion (`prefers-reduced-motion`)**:
  - Check `useReducedMotion()` (Framer Motion) or `@media (prefers-reduced-motion: reduce)` so continuous loops and scroll-reveal translations gracefully settle for motion-sensitive users.

## 5. Audit Procedure

1. Verify `npm run build` succeeds with zero warnings.
2. Check mobile (`390×844`) and desktop (`1440×900`) viewports for horizontal scrollbar, clipped Arabic descenders, or overlapping layers.
3. Verify keyboard `Tab` order, `:focus-visible` rings, `Escape` dismissal on open menus/modals, and `dir="ltr"` rendering on all numbers and phone links.
