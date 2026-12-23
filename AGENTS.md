# AGENTS.md — Shared Engineering & Design Guidelines

This repository is the personal portfolio of **Marcos Paulo Vimieiro**, built with Next.js App Router, React 19, TypeScript, Tailwind CSS v4, `@base-ui/react`, Storybook, and Biome.

All AI coding agents working in this repository MUST follow these guidelines to preserve visual consistency, code quality, and authentic personal branding.

> **Mandatory Design System Reference:** Before creating or modifying any UI component, layout, style token, typography rule, or animation, read [`DESIGN.md`](./DESIGN.md) in full. `DESIGN.md` is the canonical source of truth for the implemented Warm Editorial Cream & Orbit design system.

---

## 1. Project Structure & Architectural Conventions

```text
.
├── DESIGN.md                        # Canonical design system specification
├── AGENTS.md                        # Shared AI agent instructions (this file)
├── public/                          # Static assets (studio portrait, editorial project artwork)
├── .storybook/                      # Storybook 10 (Next.js Vite) configuration
└── src/
    ├── app/
    │   ├── globals.css              # Design tokens (:root, :root.dark, @theme inline), keyframes, utilities
    │   ├── layout.tsx               # Root layout, Sofia Sans variable font, theme init script, ThemeProvider, LocaleProvider
    │   ├── page.tsx                 # Entry route fetching latest 2 GitHub repos for <LandingPage />
    │   ├── projects/page.tsx        # All public GitHub repositories route rendering <ProjectsPage />
    │   └── api/github/readme/[repo]/route.ts # Cached server proxy for repository README.md
    ├── lib/
    │   ├── content.ts               # Typed bilingual (pt / en) portfolio copy and data
    │   ├── github.ts                # Cached ("use cache") GitHub REST API client (repos + README)
    │   └── utils.ts                 # Shared utility helpers
    └── components/
        ├── ui/                      # Low-level primitives (Button, Card, Dialog, Input, Tabs, Sheet, ...)
        ├── motion/                  # Motion & parallax primitives (<Reveal />, <ParallaxLayer />, <HeroParallaxStage />, <OrbitalPath />)
        ├── layout/                  # App shell (ThemeProvider, LocaleProvider, SiteHeader floating pill, SiteFooter dark editorial)
        ├── pages/landing-page/      # Landing page composition & sections (ContactSection, ProjectVisual)
        ├── pages/projects-page/     # All public repositories catalog with filters & README modal
        ├── project-readme-modal/    # Reusable editorial Dialog modal loading GitHub READMEs
        ├── readme-markdown/         # Sanitized GFM Markdown renderer styled to DESIGN.md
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

- Low-level interactive primitives wrap `@base-ui/react` (`Button`, `Dialog`, `Input`, `Tabs`, `Sheet`, `useRender`, `mergeProps`).
- Server-side GitHub API calls in `src/lib/github.ts` use Next.js 16 `"use cache"` + `cacheLife("hours")` + `cacheTag(...)` (compatible with `cacheComponents: true`) with graceful fallback when offline or rate-limited. Keep `GITHUB_TOKEN` strictly server-side (optional; public repos work without it).
- Variants are defined with `class-variance-authority` (`cva`) and merged with `cn` (`import { cn } from "cn"`).
- Components attach `data-slot="<slot-name>"` attributes for clean composition and predictable CSS targeting.
- Keep Server Components as the default. Add `"use client"` only to components that use React state/effects, browser APIs (`IntersectionObserver`, scroll/pointer listeners), Base UI client primitives, or `useLocale()`.

---

## 2. Review Existing Code Before Making Changes

Before editing any file:

1. **Read [`DESIGN.md`](./DESIGN.md) and `src/app/globals.css`** to verify existing tokens, radii, typography classes, and motion variables.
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

- **Warm Editorial Surface Tokens Only:** Default body background uses `bg-background` (`#F3F0EE` light / `#121110` dark), raised sheets use `bg-surface` (`#FCFBFA` light / `#1B1A18` dark), floating nav pill and circular satellite CTAs use `bg-surface-container` (`#FFFFFF` light / `#242220` dark), and the Hero stadium and editorial footer use warm Ink (`bg-surface-ink`, `#141413` light / `#0B0A09` dark). Never hardcode hex fills when semantic CSS tokens exist; both light and dark modes follow the browser `prefers-color-scheme` by default with a manual `ThemeToggle` override persisted in `localStorage`.
- **Restrained Accent Usage:** Primary CTAs are always Ink Black (`bg-primary text-primary-foreground`) `20px` pills with Canvas Cream text. Light Signal Orange (`--accent-warm` / `#F37338`) is reserved for orbital arcs, accent dots, active indicators, and hover links. Signal Orange (`--accent-warm-soft` / `#CF4500`) is reserved for eyebrow dots, focus rings, and validation states — never marketing CTAs.
- **Single-Font Typography (`Sofia Sans`):** Use `Sofia Sans` across the entire site with `.type-display`, `.type-ghost`, `.type-heading`, `.type-card-title`, `.type-eyebrow` (14px / 700 / `+4%` tracking with accent dot), `.type-body` (`16px` / weight **`450`**), and `.type-label` (`14px` / weight `450`). Use `tabular-nums` for dates and periods rather than introducing a second monospace font.
- **Oversized Radius Discipline:** Stick strictly to `20px` (buttons/inputs), `40px` (hero frame & raised sheets), `50%` (circular portraits & satellite CTAs), and `999px` (floating nav pill & toggles). Avoid `8px–16px` mid-ground radii.
- **Purposeful, Accessible 60fps Motion:**
  - Always specify explicit transition properties (`transition-[transform,opacity]`, `transition-[background-color,border-color,color,transform]`, `transition-colors`). **Never use `transition-all` or `transition: all`.**
  - Use `--ease-out-expo` (`cubic-bezier(0.22, 1, 0.36, 1)`) and crisp durations (`160ms–220ms` interactive, `560ms` scroll reveal).
  - Keep scroll and pointer parallax GPU-composited (`translate3d`) via `requestAnimationFrame` without per-frame React re-renders (`HeroParallaxStage`, `ParallaxLayer`, `OrbitalPath`).
  - Disable pointer parallax on coarse pointers (`pointer: coarse`) and honor `prefers-reduced-motion: reduce` in both CSS and JS.

---

## 5. Testing, Validation & Documentation Expectations

Before considering any change complete, verify all of the following:

1. **Lint & Format:** Run `pnpm lint` (or `./node_modules/.bin/biome check src/ .storybook/`) and ensure **0 errors and 0 warnings**.
2. **Type Check:** Run `./node_modules/.bin/tsc --noEmit` and confirm clean compilation.
3. **Production Build:** Run `pnpm build` (or `./node_modules/.bin/next build`) and confirm all routes compile and prerender cleanly.
4. **Storybook:** When modifying shared UI or domain components, update their colocated `*.stories.tsx` files and verify `pnpm build-storybook` succeeds.
5. **Visual & Responsive Verification:** Inspect rendered changes in a real browser across desktop (`1440×900`, `1366×768`) above-the-fold hero + scrolled below-the-fold sections and mobile (`390×844`) viewports, verifying:
   - Floating white navigation pill on a single line desktop and compact pill + overlay menu on mobile.
   - Both `PT` and `EN` language toggle states and both Light and Dark theme states (including browser `prefers-color-scheme` default and manual `ThemeToggle` override in header and footer).
   - 2.5D hero stadium parallax, circular project constellation + satellite CTAs + expandable architecture schematics.
   - Contact form channel switching (`WhatsApp` / `E-mail`) and validation states.
   - Zero horizontal overflow, clipped typography, or visual collisions.
6. **Keep Docs Synchronized:** Whenever you change design tokens, typography, component variants, layout architecture, or project conventions, update [`DESIGN.md`](./DESIGN.md) and [`AGENTS.md`](./AGENTS.md) in the same change.

---

## 6. Git Workflow & Commit Conventions

All branching and commits in this repository MUST follow **`git-flow` CLI** and **Conventional Commits**:

### Branching (`git-flow` CLI)

- **Preset & Trunk:** This repository uses `git-flow` (`git-flow-next`) with the **`github` preset** (`main` as base branch, `feature/` as topic branch prefix). If a fresh clone is not initialized yet, run:
  ```bash
  git flow init --preset=github --local
  ```
- **Start Work on a Feature Branch:** Never commit feature or redesign changes directly to `main`. Always start a branch with:
  ```bash
  git flow feature start <short-kebab-name>
  ```
- **Finish / Integrate:** Merge via pull request into `main` or finish locally with `git flow feature finish <name>` only after all checks pass. Only push to `origin` when explicitly requested by the user.

### Commit Messages (Conventional Commits)

Format every commit message as `<type>(<optional-scope>): <imperative lowercase summary>` (no trailing period):

- **Types:** `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`.
- **Common Scopes:** `portfolio`, `design-system`, `hero`, `projects`, `contact`, `motion`, `storybook`, `docs`.
- **Examples:**
  - `feat(portfolio): redesign frontend with warm editorial cream system and 2.5D parallax`
  - `fix(hero): remove redundant satellite button inside stadium frame`
  - `docs: add git-flow and conventional commits guidelines to AGENTS.md`

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
