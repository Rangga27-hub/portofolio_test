# FEATURES

> Concrete feature modules, each tagged with a priority. This bridges PRD → tasks.
> The agent turns these into the build map in `docs/engineering/PROGRESS.md`.

**Priority tags:**
- `P0` — must exist for the product to function (MVP core)
- `P1` — important, right after MVP
- `P2` — nice to have / later

---

### 1. Nav `P0`
Persistent top navigation, visible on every scroll position.
- Logo / name link that scrolls back to hero `P0`
- Section anchor links (Hero, Story, Pillars, Projects, Stack, Contact) `P0`
- Scroll-aware active state with `aria-current` `P0`
- Mobile hamburger / responsive collapse `P0`
- Subtle background blur / fill on scroll `P1`

### 2. Hero Section `P0`
First viewport — bold, motion-driven, instant positioning.
- Video/motion background with poster fallback `P0`
- `prefers-reduced-motion` static fallback (no video) `P0`
- Name + one-line positioning headline (large type) `P0`
- Primary CTA ("View My Work") + secondary CTA ("Get in Touch") `P0`
- Entrance animation: headline + CTA fade-up on load `P1`

### 3. Personal Story Section `P0`
Short narrative arc: origin → turning point → what I build now.
- Emotional, first-person copy in an open-band layout (no card) `P0`
- Light-surface section for contrast against dark base `P0`
- Scroll-triggered entrance animation `P1`

### 4. Skill Pillars Section `P0`
Three equal-weight pillars: Fullstack Engineering · ML · Software Founder.
- Icon + bold claim + one-sentence supporting detail per pillar `P0`
- Open layout — no cards, no boxes `P0`
- Scroll-triggered staggered entrance `P1`

### 5. Featured Projects Section `P0`
Curated project showcases, strongest first.
- TymiY / restomenu (founder + fullstack, SaaS) `P0`
- Fake Job Posting Detection (ML + React + FastAPI, Deployment Lead) `P0`
- EmotionSense (LSTM emotion detection, Flask) `P0`
- Stock Forecasting Engine (SARIMA + XGBoost + GRU ensemble) `P0`
- Each project: title, role, problem statement, stack chips, outcome/metric, repo link, live link `P0`
- Data driven by `src/data/projects.ts` typed array — no layout edits to add a project `P0`
- Scroll-triggered entrance per card `P1`

### 6. Tech Stack Section `P0`
Visual, scannable overview of tools and technologies.
- Icon/logo + label per technology `P0`
- Grouped by category (Web, ML/Data, Tools) `P1`
- Scroll-triggered entrance `P1`

### 7. Contact / CTA Section `P0`
Clear closing action — convert interest into a message or CV download.
- Contact form: name, email, message → `POST /api/contact` → Resend `P0`
- Zod validation on client + API route `P0`
- Form states: idle · submitting · success · error `P0`
- Social links: GitHub (Rangga27-hub), LinkedIn, email `P0`
- CV download button (PDF from `public/cv/`) `P0`

### 8. SEO & Open Graph `P1`
Proper metadata so shared links preview well.
- `<title>` and `<meta description>` in root layout `P1`
- Open Graph image (`public/og/og-image.png`) `P1`
- Canonical URL `P1`

### 9. Performance & Accessibility `P0/P1`
Non-functional requirements treated as first-class features.
- `prefers-reduced-motion` respected for every animation `P0`
- Semantic HTML throughout (`<section>`, `<nav>`, `<main>`, `<footer>`) `P0`
- Keyboard navigable; visible focus rings `P0`
- Sufficient contrast on dark sections (WCAG AA) `P0`
- LCP < 2.5s; hero video compressed + lazy-loaded + poster first `P1`
- Lighthouse audit pass `P1`

### 10. All Projects Page `P2`
Separate route listing every project beyond the four featured ones.
- `/projects` route `P2`
- Filterable by tag (Web, ML, Founder) `P2`
- Links back to homepage `P2`
