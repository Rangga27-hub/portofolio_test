# CONVENTIONS

> [AI-GENERATED at INIT — 2026-06-13] Code standards so every AI/human stays consistent.

## Naming
- **Files:** `kebab-case.ts` for utilities and data; `PascalCase.tsx` for React components.
- **Directories:** `kebab-case` (e.g. `components/sections/`, `src/data/`).
- **Variables & functions:** `camelCase`.
- **Constants & env vars:** `UPPER_SNAKE_CASE` (e.g. `RESEND_API_KEY`).
- **Types & interfaces:** `PascalCase` (e.g. `ProjectItem`, `StackItem`).
- **CSS custom properties:** descriptive semantic names — `--color-bg`, `--color-accent`, `--spacing-section`. Never raw value names like `--gray-950`.
- **Section IDs:** lowercase, match the nav anchor — `id="hero"`, `id="story"`, `id="pillars"`, `id="projects"`, `id="stack"`, `id="contact"`.

## Folder Structure Rules
- Section components: `src/components/sections/` — one file per section, named after the section.
- Layout components (Nav, Footer): `src/components/layout/`.
- shadcn primitives: `src/components/ui/` — never modify generated files directly; extend in a wrapper component.
- Typed data arrays: `src/data/` — `projects.ts`, `stack.ts`.
- Shared TS interfaces: `src/types/index.ts`.
- Helper functions (`cn`, etc.): `src/lib/utils.ts`.
- Framer Motion variants: defined at the top of the component file that uses them, not in a shared file.

## Code Style
- **Formatter:** Prettier with the `prettier-plugin-tailwindcss` plugin for automatic class sorting.
- **Linter:** ESLint with the Next.js recommended config.
- **Import order:** Node built-ins → external packages → `@/` path aliases → relative (`./`).
- **Comments:** Only when the WHY is non-obvious: a hidden constraint, a subtle invariant, or a framework workaround. Never describe what the code does.
- **No `console.log`** committed. No commented-out code blocks.
- **Tailwind classes:** use design-token CSS vars via `var()` for brand/accent colors. Raw hex is forbidden inline.

## Mandatory Patterns
- **`"use client"` is opt-in.** Start every component as a Server Component. Add `"use client"` only when the component needs browser APIs, event handlers, or React hooks (`useState`, `useEffect`, `useReducedMotion`, etc.).
- **Contact API route error handling:** always return `NextResponse.json({ error: string }, { status: 4xx })`. Never let unhandled exceptions propagate.
- **Input validation:** Zod schema defined once in `src/lib/validations.ts` and imported by both the API route and the client-side form for a single source of truth.
- **Animation gating:** every Framer Motion component reads `const prefersReducedMotion = useReducedMotion()` and passes `initial={false}` / skips `animate` variants when `true`.
- **Video background pattern:** `<video autoPlay muted loop playsInline poster="..." aria-hidden="true">` with a `prefers-reduced-motion` media query that hides the video and shows the poster as a static bg.

## Git
- **Branches:** `main` (production) · `feat/<short-name>` · `fix/<short-name>` · `chore/<short-name>`.
- **Commits:** Conventional Commits format.
  - `feat: add hero video background with reduced-motion fallback`
  - `fix: contact form error state not resetting on retry`
  - `chore: add prettier config`
  - `style: adjust hero headline spacing on mobile`
  - `perf: compress hero video to under 5MB`
