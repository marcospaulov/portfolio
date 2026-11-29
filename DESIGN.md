# Design System — Obsidian & Copper Studio

This document is the source of truth for the implemented design system of Marcos Paulo Vimieiro's portfolio. Every token, scale, and pattern described below maps directly to `src/app/globals.css` and the components under `src/components/`.

---

## 1. Visual Direction & Brand Identity

- **Aesthetic:** Dark architectural minimalism ("Obsidian & Copper Studio"). Calm, high-contrast neutral surfaces carry the layout while a single restrained warm copper accent signals focus, current state, and quiet interactive cues.
- **Wordmark (No Symbol):** The previous orange geometric symbol (`public/logo.svg`) has been retired. Brand identity is carried by a clean typographic wordmark: **`Marcos Paulo.`** in tight-tracked `Geist` (`1.0625rem`, `font-semibold`, `-0.025em`) with a warm copper period (`.`).
- **Editorial Restraint:** Content hierarchy relies on typography, whitespace, tonal elevation, and `1px` hairlines rather than heavy drop shadows, neon glows, decorative chips, or nested card-in-card boxes.

---

## 2. Color Palette & Semantic Tokens

All color tokens are defined in `:root, .dark` and exposed to Tailwind CSS v4 via `@theme inline` in `src/app/globals.css`. Avoid hardcoded hex values or raw Tailwind hue scales (`orange-*`, `amber-*`, `zinc-*`) in components.

### Base Surfaces & Borders

| Token | CSS Variable | Hex | Role |
| :--- | :--- | :--- | :--- |
| Canvas Background | `--background` | `#0a0a0c` | Page canvas and primary reading ground |
| Studio Hero Backdrop | *(section local)* | `#070709` | Seamless deep obsidian backdrop that dissolves studio portrait edges |
| Card / Surface | `--card`, `--surface` | `#111114` | Primary elevated sections, project cards, stack cells |
| Surface Container | `--surface-container`, `--muted` | `#16161a` | Segmented controls, info rows, icon frames, subtle fills |
| Surface Highlight | `--surface-highlight` | `#171412` | Subtle warm-tinted surface for highlighted timeline/card states |
| Secondary Control | `--secondary`, `--accent` | `#1e1e24` | Active neutral tabs, secondary buttons |
| Hairline Border | `--border`, `--input` | `#23232a` | Default `1px` structural borders and input outlines |
| Subtle Divider | `--border-subtle` | `#1a1a20` | Internal section/card hairlines |
| Strong Border | `--border-strong` | `#363640` | Hover elevation borders on interactive surfaces |

### Foreground & Ink (WCAG AA+ Verified)

| Token | CSS Variable | Hex | Contrast on `#0a0a0c` | Role |
| :--- | :--- | :--- | :--- | :--- |
| Primary Ink | `--foreground` | `#f4f4f6` | ~18.0:1 | Headings, primary copy, active navigation |
| Muted Ink | `--muted-foreground` | `#a1a1ad` | ~7.4:1 | Supporting copy, descriptions, dates, metadata |
| Primary Action Fill | `--primary` | `#f4f4f6` | ~18.0:1 | High-contrast neutral primary CTA buttons & active segmented tab |
| Primary Action Ink | `--primary-foreground` | `#0a0a0c` | ~18.0:1 | Text/icons inside primary ivory buttons |

### Warm Copper Accent & Semantic Feedback

| Token | CSS Variable | Hex | Usage Discipline |
| :--- | :--- | :--- | :--- |
| Burnished Copper | `--accent-warm`, `--ring` | `#d97745` | Focus rings, wordmark period, scroll progress hairline, active nav underline, subtle schematic signal nodes, location dot |
| Copper Ink | `--accent-warm-soft` | `#e6956c` | Accessible copper text (~7.4:1 on `#0a0a0c`) for category labels, link hover states, and active hover icons |
| Success | `--success` | `#34d399` | Contact form confirmation banner, WhatsApp semantic icon |
| Destructive Fill | `--destructive` | `#7f1d1d` | Destructive actions and error input border accents |
| Destructive Ink | `--destructive-foreground` | `#fecaca` | Error labels and destructive button text |

### Color Usage Rules

1. **Primary buttons are high-contrast studio ivory (`bg-primary text-primary-foreground`), not orange.** This keeps call-to-actions unmistakable while eliminating excessive orange across the viewport.
2. **Copper is a precision accent, never a flood color.** Do not apply copper gradients to headlines, large button fills, or heavy background blobs.
3. **Atmospheric washes stay below 15% opacity.** `.studio-aura` (`9%`) and `.portrait-rim` (`14%`) create depth behind the studio portrait without tinting reading surfaces.

---

## 3. Typography & Hierarchy

### Font Families (Maximum 2)

Loaded via `next/font/google` in `src/app/layout.tsx`:

1. **Geist (`--font-geist-sans`, `font-sans` / `font-heading`):** Primary typeface for display headlines, section headings, UI controls, and body prose.
2. **Geist Mono (`--font-geist-mono`, `font-mono`):** Reserved strictly for technical stack lists (`NestJS · Next.js · Supabase`), date ranges (`tabular-nums`), and inline schematic labels.

### Strict 3-Size Body Scale (+ Hero/Brand Exemptions)

Below the hero, the page commits to **exactly 3 font sizes**. Differentiate `<h3>` titles, labels, and links through **font weight, font family, and foreground opacity/color** rather than adding intermediate pixel steps.

| Utility / Token | Size | Line Height | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- |
| `.type-display` (`--text-display`) | `clamp(2.75rem, 6.2vw, 5.25rem)` | `0.96` | `-0.04em` | Hero `<h1>` only (exempt from 3-size body limit) |
| Brand Wordmark | `1.0625rem` (`17px`) | `1.0` | `-0.025em` | Navbar wordmark only (exempt from 3-size body limit) |
| `.type-heading` (`--text-heading`) | `clamp(1.75rem, 2.8vw, 2.125rem)` | `1.15` | `-0.03em` | Section `<h2>` headings |
| `.type-body` (`--text-body`) | `1rem` (`16px`) | `1.65` | `0` | All body paragraphs, bullet lists, `<h3>` titles (`font-semibold`), form inputs |
| `.type-label` / `text-sm` (`--text-sm`) | `0.875rem` (`14px`) | `1.5` | `0` | Navigation links, buttons, dates, stack lists, form labels, footer text |

> **Why `type-*` utilities:** Using `.type-display`, `.type-heading`, and `.type-body` avoids `tailwind-merge` (`cn`) stripping custom `text-*` size utilities when combined with semantic color classes like `text-foreground` or `text-muted-foreground`.

### Typographic Hygiene

- **No `< 13px` text above the fold** (the smallest implemented size across the page is `14px` / `0.875rem`).
- **Uniform prose & list sizing:** Body paragraphs and experience highlight bullets share `type-body` (`1rem`).
- **Readable line measure:** Long-form paragraphs and bullet lists are constrained to `max-w-[65ch]`.
- **Sentence case:** All headings, navigation links, buttons, and labels use sentence case rather than tracked-out uppercase kickers.
- **Tabular numerals:** Date ranges and timelines apply `tabular-nums` for clean vertical alignment.

---

## 4. Spacing, Sizing & Layout Principles

- **Container:** Centered `max-w-6xl` (`72rem` / `1152px`) with `px-5 sm:px-8` horizontal padding.
- **Vertical Rhythm:** Major content sections are separated by `space-y-24 md:space-y-32` (`96px` / `128px`) with `py-20 md:py-28` container vertical padding.
- **Full-Bleed Transitions:**
  - The **Hero (`#inicio`)** pulls up `-mt-16` to bleed seamlessly to `y = 0` behind the borderless sticky header (`h-16`).
  - The **About (`#sobre`)** band spans full viewport width (`border-y border-border/80 bg-surface/60`) to vary page pacing between contained grids.
- **Asymmetric & Hairline Grids:**
  - **Projects (`#projetos`):** 2-column feature cards (`grid-cols-1 lg:grid-cols-2 gap-6`) topped by bespoke vector schematics (`ProjectVisual`).
  - **Experience (`#experiencia`):** 12-column editorial rows (`md:grid-cols-12`, 4 cols metadata / 8 cols role & outcomes) separated by `1px` dividers (`divide-y divide-border`), followed by a 3-column hairline-accented education strip.
  - **Stack (`#stack`):** `1px` architectural grid (`grid-cols-1 md:grid-cols-2 gap-px bg-border border border-border rounded-2xl overflow-hidden`).
  - **Contact (`#contato`):** Single `Section variant="surface"` container split 5/7 columns with an internal `1px` divider (`lg:border-l lg:border-border`) rather than a nested bordered card around the form.

---

## 5. Component Patterns & Visual Discipline

### Core UI Primitives (`src/components/ui/`)

Built on `@base-ui/react` + `class-variance-authority` (`cva`) + `cn`:

- **Button (`button.tsx`):** `default` (studio ivory fill), `outline` (transparent with `border-border`, fills `bg-surface-container` on hover), `secondary`, `ghost`, `destructive`, `link`. One primary CTA per content section.
- **Tabs (`tabs.tsx`):** Connected segmented control (`variant="segmented"` highlights active tab in `bg-primary text-primary-foreground`; `variant="default"` uses `bg-secondary`; `variant="line"` uses a bottom copper underline).
- **Card (`card.tsx`):** `rounded-xl border border-border bg-card`; opt-in `glow` applies `.card-glow` (subtle border brightening + `#141418` fill shift).
- **Input & Textarea (`input.tsx`, `textarea.tsx`):** `bg-background border-input`, `h-11` inputs, `focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring`, invalid error border/ring styling.

### Domain Components (`src/components/`)

- **Navbar (`navbar/navbar.tsx`):** Sticky top bar. Transparent & borderless at `y = 0`; transitions to `bg-background/85 backdrop-blur-md border-border/80` on scroll (`scrolled={true}`), with a `1.5px` copper scroll progress bar (`NavbarProgress`) and animated copper link underlines.
- **Brand (`brand/brand.tsx`):** Typographic wordmark composition (`Brand`, `BrandName`, `BrandTagline`, `BrandText`, optional `BrandMark`).
- **Section & SectionHeader (`section/`, `section-header/`):** Consistent section spacing variants (`default`, `spaced`, `hero`, `surface`) and split/left/center header alignment. Sections begin directly with `<h1>` or `<h2>` (no eyebrow kickers).
- **ProjectVisual (`pages/landing-page/components/project-visual.tsx`):** Crisp inline SVG architectural schematics using design-system CSS variables (`var(--accent-warm)`).
- **InfoRow & FormField (`info-row/`, `form-field/`):** Accessible contact links and form field wrappers with `role="alert"` error messages.

### Patterns Explicitly Avoided

- No pre-heading eyebrow/kicker labels above `<h1>` or `<h2>`.
- No decorative non-interactive chips, category pills, or status badges inside cards or over hero portraits.
- No bottom hero KPI/stat strips or pulsing `"LIVE"` indicator dots on the landing page.
- No nested bordered cards inside bordered section containers.

---

## 6. Border Radius, Elevation & Surfaces

- **Radius Scale (`--radius: 0.5rem` / `8px`):**
  - `rounded-md` (`6px`) / `rounded-lg` (`8px`): Buttons, inputs, segmented controls, info rows, icon boxes.
  - `rounded-xl` (`12px`) / `rounded-2xl` (`16px`): Feature cards, hairline grids, and `Section variant="surface"` containers.
  - `rounded-full`: Static accent dots (`size-1.5`) and semantic badges.
- **Depth Strategy:** Communicate layering through dark tonal steps (`#070709` → `#0a0a0c` → `#111114` → `#16161a`), `1px` hairline borders, subtle backdrop blur on scrolled navigation (`backdrop-blur-md`), and radial edge masking on the studio portrait.

---

## 7. Animations, Transitions & Motion Rules

### Motion Tokens (`src/app/globals.css`)

| Token | Value | Use Case |
| :--- | :--- | :--- |
| `--ease-out-expo` | `cubic-bezier(0.22, 1, 0.36, 1)` | Primary easing curve for all reveals, hovers, and micro-interactions |
| `--duration-fast` | `160ms` | Small icon nudges, link color transitions |
| `--duration-base` | `220ms` | Button states, border shifts, navbar scroll transition, tab reveals |
| `--duration-reveal` | `560ms` | Hero entrance (`animate-hero-rise`) and scroll-triggered `<Reveal>` blocks |

### Implemented Animations

1. **Hero Entrance Choreography:** Staggered `animate-hero-rise` (`0ms`, `90ms`, `160ms`) and `animate-portrait-settle` (`220ms`, `720ms` duration) animate only `transform` and `opacity`.
2. **Scroll-Triggered Reveals (`src/components/motion/reveal.tsx`):** `<Reveal>` uses `IntersectionObserver` to gently settle below-the-fold sections upward (`16px` → `0`) once when entering the viewport, with staggered delays (`80–90ms`) on grid items. Elements already in view render immediately so content is never trapped invisible.
3. **Scroll-Aware Navigation:** Sticky header transitions smoothly on scroll, updates active link underline via `IntersectionObserver`, and scales `<NavbarProgress>` with `transform: scaleX(...)`.
4. **Interactive Micro-Transitions:** Explicit property transitions only (`transition-[background-color,border-color,color,transform,opacity]`, `transition-colors`, `transition-transform`). **Never use `transition-all` or `transition: all`.**
5. **Tab Panel Transition:** `TabsContent` applies `.animate-tab-in` (`6px` subtle rise + fade over `220ms`).

### Reduced Motion Accessibility

- In CSS: `@media (prefers-reduced-motion: reduce)` sets `--duration-fast`, `--duration-base`, and `--duration-reveal` to `0.01ms`, switches `scroll-behavior` to `auto`, and disables hero/tab keyframe animations.
- In React: `<Reveal>` checks `window.matchMedia("(prefers-reduced-motion: reduce)")` and renders immediately with zero transform or opacity transitions. `NavbarProgress` hides via `motion-reduce:hidden`.

---

## 8. Responsive Design & Accessibility

- **Mobile-First Breakpoints:** Standard Tailwind breakpoints (`sm: 640px`, `md: 768px`, `lg: 1024px`). Verified down to `390×844` mobile with zero horizontal overflow (`overflow-x: hidden` on `body` as safeguard, layout tested to fit natively).
- **Navigation:** Single-line desktop header (`md:flex`); accessible `@base-ui/react` slide-over `Sheet` drawer on mobile with focus management and `SheetClose` links.
- **Keyboard & Screen Readers:**
  - Consistent `focus-visible:ring-2 focus-visible:ring-ring/50` copper focus indicators.
  - Semantic HTML landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`).
  - Decorative elements (`svg` schematics, dots, aura backdrops) carry `aria-hidden="true"`.
  - Contact form uses linked `<label htmlFor>`, `aria-invalid`, `role="alert"` error messages, and `<output>` for submission confirmation.
- **Bilingual Support:** `LocaleProvider` synchronizes `document.documentElement.lang` (`pt-BR` / `en`) on toggle.
