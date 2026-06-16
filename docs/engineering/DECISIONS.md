# DECISIONS — Architecture Decision Records

> Why each non-trivial choice was made. Critical for handoff: the next AI sees the
> reasoning without re-litigating it. Newest at the bottom (numbers go up).
> Never delete an ADR — supersede it with a new one if reversed.

---

## ADR-001: Next.js 15 App Router (not Pages Router)
- Date: 2026-06-13
- Status: Accepted
- Context: Need a fullstack React framework with SSR, SEO support, and an API route for the contact form.
- Decision: Next.js 15 with App Router.
- Rationale: Official direction from Vercel; Server Components + server actions reduce boilerplate; Vercel deployment is seamless; App Router gives layout-level metadata for SEO.
- Alternatives: Pages Router (legacy API, no Server Components), Remix (smaller ecosystem, less Vercel-native), plain Vite SPA (no SSR, worse SEO).
- Consequences: (+) Server Components keep client bundle small; SEO-friendly by default. (−) Some libraries lag on Server Components — verify before adding a new dep.

## ADR-002: No database — static content + Resend for contact
- Date: 2026-06-13
- Status: Accepted
- Context: PRD §8 notes "a database is likely unnecessary" for a portfolio. All content is authored, not user-generated.
- Decision: All content (projects, stack) lives in typed `src/data/` files. No Supabase or any database.
- Rationale: Simpler architecture, zero RLS to manage, no DB cold-start latency, no extra env secrets. Adding a project means editing a typed TS array — trivial for a solo author.
- Alternatives: Supabase (overkill — no multi-user needs, no real-time), Contentful or similar headless CMS (adds cost and complexity for a single author).
- Consequences: (+) Zero operational overhead; trivial Vercel deployment. (−) Content edits require a code push (acceptable for a personal portfolio updated infrequently).

## ADR-003: Resend for contact form (not Formspree, not mailto)
- Date: 2026-06-13
- Status: Accepted
- Context: PRD open question: Resend vs Formspree vs simple mailto link.
- Decision: Resend via a Next.js API route (`/api/contact`).
- Rationale: A real API route gives full control over validation (Zod), response UX (success/error states), and rate limiting later. Resend has a generous free tier, excellent DX, and works cleanly in Vercel serverless functions. Formspree redirects away from the page (poor UX). Mailto opens the OS mail client, which many users find disruptive.
- Alternatives: Formspree (simpler setup, loses UX control), mailto (worst UX), Nodemailer + SMTP (more complexity, no free tier equivalent).
- Consequences: (+) Full UX control; clean success/error feedback. (−) Requires `RESEND_API_KEY` env var configured in Vercel dashboard before the form works in production.

## ADR-004: Framer Motion for animation
- Date: 2026-06-13
- Status: Accepted
- Context: PRD and REFERENCES.md require a "motion-driven, alive" feel with scroll-triggered entrance animations and a premium video hero.
- Decision: Framer Motion for all scroll-triggered and entrance animations.
- Rationale: Best-in-class React animation library; declarative `variants` API; built-in `useReducedMotion` hook; `whileInView` handles scroll triggers cleanly; well-maintained and widely adopted.
- Alternatives: CSS transitions/animations only (cannot handle scroll triggers declaratively), GSAP (heavier, imperative API, harder to colocate with JSX), auto-animate (too limited for the required complexity).
- Consequences: (+) Declarative, composable; reduced-motion is a first-class concern. (−) Adds ~45kB gzipped — mitigate by lazy-loading animated sections with `next/dynamic`.

## ADR-005: Dark-first aesthetic, no light mode in v1
- Date: 2026-06-13
- Status: **Superseded by ADR-006**
- Context: PRD §9 and REFERENCES.md require a "bold, premium, cosmic" vibe inspired by drinkcollider.com. PRD open question: commit to dark or add light mode?
- Decision: Dark-first (deep charcoal/near-black base — approximately `#0a0a0a`), with intentional light-surface sections for contrast rhythm (e.g. Story section on off-white). No light mode toggle in v1.
- Rationale: The Collider reference and the "bold, cosmic, alive" vibe require a dark base. A full dark-first design with light accent sections creates the premium contrast that a light-first site cannot. Light mode adds significant CSS overhead and design decisions with no clear v1 user need. Deferred to Phase 2 if ever needed.
- Alternatives: Light-first (contradicts the reference and vibe), fully dark every section (loses contrast rhythm, hard to read long copy sections), dark/light toggle (deferred — Phase 2 backlog).
- Consequences: (+) Stronger, distinctive visual identity; matches reference exactly. (−) Contrast must be carefully managed — always verify WCAG AA on dark sections.

## ADR-006: Soft Luminous Gradient-Mesh aesthetic (supersedes ADR-005)
- Date: 2026-06-14
- Status: Accepted
- Context: The Collider-inspired dark-first direction (ADR-005) was implemented but the owner requested a different visual direction: "Soft Mesh / Editorial Luminous" (see the dedicated spec block appended to `prd/REFERENCES.md`). This direction intentionally deviates from the earlier dark-first and "no warm backgrounds" rules because it is a designed multi-stop gradient mesh, not a flat warm tint.
- Decision: Replace the dark-first (`#0a0a0a`) base with a **soft luminous gradient-mesh** aesthetic:
  - **Background**: A fixed multi-stop radial gradient mesh (cool grey-violet `#A8A4B8` dominant, warm peach→coral bloom in lower-left `#E8C4A0`/`#E09B7D`, pale lavender lift upper-right `#D6D2DE`). Implemented as a fixed-position div in `layout.tsx` so the mesh persists behind all transparent sections.
  - **Typography**: Elegant serif display (`Fraunces`, Google Fonts) for big headlines with wide letter-spacing; Space Grotesk sans for body/UI. Mix is intentional.
  - **Cards & components**: Frosted glass — `rgba(255,255,255,0.10)` background + `backdrop-blur-md` border `rgba(255,255,255,0.18)`. The mesh glows through.
  - **Motion**: Mesh drifts autonomously (CSS keyframes 28–40 s loops). Hero warm bloom reacts to mouse position (Framer Motion `useSpring`). Scroll-reveal with Framer Motion `useInView`. `prefers-reduced-motion` freezes all mesh/scroll animation.
  - **Sections**: Transparent mesh sections (Hero, Pillars, Projects, Contact) alternate with pale lavender-grey reading surfaces `#EDEBF0` (TechStrip, Numbers, Story, Stack).
  - **Accent**: Burnt terracotta `#D06A4C`, used **sparingly** — primary CTA button and Story CTA only.
- Rationale: Flat dark (`#0a0a0a`) bases are increasingly generic. A muted, multi-stop, animated mesh reads as crafted and premium when executed correctly (muted + smooth + moving). The editorial serif / clean sans mix and frosted glass cards reinforce the "expensive" feel. Keeping the warm tones in a multi-stop gradient (not a flat tint) avoids the forbidden "warm cream background" AI-generic look.
- Alternatives: Keep dark-first (rejected by owner preference), full-light editorial (too common for portfolio sites), fixed-palette flat gradient (less premium than multi-stop mesh).
- Consequences: (+) Distinctive, premium, animated visual identity. (−) Fixed mesh div adds a rendering layer — test on mobile for performance. Frosted-glass cards require `backdrop-filter` support (all modern browsers, graceful degradation if unsupported). Fraunces adds a ~60 kB network weight (mitigated by `display: swap` and next/font prefetch).
