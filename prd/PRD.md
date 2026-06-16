# PRD — Personal Portfolio Website

## 1. Identity
- **Project Name:** Rangga Portfolio
- **Project Type:** `web-app`
- **One-liner:** A bold, motion-driven personal portfolio that positions me as a multi-skilled builder — fullstack engineer, ML practitioner, and software founder — aimed at landing internships and jobs.
- **Status:** Draft

## 2. Problem & Goals
- **Problem:** My work is spread across repos, projects, and platforms. Recruiters and hiring managers have no single, compelling place to understand who I am, what I can build, and why I'm worth interviewing. A generic resume doesn't convey the range (web + ML + product) or the drive behind it.
- **Primary goal:** Convert a visitor (recruiter / hiring manager) into an action — contact me, view my GitHub, or download my CV — within one focused scroll.
- **Success metric:** Visitor reaches the contact/CV section; clear CTA clicks. Qualitatively: the site should make me look like someone who ships real products, not a student with a template.

## 3. Users
- **Primary user:** Tech recruiters and engineering hiring managers reviewing candidates for internships / junior roles. Often on desktop, sometimes skimming on mobile, limited time.
- **Secondary user:** Potential freelance clients and collaborators; peers and the dev community.

## 4. Positioning
Position me as a **multi-skilled builder**, not a single-track specialist. Three pillars shown with equal weight:
- **Fullstack Engineering** — React/Next, Node, Supabase; I ship production web apps.
- **Machine Learning** — NLP, ensemble methods, deep learning; deployed models end-to-end.
- **Software Founder** — building TymiY, a QR-based restaurant ordering SaaS, commercially.

## 5. Core Flow
1. Land on a bold hero with motion/video background — name, one-line positioning, primary CTA ("View my work" / "Get in touch").
2. Scroll into a short, strong personal story (the "why" — see Design Direction §9).
3. See the three skill pillars, each with a punchy claim.
4. Browse featured projects (cards → detail), with the strongest projects first.
5. Skim a tech-stack / tools section for quick credibility.
6. Reach a clear closing CTA: contact form + links (GitHub, LinkedIn, email) + CV download.

## 6. Core Sections (what the page must contain)
- **Hero** — motion/video background, name, positioning line, primary + secondary CTA.
- **Personal Story** — short narrative arc (origin → drive → what I build now). Storytelling is a first-class section, not a footnote.
- **Skill Pillars** — the three pillars above, each with a one-line bold claim and supporting detail.
- **Featured Projects** — curated, prioritized:
  - **TymiY / restomenu** — QR restaurant ordering SaaS (founder, fullstack + product).
  - **Fake Job Posting Detection** — ML system (React + FastAPI, deployed on HF Spaces + Netlify); Deployment & Integration Lead.
  - **EmotionSense** — LSTM emotion detection Flask app.
  - **Stock Forecasting Engine** — SARIMA + XGBoost + GRU ensemble.
  - (Room for more; each project: title, role, problem, stack, outcome, links to repo/live.)
- **Tech Stack** — visual, scannable grid of tools (React/Next, TypeScript, Node, Supabase, Python, FastAPI, PyTorch/TensorFlow, scikit-learn, etc.).
- **Contact / CTA** — form (name, email, message) + social links + CV download.
- **Persistent nav** — links to sections; visible active state.

## 7. Non-Functional Needs
- **Performance:** First meaningful paint fast despite video. Video must be optimized (compressed, lazy/poster fallback), never block content. Target good Lighthouse scores; LCP < 2.5s.
- **Responsive:** Mobile-first quality. Motion must degrade gracefully — respect `prefers-reduced-motion`; provide a static fallback for video on slow connections / mobile.
- **Accessibility:** Keyboard navigable, semantic markup, sufficient contrast even on dark sections, `aria-current` on active nav.
- **SEO / sharing:** Proper meta tags + Open Graph image (so links preview nicely when I share to recruiters).
- **Platform target:** Modern browsers, desktop + mobile.

## 8. Constraints & Context
- **Stack:** Use the `web-app` preset (Next.js 15 + TypeScript + Tailwind). For a portfolio, a database is likely unnecessary — the contact form can post to an email/service (e.g. Resend / Formspree / a simple API route). Keep it light; don't add Supabase unless a real need appears (record this in DECISIONS.md).
- **Content:** Project copy and assets (screenshots, demo videos) provided by me. The build should make it trivial to add/edit projects (e.g. a typed data file or MDX), so I can update without touching layout.
- **Hosting:** Vercel.
- **Hard avoids:** No generic "AI-template" look — follow DESIGN_DNA.md strictly. No login, no e-commerce, no CMS dashboard.

## 9. Design Direction (style reference: drinkcollider.com)
Adopt Collider's **style**, not its function (it's e-commerce; this is a portfolio).

**Take from Collider:**
- **Motion / video backgrounds** — a hero video and tasteful in-section motion to create a premium, "alive" feel. This is a priority, but performance- and accessibility-aware (poster fallback, reduced-motion).
- **Strong personal storytelling** — Collider's founder narrative ("The Big Bang Moment") is emotionally compelling. My story section should have that arc: an honest origin → the drive → what I build now.
- **Bold hero with a confident claim** — large type, one sharp positioning line, clear CTA.
- **Dramatic dark sections** used intentionally for emphasis (not the whole page), with clean iconography and confident spacing.
- **Social proof energy** — adapt to portfolio: featured projects, real outcomes/metrics, maybe testimonials from teammates/professors.

**Vibe (3–5 words):** bold, modern, premium, a little cosmic, alive.

**Avoid:** cream/beige backgrounds, busy gradients, card-soup, anything that reads as a default template. Dark sections are intentional accents, not an excuse for low contrast.

> Detailed visual rules live in `docs/design/DESIGN_DNA.md`. Fill `prd/REFERENCES.md` with Collider specifics (screenshots of the hero, the founder-story section, the icon style) before the agent starts UI work.

## 10. Non-Goals (out of scope)
- No blog/CMS in v1.
- No authentication or user accounts.
- No e-commerce / payments.
- No backend database unless a concrete need emerges.
- No multi-language in v1.

## 11. Open Questions
- Contact form: email service (Resend/Formspree) vs simple mailto — decide at INIT based on simplicity.
- Do I want a light mode, or commit fully to a dark-leaning aesthetic?
- How many featured projects on the landing page vs a separate "all projects" view?
- Source for the hero video — custom footage, abstract motion, or code/terminal visuals?