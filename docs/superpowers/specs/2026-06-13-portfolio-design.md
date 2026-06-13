# Portfolio — Design Spec

**Date:** 2026-06-13
**Owner:** Vera Canuto (UiB Media & Interaction Design)
**Status:** Approved design, pending implementation plan

## Goal

A portfolio website whose single job is to **land Vera a job or internship** in
**UX/UI and interaction/product design**. The audience is recruiters and hiring
managers skimming quickly; the site must communicate competence and personality
in seconds and make the work easy to explore in depth.

Vera also builds (ships real apps, Three.js, etc.) — that is a supporting
strength, not the headline.

## Success criteria

- A recruiter understands "who Vera is and what she does" within ~10 seconds of the home page.
- Each featured project reads as a clear case study: problem → process → outcome.
- Adding a new case study is trivial (one content file + images), so the
  portfolio grows without layout work.
- Fast load, good SEO/meta, works on mobile.
- Lives in a public GitHub repo and deploys automatically.

## Non-goals (v1)

- Blog / writing section.
- CMS or admin UI (content is files in the repo).
- Freelance/services or client-conversion features.
- Heavy interactivity on every page (interactivity is reserved for where it earns its weight).

## Featured content

Initial case studies:
1. **CDN 3D Gallery** — bachelor thesis; interactive 3D gallery engaging young
   people with CDN's research. Centerpiece; candidate for a live inline demo.
2. **designer-flow (Everviz)** — template / design-system UX work; real-world product design.

More projects to be added later (Curio, Vera's Travels, Tiny Task are candidates).
**Architecture must make adding case studies easy.**

## Site structure (v1)

- **Home** — hero (name + one-line positioning "Interaction & UX Designer"),
  featured case-study grid, short about teaser, contact in footer.
- **Work** — full list of case studies (grows over time).
- **Case study page** — one reusable template, content-driven (see below).
- **About** — short bio, photo, skills, education (UiB), CV download.
- **Contact** — email + LinkedIn (+ optional links); present in the footer on every page.

4 routes + a repeatable case-study template.

## Case-study template (reusable)

One layout, driven by a content file. Sections:

- **Header** — title, role, year, one-line summary, hero image.
- **Context** — the problem / brief (2–3 sentences).
- **Process** — research, sketches, decisions (alternating image + text blocks).
- **Outcome** — what was made, with visuals; an optional **live embed slot**
  (e.g. the Three.js CDN gallery running inline).
- **Reflection** — what was learned / what's next.

Adding a project = create one content file + drop in images. No layout work.

## Tech & content model

- **Astro** with **content collections**. Each case study is a Markdown/MDX file
  in `src/content/work/` with structured frontmatter
  (`title`, `role`, `year`, `summary`, `tags`, `cover`, `featured`, `liveEmbed?`).
  Work list and case-study pages generate from this collection.
- **Interactive islands** only where they earn it (e.g. the live 3D demo); the
  rest of the site ships minimal JS and stays fast.
- **Central design tokens** (color, type, spacing) in one place so the visual
  direction can be changed by editing a few files, not every page.

## Repo & deployment

- **Public** GitHub repo, suggested name **`vera-portfolio`** under the
  **VeJoTo** account. Local folder: `~/Documents/portfolio`.
- Deploy on **Vercel** (auto-deploy on push; custom domain ready later).

## Visual direction (provisional)

**Editorial** as the starting point: serif display type, generous whitespace,
restrained palette, **flat color blocks and real photos — no gradients**
(consistent with Vera's stated preference). Gallery-like feel, fitting the thesis.
Treated as provisional and easy to evolve thanks to centralized tokens.

## Open / deferred decisions

- Final visual direction may change as the build progresses.
- Custom domain — later.
- Which additional projects to add, and in what order — later, as Vera sends them.
