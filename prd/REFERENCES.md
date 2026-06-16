# COLLIDER STYLE SPEC (detailed) — append to REFERENCES.md

> Detailed breakdown of drinkcollider.com structure & visual language, mapped to
> this portfolio. The agent should follow this closely when building/refining UI.

## Core principle (MOST IMPORTANT — likely the current miss)
Collider is **mostly LIGHT sections with 2–3 DARK sections as dramatic accents**.
It is NOT a dark site. The drama comes from CONTRAST: clean light sections, then a
sudden full-black section with white iconography. If everything is dark, the effect
is lost. Default surface = light/clean; dark = deliberate punctuation.

## Visual language
- **Type:** large, confident, tight headlines. One sharp claim per section. Generous size jump between heading and body.
- **Icons:** simple, single-color line/solid icons. White icons on dark sections, dark on light.
- **Motion:** video backgrounds + subtle entrance animation. Premium, never flashy.
- **Numbers:** big bold stats/claims used as visual anchors (e.g. "Sold every 30 seconds").
- **Spacing:** lots of breathing room. Sections are tall, content centered, never cramped.
- **Social proof everywhere:** review counts, "as seen in" logos, verified badges.

## Section-by-section → portfolio mapping

### 1. Hero (light or video, bold)
Collider: video bg → huge headline → 1 support line → 3 icon-benefits in a row → single CTA → review count.
**Portfolio:** hero video/motion bg → "Rangga Hariwijaya" + one-line positioning ("Fullstack engineer, ML practitioner & software founder") → 3 quick stat/skill chips in a row (e.g. "10+ projects shipped" · "Fullstack + ML" · "Founder @ TymiY") → primary CTA "View my work" + secondary "Get in touch".

### 2. "As seen in" → "Tech I work with" OR "Featured at"
Collider: grayscale media logos.
**Portfolio:** a slim strip of tech logos (React, Next, Python, etc.) OR institutions (BINUS, any hackathon/award). Grayscale, understated.

### 3. DARK accent section → Skill Pillars
Collider: full-black "out of this world" + 6-icon feature grid, white icons.
**Portfolio:** ONE dramatic dark section for the 3 skill pillars (Fullstack / ML / Founder), white icons, each: icon + bold title + one sentence. This is THE dark moment — make it count.

### 4. Stats → Impact numbers
Collider: big "%" and "+" stats.
**Portfolio:** big bold numbers — projects shipped, GitHub repos, model accuracy (e.g. "0.9X F1"), users/orders on TymiY if any. Few, large, confident.

### 5. "Us vs Them" → optional, skip or repurpose
Could become a small "what I bring" comparison, but optional. Don't force it.

### 6. Reviews → Testimonials (Phase 2)
Collider: grid of verified reviews.
**Portfolio:** quotes from teammates/professors if available. Defer if no content yet.

### 7. "The Big Bang Moment" → My Story (PRIORITY)
Collider: founder narrative — title + bold opening line + 3–4 personal paragraphs + CTA.
**Portfolio:** my origin story. Structure:
- Section title (e.g. "How I got here")
- One bold opening line (the hook)
- 3–4 short paragraphs: where I started → the turning point → what I build now → where I'm going
- CTA (view work / contact)
This is emotional and first-person. Light surface, generous spacing, large readable type.

### 8. Projects (portfolio-specific, Collider has product cards)
Collider: product cards w/ rating + price.
**Portfolio:** featured project cards — each: thumbnail/screenshot, title, role, one-line impact, tech tags, links (repo/live). TymiY first.

### 9. Contact + Footer
Strong closing CTA, social links, CV download.

## Concrete fixes to request from the agent
1. **Rebalance light/dark:** make most sections light/clean; keep 1–2 dark dramatic sections (pillars + maybe a CTA band). Don't make the whole site dark.
2. **Add the stat chips in hero** and a big-numbers section.
3. **Make the Story section prominent** — it's the emotional core, like Collider's founder story.
4. **Increase type scale** on headlines; add breathing room between sections.
5. **Wire a real modern font** (e.g. a strong geometric sans) — not default.
6. Until real assets exist, use **tasteful placeholders**: abstract motion/gradient mesh video for hero (free sources below), solid-color blocks for project thumbnails with the project name.

## Free placeholder assets (until real ones)
- Video/motion bg: Pexels Videos, Coverr, Mixkit (free abstract/tech loops)
- Icons: lucide-react (already in stack)
- Fonts: Google Fonts — e.g. "Space Grotesk", "Sora", "Inter" for body
- Project thumbnails: solid brand-color blocks + project title until screenshots ready
```

# AESTHETIC SPEC — "Soft Mesh / Editorial Luminous" (Leonard-inspired)
 
> FINAL design direction for this portfolio. Append to REFERENCES.md and treat as
> authoritative for all UI work. This SUPERSEDES the earlier dark-palette notes and
> any "mostly light Collider" notes — the look is a soft, luminous gradient-mesh.
 
## The vibe in one line
Premium, editorial, luminous. A soft out-of-focus gradient-mesh background in muted
tones, with elegant serif display type and thin clean UI elements floating on top.
Sophisticated and calm — NOT dark, NOT cyber, NOT a flat solid background.
 
## Why this is distinctive (not generic)
A flat cream/beige background is the generic "AI look" and is forbidden. This is the
opposite: a MULTI-STOP gradient mesh that blends cool grey-violet into warm peach,
soft as fog, subtly animated. Executed right (muted + smooth + motion) it reads as
designed and expensive. The line between "premium" and "generic" here is execution:
must be muted, must be smooth, must move slightly. Never a static flat tint.
 
## Color palette
 
### Background mesh (the hero — this is the signature)
A smooth multi-point gradient mesh blending these stops. No hard edges — everything
melts together like soft-focus fog:
- Cool base:      `#A8A4B8` (muted grey-violet) — dominant
- Cool deep:      `#8E8AA0` (slightly deeper grey-violet) — for depth in corners
- Warm glow:      `#E8C4A0` (soft peach) — one warm corner (e.g. lower-left), like Leonard
- Warm accent:    `#E09B7D` (muted coral/terracotta) — the warm "heat" core inside the peach
- Light lift:     `#D6D2DE` (pale lavender-grey) — for the bright areas
Distribution: cool grey-violet dominates; ONE warm peach→coral bloom in a corner;
pale lift in the opposite area. Soft, organic, asymmetric. Think colored smoke.
### Foreground / UI tokens
- Primary text on mesh:   `#FAF9FB` (near-white, soft) — for big display type
- Secondary text:         `#FFFFFF` at ~70% opacity — for sublabels/nav
- Dark text (on light areas / cards): `#2A2730` (near-black violet-grey)
- Card / container surface: `rgba(255,255,255,0.10)` with backdrop-blur (frosted glass)
- Card border:            `rgba(255,255,255,0.18)` (thin, 0.5–1px)
- CTA accent:             `#D06A4C` (burnt terracotta) — ties to the mesh's warm core;
                          use sparingly for the primary action only.
- Thin line / divider:    `rgba(255,255,255,0.25)`
## Typography
- **Display headings: an elegant SERIF.** This is half the Leonard look. Wide letter-
  spacing on big words (like "KNOWLEDGE 05"). Suggestions: "Cormorant Garamond",
  "Playfair Display", or "Fraunces" (Google Fonts). Large, light weight, airy.
- **Body / UI: a clean SANS.** "Inter" or "Space Grotesk". Small, understated.
- Mix is intentional: grand serif headlines + quiet sans labels. High contrast in
  type personality = editorial feel.
- Letter-spacing: generous on hero words. Sentence/upper mix like Leonard's
  "KNOWLEDGE 05" + small "UNLOCKED" beneath.
## Interactivity & effects (the "many effects, interactive" ask)
1. **Animated mesh** — the gradient slowly drifts/morphs on its own (slow, ~20–40s
   loop), AND reacts subtly to mouse movement (the warm bloom shifts toward cursor).
   Implement with animated CSS gradients, or a canvas/WebGL mesh, or a library.
2. **Scroll reveals** — text and sections fade + slide up gently on scroll
   (Framer Motion). Calm easing, not bouncy.
3. **Hover effects** — cards lift slightly + border brightens + subtle glow; buttons
   get a soft warm glow on hover. Tasteful, not neon.
4. **Smooth scroll** — use a smooth-scroll feel (e.g. Lenis) so the whole page glides.
5. **Thin geometric accents** — like Leonard's faint circle + square outline behind
   the hero. Add subtle thin-line geometry (circles, frames) as decoration, very low
   opacity.
6. **Frosted glass cards** — project/skill cards are semi-transparent with backdrop-
   blur, so the mesh glows through them. This is key to the premium feel.
## Layout notes
- Hero: centered grand serif headline over the mesh, small sublabel beneath, minimal
  nav (logo center or left, hamburger/links right), thin side labels (like Leonard's
  vertical "Study cases" text) optional.
- Keep it airy — lots of negative space. The mesh does the visual work; don't crowd it.
- Sections below can keep the mesh faintly (lighter, more blurred) for continuity, or
  shift to near-solid pale lavender-grey `#EDEBF0` for reading-heavy sections (story),
  then return to richer mesh for hero/CTA. Maintain the luminous family throughout.
- Accessibility: ensure text contrast stays AA on the mesh — near-white text on the
  muted mid-tone mesh works; darken/overlay locally behind text if a spot is too light.
- `prefers-reduced-motion`: freeze the mesh to a static (still gorgeous) gradient and
  disable scroll/hover motion.

# FEATURE SPEC — Hero Portrait Card with Scroll-Rotate

> Add-on to the "Soft Mesh / Editorial Luminous" aesthetic. Describes the hero
> portrait photo card and its scroll-driven motion.

## The asset
A black-and-white pencil-sketch portrait of the owner (monochrome line art).
Placed at `public/portrait.png`. The sketch's monochrome look is intentional —
it contrasts beautifully against the colored gradient mesh.

## Where it goes
Featured on the first page (hero) as a card. The portrait is a key visual element.

## The look
- **Frosted glass card** holding the portrait: semi-transparent white surface
  (`rgba(255,255,255,0.10)`) with `backdrop-filter: blur(...)`, thin bright border
  (`rgba(255,255,255,0.18)`), generous radius. The colored mesh glows through behind
  it, making the B&W sketch pop.
- In the hero the card starts **relatively small / contained** — the grand serif
  headline still leads. Portrait sits as an elegant companion element (offset to one
  side in a two-column layout at `lg+`; stacked below on mobile). Airy, lots of
  negative space.

## The scroll motion
As the user scrolls from the hero into the next section, the portrait card:
1. **Rotates in 3D** — smooth, gentle rotation on the Y axis and a slight X tilt,
   like the card is turning on its axis. ~25–35° turn driven by scroll progress.
   Subtle perspective (`perspective: 1000px` on wrapper).
2. **Scales up** — grows slightly (~1.07×) as it rotates, becoming more prominent.
3. **Parallax** — moves at a slightly different rate (y offset) for depth.
Tied to scroll progress via Framer Motion `useScroll` + `useTransform`.
Motion feels smooth and editorial — never jerky or fast.

## Implementation decisions (as built)
- `useScroll({ target: sectionRef, offset: ["start start", "end start"] })` tracks
  hero section scroll progress 0→1.
- `rotateY`: [0, 0.75] → [0°, 28°]; `rotateX`: [0, 0.75] → [0°, 8°]
- `scale`: [0, 0.5] → [1, 1.07]; `y`: [0, 1] → [0, -48px]
- `boxShadow` animates from a faint warm glow to a richer terracotta lift shadow.
- `prefers-reduced-motion`: all transforms frozen at initial values (static card).
- `onError` fallback on `<Image>`: shows a styled placeholder "R" monogram until
  `public/portrait.png` is placed.
- Mobile: same values but card is narrower (`w-52 sm:w-60 lg:w-64 xl:w-72`);
  reduced visual weight makes the 3D less intrusive.

# FEATURE SPEC — Interactive Project Cards (hover-scale + image gallery)

> Upgrade the project cards from solid color blocks to real image galleries.
> Part of the "Soft Mesh / Editorial Luminous" aesthetic.

## Asset structure
Images live in `public/projects/<slug>/` numbered sequentially (1.png, 2.png, …).
Count per project is driven by the `images` array in `src/data/projects.ts` — add/remove
images by editing that array and dropping/removing files in the folder.

## Current image counts (as of 2026-06-14)
- `tymiy` → 14 images (`/projects/tymiy/1.png` … `14.png`)
- `fake-job` → 3 images (`/projects/fake-job/1.png` … `3.png`)
- `emotionsense` → 0 images (colour fallback until screenshots added)
- `stock-forecasting` → 0 images (colour fallback until screenshots added)

## Behaviors implemented
1. **Hover scale** — `motion.article` with `whileHover={{ scale: 1.04 }}` + Tailwind border/shadow lift.
   Skipped when `useReducedMotion()` returns true.
2. **Gallery** — `src/components/ui/ProjectGallery.tsx`:
   - 16/9 `aspect-ratio` container, `object-fit cover`, `position: relative`.
   - `AnimatePresence` slide/fade (x ±48px + opacity 0→1) — instant when reduced-motion.
   - Left/right frosted arrow buttons (appear on `group-hover/gallery`, `backdrop-blur-sm`).
   - Swipe via `onPointerDown`/`onPointerUp` on the container div (threshold 40px).
   - Dot indicator row — active dot is wider (w-4); adapts to image count.
   - Arrows and dots hidden automatically when project has only 1 image.
3. **Independent state** — each card owns its own `current` index via `useState`.
4. **Fallback** — if `images` is empty, renders the original gradient colour block.

## Key files
- `src/components/ui/ProjectGallery.tsx` — gallery component
- `src/components/sections/Projects.tsx` — card with whileHover, passes images + fallback colors
- `src/data/projects.ts` — `images` arrays per project
- `src/types/index.ts` — `images?: string[]` added to `ProjectItem`
---

## FEATURE SPEC — Interactive Project Cards (hover-scale + image gallery)

> Implemented 2026-06-14. Part of the "Soft Mesh / Editorial Luminous" aesthetic.

### Asset structure
Images live in `public/projects/<slug>/` numbered sequentially (1.png, 2.png, …).
The count per project is driven by the `images` array in `src/data/projects.ts`.
To change image count: edit `images` in `projects.ts` + drop/remove files from the folder.

Current state:
- `tymiy` — 14 images
- `fake-job` — 3 images
- `emotionsense` — 0 (colour fallback until screenshots added)
- `stock-forecasting` — 0 (colour fallback until screenshots added)

### Behaviors implemented
1. **Hover scale** — `whileHover={{ scale: 1.04 }}` on `motion.article`, 250 ms ease.
   Disabled when `useReducedMotion()` is true. CSS border/shadow hover active regardless.
2. **Image gallery** — `<ProjectGallery>` at `src/components/ui/ProjectGallery.tsx`:
   - 16/9 aspect-ratio container, `object-fit cover`, `rounded-xl overflow-hidden`
   - `AnimatePresence` slide/fade (48 px travel, 300 ms)
   - Left/right frosted arrow buttons (appear on `group-hover/gallery`)
   - Swipe via `onPointerDown`/`onPointerUp` (>40 px threshold)
   - Dot indicator — pill shape, active dot wider, adapts to image count
   - Arrows + dots hidden automatically when `images.length === 1`
   - Colour-gradient fallback when `images` is empty
   - `loading="lazy"` on `<Image>`, `sizes="(max-width: 768px) 100vw, 50vw"`
3. **Reduced motion** — slide transitions instant (x offset zeroed), hover scale skipped.
4. **Per-card independence** — each `ProjectCard` owns its own `current` index state.

### Key files
- `src/components/ui/ProjectGallery.tsx` — gallery component
- `src/components/sections/Projects.tsx` — card with whileHover, renders ProjectGallery
- `src/data/projects.ts` — `images` array per project
