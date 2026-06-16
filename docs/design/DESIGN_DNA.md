# Design DNA

> Read before ANY UI work. Short on purpose. Detailed rules → `docs/engineering/FRONTEND.md`.
> Product-specific direction comes from `prd/REFERENCES.md`.
>
> The goal: UI that looks **professionally designed and human-made**, never AI-generic.
> If it could be from any AI demo site, it's not done.

---

## Portfolio-Specific Direction (read first — overrides general rules below)

**ADR-006** defines the final aesthetic: **Soft Luminous Gradient-Mesh**. Read the full spec in `prd/REFERENCES.md` (the "Soft Mesh / Editorial Luminous" block) and ADR-006 in `docs/engineering/DECISIONS.md`.

### The look in one line
Premium, editorial, luminous. A soft out-of-focus gradient-mesh background in muted cool grey-violet with one warm peach→terracotta bloom, elegant serif display type, and thin frosted glass elements floating over it.

### Surface
- **Base surface**: A fixed luminous gradient-mesh (see `src/app/layout.tsx` mesh div), NOT a flat dark or flat light. Dominant cool `#A8A4B8` (grey-violet), one warm bloom lower-left `#E8C4A0`→`#E09B7D`, pale lift upper-right `#D6D2DE`.
- **Mesh sections** (Hero, Pillars, Projects, Contact): `background: transparent` — the fixed mesh shows through.
- **Reading sections** (TechStrip, Numbers, Story, Stack): `background-color: #EDEBF0` (pale lavender-grey) — covers the mesh for long-copy legibility.
- The previous "deep near-black `#0a0a0a`" base is **retired** (superseded by ADR-006).

### Typography
- **Display headlines**: `font-display` (Fraunces, loaded via `--font-display` CSS var). Light weight (300), generous letter-spacing (`tracking-[0.02em]` to `tracking-[0.04em]`), large size. This is half the premium feel.
- **Body / UI**: `font-sans` (Space Grotesk, `--font-sans`). Small, understated, functional.
- Wire the font via the Tailwind `font-display` / `font-sans` classes — never use browser default serif.
- Max headline weight: 400 (normal) for display headings. Body: 400/600 only.

### Accent color
- **One accent: `#D06A4C` (burnt terracotta)** — ties visually to the mesh's warm coral core.
- Use **sparingly**: primary CTA button only, and the Story section secondary CTA. Do NOT use on icon accents, eyebrow labels, or borders — those use white at opacity or the reading-section muted tones.
- Previous "cool electric blue `#3b82f6`" accent is retired.

### Cards & components
- **Frosted glass**: `bg-[var(--color-card)]` (`rgba(255,255,255,0.10)`) + `backdrop-blur-md` + `border border-[var(--color-card-border)]` (`rgba(255,255,255,0.18)`).
- On hover: border brightens to `white/28–30`, background to `white/14–15`, soft warm glow shadow `rgba(232,196,160,0.12–0.15)`.
- Do NOT put opaque white cards on mesh sections — they kill the "mesh glows through" effect.

### Motion
- Mesh drifts autonomously via CSS `@keyframes warmBloom` / `coolDrift` (28–40 s loops). Apply with class `mesh-animate`.
- Hero warm bloom follows mouse via Framer Motion `useSpring` (`stiffness: 38, damping: 22`).
- Scroll reveals: Framer Motion `useInView` + `initial/animate` with `once: true`. Calm easing `[0.22, 1, 0.36, 1]`, 0.7–0.9 s duration.
- Hover glows on CTA: `hover:shadow-[0_0_28px_rgba(208,106,76,0.45)]`.
- `prefers-reduced-motion`: CSS `.mesh-animate { animation: none !important }` freezes mesh. Pass `prefersReduced` check to Framer Motion spring listeners in Hero.

### Thin geometric accents
- Concentric circles (SVG, upper-right of hero) at `opacity-[0.11]`, `stroke: white`, `strokeWidth: 0.4–0.75`.
- Nested rectangles (SVG, lower-left of hero) at `opacity-[0.07]`.
- These are purely decorative — `aria-hidden="true"`.

---

## Build on what exists
Extend the existing codebase. Don't regenerate screens from scratch. The layout
rhythm, component patterns, and token wiring are the starting point, not a reference
to glance at and ignore.

## Tokens, not raw values
- All color from CSS custom properties defined in `globals.css` — never raw hex inline, never raw Tailwind palette classes for brand colors.
- One accent/brand color. Semantic colors (success, warning, error) are separate tokens.
- Spacing on the 4px grid: `4 8 12 16 24 32 48 64 96 128`. No arbitrary `10px` or `22px` values.

## Forbidden "AI-generic" feels (non-exhaustive)
- flat cream / beige background (a static flat tint is generic — the mesh is NOT this)
- violet / indigo gradient hero
- warm orange + cream flat background
- generic forest green + cream editorial
- muted sage everything
- dark-purple "SaaS" gradient (`from-purple-900 to-indigo-900`)
- teal on near-black
- lime green neon on black ("hacker aesthetic")
- opaque white cards on a luminous background (kills the frosted glass effect)

## Composition — the most violated rule
Open sections are the default. Cards earn their place.

| Context | Use |
|---------|-----|
| Hero, marketing sections, pillars, story | Open bands — no card wrapper |
| Project showcases, repeated data items | Cards appropriate (frosted glass on mesh) |

**Hard stops:**
- Hero content is never wrapped in a card.
- Not every section is boxed in a bordered card ("card soup").
- Pale bordered rectangles are not a design system — use spacing and typography to create hierarchy.

## Navigation
- Persistent nav on every scroll position, with a visible surface (frosted glass — light at top, white/88 when scrolled).
- Text color: near-white when at hero top; dark `#2A2730` when scrolled (for light frosted glass readability).
- Active section marked with `aria-current="page"`, updated via scroll/IntersectionObserver.
- Mobile hamburger at `< md` breakpoint. No broken nav on small screens.

## Mandatory self-check before "done"
1. Could this be any AI demo site? If yes → not done.
2. Is the mesh background static flat tint? → it must be multi-stop + animated.
3. Is the hero headline wrapped in a card or pushed below the fold? → fix.
4. Are frosted glass cards on mesh sections showing a blurred mesh glow-through? → verify.
5. Is the accent color (terracotta) used anywhere beyond primary CTA? → remove it.
6. Is the display font (`font-display`, Fraunces) wired on all section `<h2>` and the hero `<h1>`? → wire it.
7. Active nav state present and correct on mobile + desktop? → add it.
8. Loading/empty/error states present on the contact form? → add them.
9. `prefers-reduced-motion` tested? Mesh frozen, scroll animations disabled? → verify.
