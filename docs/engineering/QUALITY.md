# QUALITY — Definition of Done

> Self-check before calling any task done. Adapted for Rangga Portfolio (web-app, no DB, 2026-06-13).

## Code Quality
- Strict TypeScript (`strict: true` in tsconfig), no implicit `any`.
- Lint + format pass before commit (ESLint + Prettier).
- One responsibility per file; functions do one thing.
- No dead code, no commented-out blocks, no `console.log` committed.
- No raw hex values or arbitrary spacing — use Tailwind + CSS custom property tokens.

## Definition of Done (per task)
- [ ] Code runs without TypeScript errors or ESLint warnings.
- [ ] Follows CONVENTIONS.md and the web-app preset rules (stacks/web-app.md).
- [ ] `PROGRESS.md` updated: what was done, files changed.
- [ ] `CONTINUE.md` updated: clear next step for the next session.
- [ ] Real decisions recorded in `DECISIONS.md` (new ADR if a non-trivial choice was made).
- [ ] No stray `TODO(handoff)` in code without a matching note in CONTINUE.md.
- [ ] (Any UI work) Passed the DESIGN_DNA.md self-check — all 7 questions answered.
- [ ] (Contact API change) Updated `/api/contact` contract documented in ARCHITECTURE.md.

## Portfolio-Specific Checks
- [ ] **Video performance:** Hero video is compressed (<5MB), has a poster image, lazy-loaded, and never blocks FCP.
- [ ] **Reduced motion:** Every Framer Motion animation has a `useReducedMotion()` gate — static final state shown when `true`.
- [ ] **Mobile layout:** Tested at 375px (iPhone SE) and 768px (tablet) breakpoints. Nav hamburger works.
- [ ] **Dark section contrast:** Text on dark backgrounds passes WCAG AA (≥4.5:1 for body, ≥3:1 for large text).
- [ ] **CTA reachability:** Contact section reachable from hero CTA in one click/scroll. CV download resolves.
- [ ] **Section IDs:** Each section has the correct `id` attribute matching its nav anchor link.
- [ ] **Semantic HTML:** `<main>`, `<nav>`, `<section>`, `<footer>` used correctly; each section has a heading.

## Performance Targets
- LCP < 2.5s on desktop (Lighthouse simulated throttling).
- Hero video never blocks FCP — poster image renders first via `poster` attribute.
- Framer Motion animated sections lazy-loaded with `next/dynamic({ ssr: false })` where needed.
- Animate `transform` and `opacity` only. Never animate `width`, `height`, `padding`, `margin`, or any layout property.
- No unnecessary re-renders; don't add memoization speculatively.

## Security Basics
- `RESEND_API_KEY` is server-only — never in client bundles, never committed to git.
- Contact form input validated and sanitized via Zod before passing to Resend.
- No other secrets in this project.

## Docs Sync
Keep docs current with code changes:
- New feature or scope change → `prd/FEATURES.md`, `prd/SCOPE.md`.
- New component or folder → `docs/engineering/ARCHITECTURE.md`.
- New architectural choice → `docs/engineering/DECISIONS.md`.
- UI direction change → `docs/design/DESIGN_DNA.md`.
