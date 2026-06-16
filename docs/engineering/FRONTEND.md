# FRONTEND

> [AI-GENERATED at INIT — 2026-06-13] Detailed UI rules for Rangga Portfolio.
> Read `docs/design/DESIGN_DNA.md` first — this file covers specifics not found there.
> Applies alongside: ARCHITECTURE.md (folder/component structure), CONVENTIONS.md (naming).

## Rendering Strategy
- **Server Components by default.** `app/page.tsx` and all section components start as Server Components.
- Use `"use client"` ONLY when the component needs browser APIs or React hooks:
  - `Nav.tsx` — `useEffect` for scroll detection, `useState` for mobile menu.
  - `Contact.tsx` — `useState` for form fields and submission status, `fetch`.
  - Framer Motion wrappers that use `useInView`, `useReducedMotion`, or `useAnimation`.
- Prefer `next/dynamic` with `{ ssr: false }` for heavy Framer Motion wrappers to keep the initial HTML fast and reduce layout shift.

## State
- **No global state.** Local `useState` in `Contact.tsx` for form fields + submission status.
- Nav active section: derived from scroll position via a `useEffect` + `IntersectionObserver` on section IDs. No store, no context.

## Data
- Section content is static — typed arrays from `src/data/` are imported by Server Components and passed as props. No client-side fetching.
- Contact form: single `fetch('/api/contact', { method: 'POST', body: JSON.stringify(fields) })` from the `Contact` Client Component.

## Required States — Every Interactive Component
| Component | States required |
|-----------|----------------|
| `Contact` form | idle · submitting · success · error |
| Nav links | default · hover · active (`aria-current="page"`) |
| Project card links (repo / live) | default · hover · focus-visible |
| CV download button | default · hover · focus-visible |

## Animation Rules (Framer Motion)
- Define `variants` as a `const` at the top of the component file, before the component function.
- **Scroll-triggered:** use `whileInView` + `viewport={{ once: true, margin: "-80px" }}`. Do not re-trigger on scroll-up.
- **Entrance defaults:** `opacity: 0 → 1`, `y: 24 → 0`, `duration: 0.5`, `ease: "easeOut"`.
- **Stagger children:** wrap a list in a container variant with `staggerChildren: 0.1`.
- **Reduced motion gate:** every animated component reads `const prefersReducedMotion = useReducedMotion()`. When `true`, pass `initial={false}` and `animate` immediately to the final state.
- **Only animate** `transform` (translate, scale, rotate) and `opacity`. Never animate `width`, `height`, `padding`, `margin`, `top`, `left`, or any layout-triggering property.
- **Hero entrance:** headline and CTAs fade-up on load using `useAnimation` triggered after mount, not on scroll.

## Section Layout Rules
- Each section uses the HTML `<section>` tag with a matching `id` attribute (e.g. `<section id="projects">`).
- Consistent section padding: `py-24 md:py-32`.
- Max content width: `max-w-6xl mx-auto px-6` — applied inside every section, not on the section itself.
- **Full-bleed backgrounds** (dark sections): the `<section>` carries the background color/image; the inner `div` constrains the content width.
- Hero is full-viewport: `min-h-screen` with the video as `position: absolute` behind content.

## Responsive Breakpoints
Design mobile-first. Tailwind breakpoints:
- `sm:` — 640px
- `md:` — 768px (nav switches from hamburger to links)
- `lg:` — 1024px
- `xl:` — 1280px

Test at:
- **375px** (iPhone SE) — minimum supported width
- **768px** (iPad portrait)
- **1280px** (standard desktop)

Project cards: 1 column mobile → 2 columns at `md:` → 2 columns at `lg:` (keep cards wide and readable, not 4-up squeeze).

## Typography Scale (Tailwind)
| Use | Class |
|-----|-------|
| Hero headline | `text-5xl md:text-7xl font-bold leading-tight` |
| Section title | `text-3xl md:text-4xl font-bold` |
| Pillar claim | `text-xl font-semibold` |
| Body / card copy | `text-base font-normal leading-relaxed` |
| Small / label | `text-sm` |
| Stack chip label | `text-xs font-medium` |

## Accessibility
- All interactive elements keyboard-navigable. No `outline: none` without an equivalent visible focus indicator.
- `aria-current="page"` on the active section nav link (update on scroll via IntersectionObserver).
- Hero video: `<video aria-hidden="true">` — it is purely decorative; all content is in the headline text.
- Contact form: every `<input>` and `<textarea>` has a visible `<label>` (not just a placeholder).
- Sufficient contrast: dark sections → minimum `text-gray-100` on a `bg-[#0a0a0a]` equivalent background.
- `<main>` wraps the page content; `<nav>` wraps the navigation; `<footer>` wraps the footer.
