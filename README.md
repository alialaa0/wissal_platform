# وصال — منصة الدعم النفسي | Wissal — Mental Health Support Platform

🌐 **الموقع المباشر | Live Demo:** [https://wissal-platform.vercel.app/](https://wissal-platform.vercel.app/)

## العربية

**وصال** مساحة عربية آمنة للدعم النفسي، مجانية وسرية بالكامل، تربطك باختصاصيي صحة نفسية يسمعونك بدون حكم ولا نماذج معقدة.

- **رابط المعاينة المباشرة (Vercel):** https://wissal-platform.vercel.app/

### أبرز المميزات
- **واجهة عربية أصيلة (RTL):** تصميم دافئ ومريح نفسيًا بخط العناوين المخصص `WissalDisplay` وخط النصوص `IBM Plex Sans Arabic`.
- **مشهد غرفة تفاعلي ثلاثي الأبعاد:** رف كتب وفنجان شاي يعرض رسائل طمأنينة، نبتة مونستيرا، كرسي هزاز خشبي متأرجح، ومصباح معلق يتحكم في **الوضع الليلي الهادئ (Global Evening Calm Dark Mode)** للموقع بالكامل.
- **تجربة حجز منخفضة الاحتكاك:** شريط «كيف تشعر اليوم؟»، تصفية الاختصاصيين، مقال توعوي تفاعلي، ونافذة حجز هادئة من 3 خطوات.

### التشغيل محليًا
```bash
npm install
npm run dev
```

لبناء نسخة الإنتاج:
```bash
npm run build
```

---

## English

**Wissal (وصال)** is a free, confidential, judgment-free Arabic mental health support platform built with React, Tailwind CSS, and Framer Motion.

- **Live Deployment (Vercel):** https://wissal-platform.vercel.app/

### Key Highlights
- **RTL-First Warm Craft:** Custom `'WissalDisplay'` display typography paired with `'IBM Plex Sans Arabic'` body text and tactile warm paper/apricot surfaces.
- **3-Plane Perspective Interactive Room:** Background bookshelf with clickable steaming teacup comfort notes, midground swaying Monstera plant, foreground wooden slatted rocking chair (`RockingChairSVG`), and a clickable pendant lamp that toggles a smooth **Global Evening Calm Dark Mode** (`html.dark`) across the entire site.
- **Calming Low-Friction UX:** Sticky glassmorphic navigation with `layoutId` scroll-spy, `"كيف تشعر اليوم؟"` mood selector, filterable specialist cards, article reader modal, crisis hotline callouts, FAQ accordion, and a 3-step booking flow.

### Local Setup
```bash
npm install
npm run dev
```

Production build:
```bash
npm run build
```

### Project Structure
```text
public/
  fonts/WissalDisplay.ttf     # Custom Arabic display headline font
src/
  assets/                     # Hand-drawn SVG specialist portraits
  components/                 # Navbar, Hero, RockingChairSVG, Specialists, BookingModal, Footer, etc.
    scene/                    # 3-plane perspective room floor & layered artwork
  context/ThemeContext.jsx    # Global pendant-lamp dark mode state synced to <html class="dark">
  content.js                  # Centralized Arabic copy & structured data
  App.jsx                     # Full page composition & scroll-spy orchestration
```
