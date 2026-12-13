---
name: frontend-design
description: >-
  Guides bespoke warm UI craft, editorial Arabic typography hierarchy, tactile surface layering,
  and subtle ambient motion for the Wesal (وصال) platform. Activate this skill whenever creating,
  redesigning, or styling UI sections, cards, illustrations, buttons, or visual layouts so they
  stay warm, human, and free of generic SaaS templates.
---

# Frontend Design — Bespoke Warm UI Craft (وصال)

Use this skill when designing or building frontend components and sections for **وصال (Wesal)**. Every visual decision must feel hand-crafted, human, and welcoming—like stepping into a warm, sunlit room rather than a clinical portal or cookie-cutter SaaS template.

## 1. Design Tokens & Warm Surface Rhythm

Never introduce cold Tailwind grays (`slate-*`, `gray-*`, `zinc-*`), icy blues, or pure `#000000` black. Build depth by alternating warm paper and apricot-tinted surfaces:

| Token | Hex | Tailwind Class | Usage |
| :--- | :--- | :--- | :--- |
| **Warm Paper** | `#FAF6F2` | `bg-paper` | Primary page canvas and alternating section backdrop |
| **Soft Cream** | `#FDF8F4` | `bg-cream` | Secondary section backdrop, elevated inner cards, footer |
| **Warm White** | `#FFFFFF` | `bg-white` | Floating cards, navigation pills, clean contrast bands |
| **Apricot Glow** | `#F6DFCE` | `bg-peach` | Radial ambient washes (`radial-gradient`), subtle badges |
| **Warm Hairline** | `#EADFD5` | `border-warm` | Card borders, section dividers, accordion separators |
| **Terracotta** | `#E86A17` | `bg-brand` / `text-brand` | Primary CTAs, active markers, vertical card accent bars |
| **Terracotta Deep** | `#D15A0E` | `bg-brand-hover` | CTA hover states, small-text warm highlights |
| **Deep Charcoal** | `#1E1B18` | `text-ink` | Display headlines (`h1`–`h3`), brand wordmark, primary labels |
| **Warm Slate** | `#5A534D` | `text-ink-body` | Body paragraphs, card descriptions, navigation links |
| **Muted Warm Gray** | `#7D756E` | `text-ink-muted` | Microcopy, reassurance captions, metadata |

### Surface Layering Rules
- **Alternate adjacent sections** (`#FAF6F2` → `#FFFFFF` → `#FDF8F4`) paired with `1px` `#EADFD5` dividers so sections separate softly without harsh high-contrast blocks.
- **Tinted warm shadows only**: Use `shadow-card` (`0 14px 34px -18px rgba(90, 60, 40, 0.16)`) or `shadow-pill`—never neutral black drop shadows (`rgba(0,0,0,0.2)`).
- **Subtle tactile details**: Pair flat surfaces with soft radial apricot glows, paper-grain SVG noise overlays (`mix-blend-multiply`, low opacity), and hand-drawn ink/watercolor SVG accents.

## 2. Arabic Typography Hierarchy

- **Display & Headings (`font-display` — `Cairo`, weights `700`, `800`)**:
  - `h1`: `40px` mobile → `54px` desktop, `leading-[1.25]`.
  - `h2`: `28px` mobile → `42px` desktop, `leading-[1.24]`–`[1.32]`.
  - `h3`: `19px` mobile → `24px` desktop, `leading-[1.4]`.
- **Body & Microcopy (`font-sans` — `IBM Plex Sans Arabic`, weights `400`, `500`, `700`)**:
  - Lead copy: `16px`–`18.5px`, generous line height `leading-[1.85]`–`[1.95]`, constrained to `max-w-[58ch]`–`[62ch]` for effortless reading.
  - Card body: `15.5px`–`16.5px`, `leading-[1.8]`.
  - Microcopy / reassurance notes: `13.5px`–`14px`, `text-ink-muted`.
- **Cursive Script Rule**: **Never apply positive `letter-spacing` (`tracking-wide` / `tracking-widest`) to Arabic text**—letter-spacing breaks Arabic ligatures and disconnects joined glyphs. Use a small rounded terracotta dot (`h-2 w-2 rounded-full bg-brand`) inside a soft pill (`rounded-full border border-warm bg-cream`) for section eyebrows instead of uppercase tracked text.

## 3. Anti-Generic Layout Craft

Avoid predictable "3 identical centered icon-boxes" SaaS clichés:
1. **Asymmetric & Directional Anchors**: Use signature details like the `AccentCard` (`rounded-3xl border border-warm` with a vertical `4px` `#E86A17` bar inset on the RTL `start` right edge) to guide the eye naturally from right to left.
2. **Soft Geometry**: Use `rounded-full` for all action buttons, badges, and floating navbars; use `rounded-2xl` or `rounded-3xl` (`24px`–`32px`) for cards, modals, and callouts. Avoid sharp `4px`/`6px` corners.
3. **Organic Motion (Framer Motion)**:
   - Entrance reveals: Gentle upward fade (`y: 18 → 0`, `duration: 0.65`, `ease: [0.22, 1, 0.36, 1]`, `viewport={{ once: true }}`).
   - Interactive feedback: Tactile spring hover/tap (`whileHover={{ y: -2 }}`, `whileTap={{ scale: 0.97 }}`, `stiffness: 400, damping: 22`).
   - Ambient motion: Slow, calming multi-second sinusoidal periods (`4.4s`–`6.5s`)—never rapid or attention-hijacking loops.

## 4. Verification Checklist

Before finishing any UI task:
- [ ] Confirm zero cold gray/blue utility classes (`gray-*`, `slate-*`, `blue-*`) leaked into the markup.
- [ ] Confirm no Arabic text element uses wide letter-spacing (`tracking-wide` or higher).
- [ ] Verify section backgrounds alternate cleanly without two identical backgrounds merging unintentionally.
- [ ] Run `npm run build` and inspect at desktop (`1440×900`) and mobile (`390×844`) viewports.
