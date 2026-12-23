# DESIGN.md — Warm Editorial Cream & Orbit Design System

Canonical design system specification for the personal portfolio of **Marcos Paulo Vimieiro**, inspired by editorial annual-report minimalism: soft stone cream surfaces, Ink Black primary pills, geometric **Sofia Sans** typography at weight `450`/`500`, extreme border radii (`20px`, `40px`, `50%`, `999px`), circular project portraits with white satellite CTAs, and Light Signal Orange orbital arcs.

---

## 1. Visual Theme & Surface Rhythm

The portfolio supports both **Light (Warm Editorial Cream)** and **Dark (Warm Editorial Obsidian)** modes. On first visit it automatically follows the browser's `prefers-color-scheme` preference via an inline hydration-safe head script and `ThemeProvider`, while allowing instant manual overrides from the circular `ThemeToggle` button in both the floating navigation pill and editorial footer (persisted to `localStorage` under `portfolio-theme`).

The page alternates intentionally across three surface tones rather than flat pure white or harsh pure black:

- **Canvas (`#F3F0EE` light / `#121110` dark / `--background`):** Default warm putty-cream or deep warm ink body canvas. Never pure `#FFFFFF` or cold blue-gray.
- **Lifted Surface (`#FCFBFA` light / `#1B1A18` dark / `--surface`):** Elevated paper-on-paper surface for raised `40px` stadium sheets (Experience, Stack cards, Contact, Projects filter console).
- **Elevated Container (`#FFFFFF` light / `#242220` dark / `--surface-container`):** Reserved strictly for the floating navigation pill, circular satellite CTAs, outlined secondary pills, and form inputs.
- **Ink Anchor (`#141413` light / `#0B0A09` dark / `--surface-ink`):** Warm near-black for the `40px` Hero Stadium media frame, README code blocks, and the tall 4-column editorial footer.

---

## 2. Color Palette & Semantic Tokens (`src/app/globals.css`)

| Role | Token | Light Value | Dark Value (`:root.dark`) | Usage |
| :--- | :--- | :--- | :--- | :--- |
| Canvas | `--background` | `#F3F0EE` | `#121110` | Default page body and open spreads |
| Lifted Surface | `--surface` / `--card` | `#FCFBFA` | `#1B1A18` | Raised `40px` stadium containers & capability cards |
| Elevated Container | `--surface-container` | `#FFFFFF` | `#242220` | Floating nav pill, satellite CTAs, form fields, secondary pills |
| Ink Anchor | `--surface-ink` | `#141413` | `#0B0A09` | Hero frame, editorial footer, README code blocks |
| Foreground / Primary Pill | `--foreground` / `--primary` | `#141413` | `#F3F0EE` | Headlines, body text, primary pill CTAs |
| Primary CTA Text | `--primary-foreground` | `#F3F0EE` | `#141413` | Contrasting text on primary CTA pills |
| Primary CTA Hover | `--primary-hover` | `#262627` | `#E4DDD5` | Hover fill for primary CTA pills |
| Muted Text | `--muted-foreground` / `--granite` | `#555555` | `#AEA8A0` | Supporting prose, metadata, descriptions (WCAG AA+ on both themes) |
| Ghost Watermark | `--ghost` | `#E4DDD5` | `#23211E` | Tone-on-tone oversized drifting background typography |
| Dust Taupe | `--taupe` | `#D1CDC7` | `#3F3B36` | Scrollbar thumb and subdued accents |
| Light Signal Orange | `--accent-warm` | `#F37338` | `#F58049` | Orbital SVG arcs, active nav indicator, period accent, dot cues |
| Signal Orange | `--accent-warm-soft` / `--ring` | `#CF4500` | `#F37338` | Eyebrow accent dots, focus rings, validation borders |
| Clay Accent | `--accent-clay` | `#9A3A0A` | `#F58B58` | Secondary text links and hover states |
| Link Blue | `--link` | `#3860BE` | `#7BA3F7` | Optional informational inline links |
| Success | `--success` | `#166534` | `#4ADE80` | Confirmation banners and WhatsApp accent |
| Hairlines | `--border` / `--border-strong` | `rgba(20, 20, 19, 0.12)` / `0.34` | `rgba(243, 240, 238, 0.11)` / `0.28` | Structural dividers and input borders |

> **Accent Restraint:** Primary marketing CTAs are always high-contrast `--primary` pills (`#141413` with `#F3F0EE` text in light mode; `#F3F0EE` with `#141413` text in dark mode). Never use Signal Orange as a marketing CTA background.

---

## 3. Typography (`Sofia Sans` Single-Font System)

Loaded via `next/font/google` (`Sofia_Sans` variable weights `100..900`) — the open-source geometric sans fallback in Mastercard's typographic stack. Do not mix in a secondary serif or monospace typeface; use `tabular-nums` for dates and periods.

| Utility Class | Size | Weight | Line Height | Tracking | Role |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `.type-display` | `clamp(2.5rem, 5.2vw, 4rem)` (`40px–64px`) | `500` | `1.0` | `-0.02em` | Hero `<h1>` |
| `.type-ghost` | `clamp(4.5rem, 11.5vw, 8.25rem)` | `500` | `0.94` | `-0.02em` | Drifting cream-on-cream watermarks |
| `.type-heading` | `clamp(1.875rem, 3vw, 2.25rem)` (`30px–36px`) | `500` | `1.22` | `-0.02em` | Section `<h2>` |
| `.type-card-title` | `1.5rem` (`24px`) | `500` | `1.2` | `-0.02em` | Project, company & stack `<h3>` |
| `.type-eyebrow` | `0.875rem` (`14px`) | `700` | `1.0` | `+0.04em` | Uppercase `• EYEBROW` with accent dot |
| `.type-body` | `1rem` (`16px`) | `450` | `1.45` | normal | Body paragraphs & lists (`<= 65ch`) |
| `.type-label` | `0.875rem` (`14px`) | `450` | `1.4` | normal | Dates, locations, subtle form notes |

---

## 4. Oversized Border-Radius Discipline

Commit strictly to intentional editorial radii and skip the generic `8px–16px` middle ground:

- **`20px` (`rounded-[20px]`):** Primary Ink Pills, Secondary Outlined Pills, form inputs/textareas, `InfoRow`, and expandable schematic frames.
- **`40px` (`rounded-[40px]`):** Hero Stadium frame, raised Lifted Cream sheets (Experience, Contact, Projects filter console), Stack & GitHub repository cards, centered editorial `Dialog` modals, and mobile menu sheet corners.
- **`50%` (`rounded-full`):** Circular project portraits (`240px–324px`), `56px` white satellite CTAs, circular icon medallions, and icon-only buttons.
- **`999px` (`rounded-full`):** Floating Navigation Pill, `PT / EN` `LanguageToggle`, and segmented `Tabs`.

---

## 5. Elevation & Shadows

Atmospheric, large-spread cushioning instead of hard drop shadows:

- **Level 0 (Default):** No shadow — canvas spreads sit flush on `#F3F0EE`.
- **Level 1 (`.shadow-pill`):** `0 4px 24px 0 rgba(0, 0, 0, 0.04)` — floating nav pill, white icon medallions, light raised cards.
- **Level 2 (`.shadow-halo`):** `0 24px 48px 0 rgba(0, 0, 0, 0.08)` — circular project portraits, protruding satellite CTAs, raised Contact stadium sheet.

---

## 6. Interactive Depth, 2.5D Parallax & Motion

All motion uses explicit transition properties (never `transition-all`), `--ease-out-expo` (`cubic-bezier(0.22, 1, 0.36, 1)`), GPU-composited `translate3d`, and full `@media (prefers-reduced-motion: reduce)` fallbacks:

1. **Hero Stadium 3-Plane Stage (`HeroParallaxStage`):** Drives `--px`, `--py`, and `--sp` via `requestAnimationFrame` with zero React re-renders:
   - `z-scene`: Subtle warm studio glow, Light Signal Orange orbital curve, and Z-sandwiched `FULL STACK` ghost lettering.
   - `z-mid`: Real studio portrait (`Classic Black-Tie Studio Portrait.png`) dissolved seamlessly into `#141413`.
   - `z-near`: Foreground role/location anchors.
2. **Project Constellation (`ParallaxLayer` + `OrbitalPath`) & All Projects (`/projects`):**
   - Landing page dynamically renders the 2 most recently pushed original public GitHub repositories in staggered circular portraits/medallions with protruding `56px` white satellite links, README modal triggers, and a CTA linking to `/projects` (falling back to curated static copy when GitHub is unavailable).
   - Dedicated `/projects` route displays all public repositories with a raised `40px` Lifted Cream filter console (search, sort segmented tabs, language/topic filter pills, and fork toggle) and clickable `40px` cards that open a centered `Dialog` (`ProjectReadmeModal`) rendering sanitized GitHub Flavored Markdown (`ReadmeMarkdown`) in `Sofia Sans` with Warm Cream surfaces and Ink Black code blocks.
   - Drifting `#E4DDD5` ghost watermark behind the portraits and a desktop scroll-drawn `#F37338` orbital SVG trajectory (`hidden` below `lg`).
   - On-demand interactive warm-editorial architecture schematics (`ProjectVisual`) toggled cleanly below matching curated projects.
3. **Scroll Reveals (`Reveal`):** Reversible IntersectionObserver reveals that never leave visible content stuck at `opacity: 0`.
