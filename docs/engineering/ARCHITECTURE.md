# ARCHITECTURE

> [AI-GENERATED at INIT — 2026-06-13] System structure. Update when it changes.

## Overview
This is a **static single-page portfolio** built with Next.js 15 App Router. There is no database. All content (projects, tech stack) lives in typed data files under `src/data/`. The only dynamic behavior is the contact form, which posts to a single API route (`/api/contact`) that forwards the message via the Resend email service.

The page is a single route (`/`) composed of vertical sections. Navigation scrolls in-page via anchor links. All rendering is server-side or statically generated — no client-side data fetching is needed beyond the contact form POST. A separate `/projects` page may be added in Phase 2 (see SCOPE.md).

## Folder Structure
```
src/
  app/
    page.tsx              # Main portfolio page — imports + composes all sections
    layout.tsx            # Root layout: font, metadata, Nav, Footer
    globals.css           # Tailwind base + CSS custom properties (design tokens)
    api/
      contact/
        route.ts          # POST handler: Zod validate → Resend.emails.send()
  components/
    layout/
      Nav.tsx             # Persistent nav (scroll-aware active state, mobile menu)
      Footer.tsx
    sections/
      Hero.tsx            # Video background, headline, CTAs
      Story.tsx           # Personal narrative, open-band layout
      Pillars.tsx         # Three skill pillars (icon + claim + detail)
      Projects.tsx        # Featured project cards, reads from data/projects.ts
      Stack.tsx           # Tech stack icon grid, reads from data/stack.ts
      Contact.tsx         # Contact form + social links + CV download
    ui/                   # shadcn/ui primitives (Button, Input, Textarea, etc.)
  data/
    projects.ts           # Typed ProjectItem[] array — edit here to add a project
    stack.ts              # Typed StackItem[] array
  lib/
    utils.ts              # cn() and other small helpers
  types/
    index.ts              # Shared TS interfaces: ProjectItem, StackItem
public/
  video/
    hero.mp4              # Hero background video (compressed, optimized)
    hero-poster.jpg       # First-frame poster image for video fallback
  cv/
    rangga-cv.pdf         # CV download
  og/
    og-image.png          # Open Graph share image
```

## Main Components
| Component | Responsibility | Location |
|-----------|----------------|----------|
| `Nav` | Persistent top nav; scroll-aware active section; mobile hamburger | `components/layout/Nav.tsx` |
| `Hero` | Video background + poster fallback + reduced-motion; headline; CTAs | `components/sections/Hero.tsx` |
| `Story` | Personal narrative; light-surface open-band layout | `components/sections/Story.tsx` |
| `Pillars` | Three skill pillars — icon + bold claim + detail | `components/sections/Pillars.tsx` |
| `Projects` | Curated project cards from `data/projects.ts` | `components/sections/Projects.tsx` |
| `Stack` | Tech stack icon/label grid from `data/stack.ts` | `components/sections/Stack.tsx` |
| `Contact` | Contact form (idle/submitting/success/error); social links; CV download | `components/sections/Contact.tsx` |
| `/api/contact` | Validates (Zod) then sends email via Resend | `app/api/contact/route.ts` |

## Data Flow
```
Browser
  │
  ▼
Next.js / Vercel (static + edge)
  ├── app/page.tsx (Server Component)
  │     ├── imports data/projects.ts → Projects section (static)
  │     ├── imports data/stack.ts    → Stack section (static)
  │     └── all other sections are static JSX
  │
  └── Contact form (Client Component — "use client")
        │  fetch POST /api/contact
        ▼
        app/api/contact/route.ts (serverless function)
          ├── Zod: validate name/email/message
          ├── Resend.emails.send({ to, from, subject, ... })
          └── NextResponse.json({ ok }) | NextResponse.json({ error }, { status: 4xx })
```

## External Integrations
| Service | Purpose | Connection |
|---------|---------|------------|
| Resend | Contact form email delivery | `RESEND_API_KEY` env var; server-only in API route |
| Vercel | Hosting, CI/CD, serverless functions | Auto-deploys `main` branch |

## Consistent Patterns
- **Server Components by default.** `"use client"` only when interactivity requires it: `Nav.tsx` (scroll detection), `Contact.tsx` (form state + fetch).
- **Data files, not CMS.** `src/data/projects.ts` and `src/data/stack.ts` are typed arrays. Adding a project means editing the array — no layout changes needed.
- **CSS tokens, not raw values.** All brand colors, spacing, and typography via CSS custom properties in `globals.css`, referenced through Tailwind `var()` tokens.
- **Framer Motion with reduced-motion gate.** Every animated component reads `useReducedMotion()` and skips to the final state if `true`.

## Module Boundaries
- `app/api/contact/route.ts` is the **only** file that may import `RESEND_API_KEY`. Never import it in any component or client-side file.
- `src/data/` files are imported by server components and passed as props — never fetched client-side at runtime.
- shadcn `ui/` components are primitives only; business logic lives in section components, not in `ui/`.
- Section components are self-contained — they receive data as props and own their own animation logic.
