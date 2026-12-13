---
name: ui-ux-pro-max
description: >-
  Shapes calm, trauma-informed mental-health UX, low-friction session booking flows, reassuring
  microcopy, and generous visual breathing room for Wesal (وصال). Activate this skill when
  designing user journeys, booking modals or forms, specialist selection, crisis safety callouts,
  onboarding steps, or interactive states.
---

# UI/UX Pro Max — Calm Mental-Health Experience & Low-Friction Flows

Use this skill whenever designing or refining user flows, interactive components, forms, modals, or information architecture for **وصال (Wesal)**. Visitors seeking psychological support may arrive feeling overwhelmed, anxious, or hesitant—the interface must lower cognitive load at every step.

## 1. Core Mental-Health UX Principles

1. **Psychological Safety First**:
   - Reinforce Wesal's three core promises—**مجاني** (Free), **سري** (Confidential), **بدون حكم** (Judgment-free)—near primary decision points without sounding defensive or legalistic.
   - Use warm, direct, conversational Arabic (`يسمعك بدون حكم`, `متى كنت مستعدًا، نحن هنا`) rather than clinical jargon or bureaucratic phrasing.
2. **Zero Pressure, Zero Guilt**:
   - Never use countdown timers, scarcity badges, aggressive popups, auto-playing audio/video, or pushy dark patterns.
   - Ambient animations (like the pendant lamp or rocking chair) must remain user-controllable or gentle, never distracting from reading or booking.
3. **Clear Crisis Boundary**:
   - Always keep emergency support (`إن كنت في خطر الآن`) unmistakably distinct from regular booking: display direct tap-to-call hotline cards (`tel:08008880700`, `tel:16328`) with one-tap phone links and zero intermediate modals.

## 2. Low-Friction Booking & Form Architecture

Honor the platform promise **"لا نماذج طويلة، ولا حكم" (No long forms, no judgment)**:

- **Progressive Disclosure**:
  - Ask only for essential details needed for the current step (maximum 3–4 inputs visible at once).
  - Group multi-step booking into clear, calm stages matching `كيف نعمل`: (1) Basic details → (2) Specialist match → (3) Time slot → (4) Confirmation.
- **Supportive Controls**:
  - Prefer large, tap-friendly selection pills/cards over tiny native dropdowns when choosing topics, languages, or time slots.
  - Allow users to skip optional context fields; never force someone in distress to write a lengthy essay before seeing available times.
  - Validate inline gently on blur or submit with warm, helpful Arabic guidance—never flash harsh `#FF0000` error banners while the user is still typing.
- **Clear Exit & Control**:
  - Every modal or drawer must close cleanly via `Escape`, backdrop click, and an explicit close button (`aria-label="إغلاق"`), preserving entered state if accidentally dismissed when appropriate.

## 3. Visual Breathing Room & Pacing

Crowded interfaces induce stress. Maintain generous spatial rhythm:
- **Section Rhythm**: `py-16` (`64px`) on mobile, `sm:py-20` (`80px`) on tablet, `lg:py-24` (`96px`) on desktop.
- **Card Padding**: Minimum `p-6` (`24px`) on mobile and `sm:p-8` (`32px`) on desktop, with `gap-5`–`gap-6` between cards.
- **Single Primary Action per Viewport**:
  - Pair at most one solid terracotta CTA (`bg-brand text-white`) with one quiet outlined secondary action (`تعرف على وصال`).
  - Place a calm reassurance note (`13.5px`–`14px`, `text-ink-muted`) beneath primary CTAs to dissolve last-moment hesitation.
- **Scannable Chunks**:
  - Limit paragraph measure to `56ch`–`62ch`.
  - Use interactive accordions (with one helpful item pre-opened) for FAQs so answers are one tap away without creating a wall of text.

## 4. UX Review Checklist

Before shipping any flow or interactive feature:
- [ ] Can a first-time visitor understand what Wesal offers and how to start within 5 seconds?
- [ ] Are primary booking CTAs reachable in one click/tap from both the top navigation and the end of the page?
- [ ] Does every form or modal keep visible fields minimal (`<= 4` at once) with reassuring privacy microcopy?
- [ ] Are crisis hotline numbers one-tap `tel:` links without modal gates?
