# CONTINUE

> **AI agent: read this FIRST every session.** This is the handoff point between
> sessions and between different AIs. Update it before you stop.
>
> Write as if the next AI knows nothing about this session. Chat history does NOT
> carry over — only this file does. Name files, functions, lines explicitly.

---

## Status
`BUILDING — LastBite project added, landscape gallery with object-contain, build passing`

## What Was Done This Session
Five sessions of work:
1. Full visual direction change to **Soft Luminous Gradient-Mesh** aesthetic (see ADR-006).
2. Hero portrait card with scroll-driven 3D rotation added.
3. Project cards upgraded: solid colour thumbnail → image gallery with navigation + hover-scale.
4. Hydration error fixed; INP optimised (variants memoization, stable handlers, layout-safe dot transition).
5. EmotionSense replaced with LastBite (food rescue React Native app). Gallery uses `imageMode: "contain"` + dark letterbox because images are wide composite screenshots (2.0–2.2:1) — `object-cover` would clip 19% off each side.

### Design direction (key decisions — see ADR-006 in DECISIONS.md)
- Previous: dark near-black base, cool electric blue accent, single typeface (Space Grotesk).
- Current: luminous gradient-mesh base, burnt terracotta accent (`#D06A4C`), dual typeface (Fraunces serif display + Space Grotesk sans body).

### Architecture of the mesh
The mesh is a **fixed-position div in `src/app/layout.tsx`** (z-index -10, pointer-events none).
It consists of 5 layered radial-gradient divs:
1. Solid `#A8A4B8` base (cool grey-violet)
2. Deep cool radial — lower-right
3. Pale lavender lift `#D6D2DE` — upper-right (animates via `coolDrift` keyframe)
4. Warm peach bloom `#E8C4A0` — lower-left (animates via `warmBloom` keyframe, 32 s)
5. Warm coral core `#E09B7D` — inside the peach bloom (animates via `warmBloom` reversed, 28 s)

`prefers-reduced-motion` freezes all `.mesh-animate` elements via CSS media query.

### Section backgrounds
| Section   | File                          | Background            | Notes |
|-----------|-------------------------------|-----------------------|-------|
| Hero      | `sections/Hero.tsx`           | transparent           | Shows fixed mesh + own animated overlay + mouse-reactive bloom |
| TechStrip | `sections/TechStrip.tsx`      | `#EDEBF0` (reading)   | |
| Pillars   | `sections/Pillars.tsx`        | transparent           | Frosted glass cards |
| Numbers   | `sections/Numbers.tsx`        | `#EDEBF0` (reading)   | Fraunces display numbers |
| Story     | `sections/Story.tsx`          | `#EDEBF0` (reading)   | Terracotta CTA button |
| Projects  | `sections/Projects.tsx`       | transparent           | Frosted glass cards |
| Stack     | `sections/Stack.tsx`          | `#EDEBF0` (reading)   | |
| Contact   | `sections/Contact.tsx`        | transparent + overlay | rgba(42,39,48,0.30) dark overlay for form legibility |

### Font change
Added **Fraunces** (Google Fonts, `--font-display` CSS var) for display serif headlines.
Space Grotesk stays for body (`--font-sans`).
Tailwind `font-display` class added in `tailwind.config.ts`.
Both fonts wired in `src/app/layout.tsx`.

### Token changes in globals.css
All previous tokens replaced. Key new tokens:
- `--color-accent: #D06A4C` (terracotta, was `#3b82f6`)
- `--color-text-primary: #FAF9FB` (near-white on mesh)
- `--color-reading: #EDEBF0` (pale lavender-grey for reading sections)
- `--color-card: rgba(255,255,255,0.10)` / `--color-card-border: rgba(255,255,255,0.18)` (frosted glass)
- Legacy aliases maintained: `--color-bg: transparent`, `--color-bg-light: var(--color-reading)` etc.

### Mouse-reactive bloom in Hero
`src/components/sections/Hero.tsx` uses:
- `useMotionValue` + `useSpring` (stiffness 38, damping 22) for cursor-following
- `useTransform` maps spring values to CSS `left`/`top` percentage strings
- A `motion.div` with 62%×56% radial gradient + `blur(52px)` follows the cursor
- `useReducedMotion` disables the `pointermove` listener when user prefers no motion

### Portrait card with scroll-driven 3D (added this session)
`src/components/sections/Hero.tsx` — hero is now a two-column grid at `lg+`:
- **Left**: eyebrow, h1, subheadline, CTAs, chips
- **Right**: frosted glass portrait card (`w-52 sm:w-60 lg:w-64 xl:w-72`)

**Portrait image**: `public/portrait.png` — B&W pencil sketch. NOT YET PLACED. Card shows "R" monogram placeholder (`onError` fallback via `useState(imgError)`).

**Scroll animation** via `useScroll({ target: sectionRef, offset: ["start start", "end start"] })`:
- `cardRotateY`: [0→0.75 scroll] → [0°→28°]
- `cardRotateX`: [0→0.75 scroll] → [0°→8°]
- `cardScale`:   [0→0.50 scroll] → [1→1.07]
- `cardY`:       [0→1.00 scroll] → [0→-48px] (parallax)
- `cardShadow`:  [0→0.50 scroll] → faint terracotta glow → richer terracotta lift shadow
- `prefersReduced`: all motion values frozen at static initial positions
- Perspective wrapper: `<div style={{ perspective: 1000 }}>` parent of the `motion.div`

### Geometric accents in Hero
Two SVGs in Hero.tsx (z-0, `aria-hidden="true"`):
- Concentric circles (260×260), top-right, `opacity-[0.11]`
- Nested rectangles (155×155), bottom-left, `opacity-[0.07]`

### Nav colour adaptation
`src/components/layout/Nav.tsx`: text colours shift with `scrolled` state.
- Not scrolled (hero visible): near-white text, `bg-white/8 backdrop-blur-sm`
- Scrolled: dark `#2A2730` text, `bg-white/88 backdrop-blur-md`
Logo uses `font-display font-light` for the Fraunces serif feel.

### Docs updated
- `docs/engineering/DECISIONS.md`: ADR-005 marked superseded, ADR-006 added
- `docs/design/DESIGN_DNA.md`: Portfolio override section fully rewritten for luminous mesh

## Next Steps
1. **Drop real assets** (blockers for production quality):
   - **`public/portrait.png`** — B&W pencil sketch portrait (HIGHEST PRIORITY — hero card shows placeholder until this is placed)
   - `public/projects/stock-forecast/1.png`, `2.png`, … — add to `images` array in `src/data/projects.ts` when ready (LastBite and fake-job already have images)
   - `public/cv/rangga-cv.pdf`
   - `public/og/og-image.png`
2. **Add RESEND_API_KEY** to `.env.local` for contact form e2e testing.
3. **Add LinkedIn** — update `SOCIALS` in `src/components/sections/Contact.tsx`.
4. **Add OG metadata** to `layout.tsx` once `public/og/og-image.png` exists.
5. **Deploy to Vercel** — connect repo, set `RESEND_API_KEY` env var in dashboard.
6. **Re-measure INP after deploy** — current optimisations (variants memoization, stable callbacks, layout-safe dots) should reduce it below 200ms. If still high, profile with Chrome DevTools → Performance → filter "Interaction" events to locate the exact bottleneck call stack.
7. **Optional polish:**
   - Footer with copyright + name
   - Favicon

## Blockers / Notes
- `public/video/hero.mp4` → hero shows animated CSS mesh until dropped in (intentional graceful fallback — no blank screen)
- `RESEND_API_KEY` must be in `.env.local` before contact form works end-to-end
- LinkedIn URL unknown — add to `SOCIALS` array in Contact.tsx when available
- `backdrop-filter` (frosted glass) is not supported in very old browsers — acceptable graceful degradation (cards just look slightly more opaque)

## Critical Context (don't lose this)
- **Stack:** Next.js 16 App Router, TypeScript strict, Tailwind CSS v3, Fraunces + Space Grotesk (Google Fonts), Framer Motion v12, Resend, lucide-react, Zod. **NO Supabase. NO database.**
- **Content:** All in `src/data/projects.ts` and `src/data/stack.ts`.
- **Design:** Soft Luminous Gradient-Mesh — transparent mesh sections alternate with `#EDEBF0` reading surfaces. Frosted glass cards. Terracotta `#D06A4C` CTA only. See `prd/REFERENCES.md` spec block and ADR-006 in DECISIONS.md.
- **API:** Only one: `POST /api/contact` → Resend. Server-only.
- **ADRs 001–006** in `docs/engineering/DECISIONS.md`.
- **DESIGN_DNA self-check** (9 questions in `docs/design/DESIGN_DNA.md`) required before marking any UI task done.
