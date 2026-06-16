# PROGRESS LOG

> The live build map AND chronological log. Pointer-based: link to source docs,
> don't restate them. Newest entry on top. AI updates on every significant task.

## Build Map
> From FEATURES.md. ✅ done · 🔄 in-progress · ⬜ not started

### P0 — MVP Core
- ✅ Nav — persistent, scroll-aware active state, mobile hamburger (FEATURES.md #1, FRONTEND.md, DESIGN_DNA.md)
- ✅ Hero — animated mesh + mouse-reactive bloom + geometric accents + reduced-motion (FEATURES.md #2, DECISIONS.md ADR-004/ADR-006)
- ✅ Story — personal narrative, reading surface (FEATURES.md #3, DESIGN_DNA.md)
- ✅ Pillars — 3 skill pillars, frosted glass cards on mesh (FEATURES.md #4, DESIGN_DNA.md)
- ✅ Projects — 4 featured frosted glass cards + image gallery (hover-scale, swipe, dots, reduced-motion) (FEATURES.md #5)
- ✅ Stack — tech chips on reading surface from `src/data/stack.ts` (FEATURES.md #6)
- ✅ Contact — form → `/api/contact` → Resend + social links + CV download (FEATURES.md #7, ADR-003)
- ✅ `prefers-reduced-motion` throughout (FEATURES.md #9, FRONTEND.md, QUALITY.md)
- ⬜ Semantic HTML, keyboard nav, WCAG AA contrast audit (FEATURES.md #9, QUALITY.md)
- ⬜ Mobile-responsive 375px → 1280px — needs device testing
- ⬜ Deployed on Vercel

### P1 — Post-MVP
- ✅ Framer Motion scroll-triggered entrance animations (FEATURES.md #2–#6, ADR-004, FRONTEND.md)
- ✅ Nav background blur + colour shift on scroll (FEATURES.md #1)
- ✅ Tech stack grouped by category (FEATURES.md #6)
- ⬜ SEO meta + Open Graph (FEATURES.md #8)
- ⬜ Lighthouse audit + LCP < 2.5s (QUALITY.md)
- ⬜ Testimonials / social proof (FEATURES.md — Phase 2 in SCOPE.md)

### P2 — Later
- ⬜ All Projects page `/projects` with tag filter (FEATURES.md #10, SCOPE.md)

---

## Log

## [2026-06-16] — LastBite project: replace EmotionSense, landscape gallery
**By:** Claude (Claude Code — claude-sonnet-4-6)
**Status:** done — `tsc --noEmit` passes clean
**Did:**
- Replaced `emotionsense` entry in `src/data/projects.ts` with `lastbite` (food rescue mobile app).
  - Title: "LastBite", Role: "Frontend Developer — Figma to Code"
  - Stack: React Native, Expo, TypeScript, Figma, Expo Router
  - 4 images from `public/projects/LastBite/1.png–4.png`
  - `imageMode: "contain"` — images are wide composite screenshots (2.0–2.2:1 ratio) that would be clipped by `object-cover` in the 16/9 container; `object-contain` + dark `#0a0a0c` background shows them in full
- Added `imageMode?: "cover" | "contain"` to `ProjectItem` type in `src/types/index.ts`.
- Updated `ProjectGallery` (`src/components/ui/ProjectGallery.tsx`) to accept `imageMode` prop (default `"cover"`): switches `object-contain`/`object-cover` on the `<Image>` and adds `bg-[#0a0a0c]` to the container when containing.
- Threaded `imageMode` through `Projects.tsx` → `ProjectGallery`.
- Added `lastbite` to `THUMB_COLORS` in `Projects.tsx` with green tones (`#1e7a42 → #145c30`).
- Portrait phone-frame path added in a prior session remains in `ProjectGallery` but is unused (no project currently sets `portrait: true`).
**Files changed:**
- `src/data/projects.ts` — emotionsense → lastbite
- `src/types/index.ts` — added `imageMode` field
- `src/components/ui/ProjectGallery.tsx` — imageMode prop + contain rendering
- `src/components/sections/Projects.tsx` — THUMB_COLORS lastbite, imageMode prop passed
- `docs/engineering/PROGRESS.md` — this entry
- `docs/meta/CONTINUE.md` — updated
**Decisions:** No new ADR — `imageMode: "contain"` is a per-project data flag, not a design direction change.
**For next session:** See CONTINUE.md.

## [2026-06-13] — INIT: all engineering docs generated
**By:** Claude (Claude Code — claude-sonnet-4-6)
**Status:** done
**Did:**
- Confirmed project type (web-app), stack adjustments, and assumptions with human.
- Filled `prd/FEATURES.md` — 10 feature modules, all tagged P0/P1/P2.
- Filled `prd/SCOPE.md` — MVP boundary, Phase 2, backlog, out of scope.
- Generated `docs/engineering/ARCHITECTURE.md` — folder structure, components, data flow, boundaries.
- Generated `docs/engineering/CONVENTIONS.md` — naming, folder rules, code style, git.
- Generated `docs/engineering/DECISIONS.md` — ADR-001 through ADR-005.
- Generated `docs/engineering/QUALITY.md` — adapted DoD for portfolio (no DB, video/motion checks).
- Generated `docs/engineering/FRONTEND.md` — rendering strategy, animation rules, responsive, a11y.
- Updated `docs/design/DESIGN_DNA.md` — added portfolio-specific dark-first override.
- Generated `docs/engineering/PROGRESS.md` (this file).
- Updated `docs/meta/CONTINUE.md`.
**Files changed:**
- `prd/FEATURES.md` — filled
- `prd/SCOPE.md` — filled
- `docs/engineering/ARCHITECTURE.md` — generated
- `docs/engineering/CONVENTIONS.md` — generated
- `docs/engineering/DECISIONS.md` — ADR-001–005
- `docs/engineering/QUALITY.md` — adapted
- `docs/engineering/FRONTEND.md` — generated
- `docs/design/DESIGN_DNA.md` — updated
- `docs/engineering/PROGRESS.md` — this file
- `docs/meta/CONTINUE.md` — status set to SETUP
**Decisions:** ADR-001 through ADR-005 — see DECISIONS.md.
**For next session:** Scaffold Next.js project, then build in order: Nav → Hero → Story → Pillars → Projects → Stack → Contact. See CONTINUE.md.

## [2026-06-14] — Luminous mesh aesthetic refactor (ADR-006)
**By:** Claude (Claude Code — claude-sonnet-4-6)
**Status:** done — `next build` passes clean
**Did:**
- Replaced dark-first (`#0a0a0a`) aesthetic with Soft Luminous Gradient-Mesh per `prd/REFERENCES.md` spec.
- Added Fraunces serif font (Google Fonts) alongside Space Grotesk. Both wired via CSS vars.
- Added fixed mesh background div in `layout.tsx` — 5 layered radial-gradient divs with autonomous CSS keyframe animation.
- Rewrote `globals.css` — new mesh palette tokens, `warmBloom`/`coolDrift` keyframes, legacy aliases.
- Hero: transparent over fixed mesh; animated cool drift overlay; mouse-reactive warm bloom (Framer Motion springs); SVG geometric accents; Fraunces serif headline; terracotta CTA.
- Nav: dual-mode — near-white text at hero top, dark `#2A2730` text on frosted white when scrolled.
- Pillars, Projects: frosted glass cards (`rgba(255,255,255,0.10)` + `backdrop-blur-md`), transparent section bg.
- Numbers, Story, Stack, TechStrip: pale lavender-grey reading surface `#EDEBF0`.
- Contact: transparent over mesh + `rgba(42,39,48,0.30)` dark overlay for form legibility; terracotta submit button.
- Tailwind config: added `font-display` family entry.
- DECISIONS.md: ADR-005 superseded, ADR-006 added.
- DESIGN_DNA.md: Portfolio override section fully rewritten.
**Files changed:**
- `src/app/globals.css` — rewrite
- `tailwind.config.ts` — add font-display
- `src/app/layout.tsx` — Fraunces font + fixed mesh div
- `src/components/sections/Hero.tsx` — full rewrite
- `src/components/layout/Nav.tsx` — dual-mode colours
- `src/components/sections/TechStrip.tsx` — reading surface
- `src/components/sections/Pillars.tsx` — frosted glass cards
- `src/components/sections/Numbers.tsx` — reading surface + Fraunces numbers
- `src/components/sections/Story.tsx` — reading surface + terracotta CTA
- `src/components/sections/Projects.tsx` — frosted glass cards
- `src/components/sections/Stack.tsx` — reading surface
- `src/components/sections/Contact.tsx` — mesh + terracotta submit
- `docs/engineering/DECISIONS.md` — ADR-006
- `docs/design/DESIGN_DNA.md` — rewrite portfolio override
- `docs/meta/CONTINUE.md` — updated
**Decisions:** ADR-006 — see DECISIONS.md.
**For next session:** Drop real assets (hero video, CV PDF, OG image), add LinkedIn URL to Contact.tsx, run contrast audit (WCAG AA), test on mobile 375px, deploy to Vercel. See CONTINUE.md.

## [2026-06-14] — Hero portrait card + scroll-driven 3D rotation
**By:** Claude (Claude Code — claude-sonnet-4-6)
**Status:** done — `next build` passes clean
**Did:**
- Added portrait card to hero. Hero restructured from single centered column to `lg:grid-cols-[1fr_auto]` two-column layout.
- Left column: eyebrow, headline, subheadline, CTAs, chips (unchanged content).
- Right column: frosted glass card (`w-52 sm:w-60 lg:w-64 xl:w-72`) holding `public/portrait.png`.
- `onError` fallback: when `portrait.png` is absent, card renders an "R" monogram placeholder (no broken-image state).
- Scroll animation: `useScroll` + `useTransform` drives `rotateY` (0→28°), `rotateX` (0→8°), `scale` (1→1.07), `y` (0→-48px), `boxShadow` (faint→richer terracotta glow).
- `prefers-reduced-motion`: all motion values bypass MotionValues, resolved to static numbers/strings.
- Perspective wrapper div (`perspective: 1000`) parents the `motion.div` for correct 3D.
- Specular highlight overlay (inner gradient div) simulates card surface sheen.
- Appended portrait card spec to `prd/REFERENCES.md`.
**Files changed:**
- `src/components/sections/Hero.tsx` — rewrite with portrait card + scroll animation
- `prd/REFERENCES.md` — portrait card spec appended
- `docs/meta/CONTINUE.md` — updated
- `docs/engineering/PROGRESS.md` — this entry
**Decisions:** no new ADR needed — this is a feature within the ADR-006 design direction.
**For next session:** Place `public/portrait.png` (B&W pencil sketch) — the hero card placeholder will auto-swap. Then: CV PDF, OG image, LinkedIn URL in Contact.tsx, Vercel deploy. See CONTINUE.md.

## [2026-06-14] — Project cards: image gallery + hover-scale
**By:** Claude (Claude Code — claude-sonnet-4-6)
**Status:** done — `next build` passes clean
**Did:**
- Replaced `Thumbnail` colour-block placeholder in `Projects.tsx` with `<ProjectGallery>` component.
- `ProjectGallery` (already built at `src/components/ui/ProjectGallery.tsx`) provides: 16/9 aspect-ratio container with `object-fit cover`, `AnimatePresence` slide/fade transitions, left/right frosted arrow buttons (appear on gallery hover), swipe via pointer events, dot indicator (adapts to image count), hides controls when project has only 1 image.
- Each card's gallery is independent (own `current` index state).
- Per-project fallback gradient colours passed via `fallbackFrom`/`fallbackTo` — used when `images` is empty (emotionsense, stock-forecasting still show colour blocks until screenshots are added).
- Added `whileHover={{ scale: 1.04 }}` to `motion.article` via Framer Motion — skipped when `useReducedMotion()` returns true. CSS border/shadow hover still active via Tailwind classes.
- `src/data/projects.ts` already had `images` arrays (tymiy: 14 images, fake-job: 3 images, others: empty array).
**Files changed:**
- `src/components/sections/Projects.tsx` — removed Thumbnail, imported ProjectGallery, added whileHover scale
- `docs/engineering/PROGRESS.md` — this entry
- `docs/meta/CONTINUE.md` — updated
**Decisions:** No new ADR — fits within ADR-006 luminous aesthetic.
**For next session:** Drop screenshots into `public/projects/emotionsense/` and `public/projects/stock-forecast/` (numbered 1.png, 2.png, …), then add them to `images` arrays in `src/data/projects.ts`. Also: place portrait.png, CV PDF, OG image, LinkedIn URL. See CONTINUE.md.

## [2026-06-14] — Hydration fix + INP optimisation
**By:** Claude (Claude Code — claude-sonnet-4-6)
**Status:** done — `next build` passes clean
**Did:**
- **Hydration fix** (`src/components/sections/Story.tsx`): added `suppressHydrationWarning` to both CTA buttons (lines ~114, ~125). Root cause: password-manager browser extensions inject `fdprocessedid` onto interactive elements after SSR, causing React hydration mismatch. `suppressHydrationWarning` silences the false-positive without changing any behaviour.
- **INP — variants memoization** (`src/components/ui/ProjectGallery.tsx`): wrapped the `variants` object in `useMemo([prefersReduced])`. Previously recreated on every render, causing Framer Motion to see new object references and do unnecessary reconciliation work on the animation click path.
- **INP — stable handler references** (`src/components/ui/ProjectGallery.tsx`): `go` → `useCallback([count])`, `handlePointerDown` → `useCallback([])`, `handlePointerUp` → `useCallback([go])`. `count` is fixed for a given project so `go` is effectively never recreated; `handlePointerUp` inherits that stability. Left `jumpTo` un-memoized (dot-tap path, not the hot chevron path, and it needs `current` in its closure).
- **INP — dots transition** (`src/components/ui/ProjectGallery.tsx`): changed dots from `transition-all duration-250` to `transition-opacity duration-250`. Width still changes per click but instantly (single reflow, no ongoing layout animation). Previously `transition-all` included animated `width` changes — an explicit QUALITY.md violation ("Never animate layout properties").
- **Bug fix — card shadow transition** (`src/components/sections/Projects.tsx`): changed `transition-colors` → `transition`. Tailwind `transition-colors` excludes `box-shadow`, so the hover glow shadow was appearing instantly. Tailwind `transition` includes `box-shadow`, `opacity`, and `transform` in addition to color props.
**Files changed:**
- `src/components/sections/Story.tsx` — suppressHydrationWarning on two buttons
- `src/components/ui/ProjectGallery.tsx` — useMemo(variants), useCallback(go/handlers), transition-opacity on dots
- `src/components/sections/Projects.tsx` — transition-colors → transition
- `docs/engineering/PROGRESS.md` — this entry
- `docs/meta/CONTINUE.md` — updated
**Decisions:** No new ADR — all inline QUALITY.md compliance fixes.
**For next session:** Re-measure INP after deploy (Vercel / PageSpeed). If still >200ms, profile with Chrome DevTools Performance tab, filter by "Interaction" events to identify exact call stack. See CONTINUE.md.
