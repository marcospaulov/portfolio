# AGENTS.md — Shared Engineering & Design Guidelines

This repository is the personal portfolio of **Marcos Paulo Vimieiro**, built with Next.js App Router, React 19, TypeScript, Tailwind CSS v4, `@base-ui/react`, Storybook, and Biome.

All AI coding agents working in this repository MUST follow these guidelines to preserve visual consistency, code quality, and authentic personal branding.

> **Mandatory Design System Reference:** Before creating or modifying any UI component, layout, style token, typography rule, or animation, read [`DESIGN.md`](./DESIGN.md) in full. `DESIGN.md` is the canonical source of truth for the implemented Obsidian & Copper design system.

---

## 1. Project Structure & Architectural Conventions

```text
.
├── DESIGN.md                        # Canonical design system specification
├── AGENTS.md                        # Shared AI agent instructions (this file)
├── public/                          # Static assets (portrait image, etc.)
├── .storybook/                      # Storybook 10 (Next.js Vite) configuration
└── src/
    ├── app/
    │   ├── globals.css              # Design tokens (:root, @theme inline), keyframes, utilities
    │   ├── layout.tsx               # Root layout, Geist fonts, metadata, LocaleProvider, chrome
    │   └── page.tsx                 # Entry route rendering <LandingPage />
    ├── lib/
    │   ├── content.ts               # Typed bilingual (pt / en) portfolio copy and data
    │   └── utils.ts                 # Shared utility helpers
    └── components/
        ├── ui/                      # Low-level primitives (Button, Card, Input, Tabs, Sheet, ...)
        ├── motion/                  # Reusable motion primitives (<Reveal />)
        ├── layout/                  # App shell (LocaleProvider, SiteHeader, SiteFooter)
        ├── pages/landing-page/      # Page composition & page-specific sections (ContactSection, ProjectVisual)
        └── <component-name>/        # Domain components (brand, navbar, section, info-row, ...)
            ├── <name>.tsx
            ├── <name>.stories.tsx   # Colocated Storybook stories
            └── index.ts             # Barrel exports
```

### Path Aliases (`tsconfig.json`)

Always use configured TypeScript aliases rather than deep relative paths:

- `@/*` → `./src/*`
- `@components/*` → `./src/components/*`
- `@ui/*` → `./src/components/ui/*`
- `@lib/*` → `./src/lib/*`
- `@hooks/*` → `./src/hooks/*`

### Component Composition Pattern

- Low-level interactive primitives wrap `@base-ui/react` (`Button`, `Input`, `Tabs`, `Dialog`/`Sheet`, `useRender`, `mergeProps`).
- Variants are defined with `class-variance-authority` (`cva`) and merged with `cn` (`import { cn } from "cn"`).
- Components attach `data-slot="<slot-name>"` attributes for clean composition and predictable CSS targeting.
- Keep Server Components as the default. Add `"use client"` only to components that use React state/effects, browser APIs (`IntersectionObserver`, scroll listeners), Base UI client primitives, or `useLocale()`.

---

## 2. Review Existing Code Before Making Changes

Before editing any file:

1. **Read [`DESIGN.md`](./DESIGN.md) and `src/app/globals.css`** to verify existing tokens, spacing utilities, typography classes, and motion variables.
2. **Inspect existing primitives** in `src/components/ui/` and `src/components/` before creating a new component — extend or compose existing primitives whenever possible.
3. **Check `src/lib/content.ts`** before editing copy or adding fields. Both `pt` and `en` locales share the strict `PortfolioContent` TypeScript interface and must always stay in sync.
4. **Search for all consumers and stories** (e.g. `*.stories.tsx`) before renaming props, removing exports, or changing variant names.

---

## 3. Coding Standards & Best Practices

- **TypeScript:** Strict mode is enabled (`"strict": true`). Avoid `any`, implicit types, or non-null assertions where narrowing works. Export prop types alongside components.
- **Formatting & Linting (`biome.json`):**
  - 2-space indentation, double quotes, semicolons, trailing commas (`all`), arrow parens (`always`), automatic import sorting.
  - Never introduce `!important` in CSS (flagged by Biome `lint/complexity/noImportantStyles`).
  - Run `./node_modules/.bin/biome check --write` (or `pnpm lint` / `pnpm format`) before finishing.
- **Content & Personal Branding Rules:**
  - Keep all copy authentic, conversational, and grounded strictly in Marcos Paulo's real background (`src/lib/content.ts`). Never exaggerate roles, dates, metrics, or skills.
  - Avoid generic AI filler (*"apaixonado por resolver problemas complexos"*, *"seamless"*, *"elevate"*, *"reimagined"*).
  - Avoid em-dashes (`—`) and spaced en-dashes (` – `) in UI copy; use commas, colons, periods, or explicit date phrasing (`Mai 2024 a Fev 2025` / `May 2024 to Feb 2025`).
  - Maintain full parity between `pt` (Portuguese PT-BR) and `en` (English) entries in `src/lib/content.ts`.

---

## 4. Design System, Styling & Animation Guidelines

Follow [`DESIGN.md`](./DESIGN.md) strictly when building or modifying UI:

- **Semantic Tokens Only:** Use Tailwind utilities mapped to `src/app/globals.css` (`bg-background`, `bg-card`, `bg-surface-container`, `text-foreground`, `text-muted-foreground`, `text-accent-warm`, `text-accent-warm-soft`, `border-border`, `border-border-strong`). Do not reintroduce hardcoded `#f97316` or raw `orange-*` / `amber-*` classes.
- **Restrained Accent Usage:** Primary CTAs use neutral studio ivory (`bg-primary text-primary-foreground`). Warm copper (`--accent-warm` / `--accent-warm-soft`) is strictly reserved for focus rings, subtle dots, active underlines, category labels, hover links, and schematic signal accents.
- **Brand Identity:** Never reintroduce `public/logo.svg` or symbol boxes in the header/footer. Use the typographic `Marcos Paulo.` wordmark via `@components/brand`.
- **3-Size Body Typography:** Below the hero, stick strictly to `.type-heading` (`h2`), `.type-body` (`1rem`, paragraphs/lists/`h3`), and `text-sm` (`0.875rem`, UI labels/meta/dates). Keep body prose `<= 65ch` and use sentence case for UI labels. Use `type-*` utilities rather than custom `text-*` font-size classes so `tailwind-merge` (`cn`) never strips them when paired with `text-foreground` or `text-muted-foreground`.
- **Zero Decorative Clutter:**
  - Start every section directly with `<h1>` or `<h2>` (do not add eyebrow/kicker labels above headings on the landing page).
  - Do not add decorative non-interactive chips, badges, or category pills inside cards or over imagery; present tech stacks as plain typographic mono lists separated by `·`.
  - Do not nest bordered cards inside bordered containers; separate internal groups with whitespace and `1px` hairlines.
  - Limit each content section to at most one primary CTA button.
- **Purposeful, Accessible Motion:**
  - Always specify explicit transition properties (`transition-[transform,opacity]`, `transition-[border-color,background-color]`, `transition-colors`). **Never use `transition-all` or `transition: all`.**
  - Use `--ease-out-expo` (`cubic-bezier(0.22, 1, 0.36, 1)`) and crisp durations (`160ms–220ms` interactive, `560ms` scroll reveal).
  - Use `<Reveal>` from `@components/motion` for below-the-fold scroll reveals and ensure elements never stay stuck at `opacity: 0`.
  - Every animation and transition must honor `prefers-reduced-motion: reduce` (both in CSS and JS).

---

## 5. Testing, Validation & Documentation Expectations

Before considering any change complete, verify all of the following:

1. **Lint & Format:** Run `pnpm lint` (or `./node_modules/.bin/biome check src/ .storybook/`) and ensure **0 errors and 0 warnings**.
2. **Type Check:** Run `./node_modules/.bin/tsc --noEmit` and confirm clean compilation.
3. **Production Build:** Run `pnpm build` (or `./node_modules/.bin/next build`) and confirm all routes compile and prerender cleanly.
4. **Storybook:** When modifying shared UI or domain components, update their colocated `*.stories.tsx` files and verify `pnpm build-storybook` succeeds.
5. **Visual & Responsive Verification:** Inspect rendered changes in a real browser across desktop (above-the-fold hero + scrolled below-the-fold sections) and mobile (`390×844`) viewports, verifying:
   - Single-line desktop navigation and clean scrolled header separation.
   - Both `PT` and `EN` language toggle states.
   - Contact form channel switching (`WhatsApp` / `E-mail`) and validation states.
   - Zero horizontal overflow, clipped typography, or visual collisions.
6. **Keep Docs Synchronized:** Whenever you change design tokens, typography, component variants, layout architecture, or project conventions, update [`DESIGN.md`](./DESIGN.md) and [`AGENTS.md`](./AGENTS.md) in the same change.
