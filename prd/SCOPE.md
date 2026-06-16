# SCOPE — MVP Boundary

> The "brake" that stops over-building. Be strict about what's in v1.

## MVP — Required in v1
- [ ] Persistent nav with scroll-aware active state and mobile hamburger
- [ ] Hero section: video/motion background, poster fallback, reduced-motion static variant, headline, CTAs
- [ ] Personal Story section: open-band layout, first-person copy
- [ ] Skill Pillars section: three pillars (Fullstack, ML, Founder), open layout
- [ ] Featured Projects section: 4 projects from `src/data/projects.ts` typed data file
- [ ] Tech Stack section: icon + label grid from `src/data/stack.ts`
- [ ] Contact section: form → `/api/contact` → Resend, social links, CV PDF download
- [ ] Zod validation on contact form (client + API route)
- [ ] `prefers-reduced-motion` respected everywhere
- [ ] Semantic HTML, keyboard navigable, WCAG AA contrast on dark sections
- [ ] Mobile-responsive (375px → 1280px)
- [ ] Deployed on Vercel

**"MVP done" means:** A recruiter can land on the site, scroll the full page, understand who Rangga is and what he builds, and either send a message or download his CV — on both desktop and mobile.

## Phase 2 — After MVP works
- [ ] Framer Motion scroll-triggered entrance animations (fade-up, stagger)
- [ ] Nav background blur/fill on scroll
- [ ] Tech stack grouped by category
- [ ] SEO meta + Open Graph image
- [ ] Lighthouse audit + performance tuning (LCP < 2.5s)
- [ ] Testimonials / social proof quotes from teammates or professors

## Backlog — Later ideas
- All Projects page (`/projects`) with tag filtering
- Blog / writing section
- Light mode toggle
- Project detail / case study pages
- GitHub stats widget
- Multi-language (EN / ID)

## Out of Scope — NOT built
- No blog or CMS in v1
- No authentication or user accounts
- No e-commerce or payments
- No backend database (contact form only, via Resend API route)
- No admin dashboard
- No multi-language in v1

## Cutting principle
When unsure if something is MVP, ask:
1. Does the product fail to function without it? → MVP.
2. Can it be added later without a big rewrite? → defer.
3. Does it solve the core problem in the PRD (convert visitor to action)? → if not, defer.
