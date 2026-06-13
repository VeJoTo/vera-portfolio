# Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build Vera's job-seeking portfolio as a fast, content-driven Astro site where adding a case study is one content file, then ship it to a public GitHub repo deployed on Vercel.

**Architecture:** Astro 6 with the content-layer `work` collection (one MD/MDX file per project). Pages (home, work list, case-study, about) generate from that collection. Visual styling lives in central design tokens + a base layout so the look can be evolved in a few files. Interactive bits (e.g. a live 3D demo) are added later as islands only where they earn their weight.

**Tech Stack:** Astro 6, `@astrojs/mdx`, Astro content collections (`glob` loader + Zod schema), plain CSS with custom-property design tokens, Vercel for hosting.

**Note on UI tasks:** Before writing component/visual markup (Tasks 2, 4–8), load the `frontend-design` skill — per Vera's standing preference to invoke frontend skills before creative work. Visual direction is **Editorial** (serif display, whitespace, restrained palette, flat color + real photos, **no gradients**) and is provisional.

---

## File Structure

```
~/Documents/portfolio/
├── astro.config.mjs              # Astro config + MDX integration
├── package.json
├── tsconfig.json
├── src/
│   ├── content.config.ts         # `work` collection schema (glob loader)
│   ├── styles/
│   │   ├── tokens.css             # design tokens (color, type, spacing)
│   │   └── global.css             # base/reset + element styles
│   ├── layouts/
│   │   └── BaseLayout.astro       # <html> shell, <head>/SEO, header+footer slots
│   ├── components/
│   │   ├── SiteHeader.astro       # top nav (Home / Work / About)
│   │   ├── SiteFooter.astro       # contact links — on every page
│   │   └── CaseStudyCard.astro    # work-grid card
│   ├── pages/
│   │   ├── index.astro            # Home
│   │   ├── about.astro            # About + CV
│   │   └── work/
│   │       ├── index.astro        # Work list
│   │       └── [...slug].astro    # Case-study template
│   └── content/
│       └── work/
│           ├── cdn-3d-gallery.mdx
│           ├── designer-flow-everviz.mdx
│           └── _images/           # per-project images
└── public/
    └── cv.pdf                     # placeholder until real CV provided
```

---

## Task 1: Scaffold the Astro project

**Files:**
- Create: project skeleton in `~/Documents/portfolio` (Astro generates `package.json`, `astro.config.mjs`, `tsconfig.json`, `src/`, `public/`)

The repo folder already exists with `.git`, `.gitignore`, and `docs/`. Scaffold Astro *into* it without clobbering those.

- [ ] **Step 1: Scaffold into a temp dir, then move files in**

```bash
cd ~/Documents
npm create astro@latest portfolio-scaffold -- \
  --template minimal --no-install --no-git --typescript strict --skip-houston
# Move generated files into the existing repo, preserving .git/.gitignore/docs
rsync -a --exclude .git ~/Documents/portfolio-scaffold/ ~/Documents/portfolio/
rm -rf ~/Documents/portfolio-scaffold
cd ~/Documents/portfolio
```

- [ ] **Step 2: Install deps + MDX integration**

```bash
cd ~/Documents/portfolio
npm install
npx astro add mdx --yes
```

- [ ] **Step 3: Verify the dev build works**

Run:
```bash
cd ~/Documents/portfolio && npm run build
```
Expected: build completes with no errors (the minimal template has one page).

- [ ] **Step 4: Commit**

```bash
cd ~/Documents/portfolio
git add -A
git commit -m "chore: scaffold Astro project with MDX"
```

---

## Task 2: Design tokens + global styles

**Files:**
- Create: `src/styles/tokens.css`
- Create: `src/styles/global.css`

Editorial direction, centralized so it can change later. No gradients.

- [ ] **Step 1: Write `src/styles/tokens.css`**

```css
:root {
  /* Color — restrained editorial palette, flat */
  --c-bg: #f4efe6;          /* warm paper */
  --c-surface: #ffffff;
  --c-ink: #1a1a17;         /* near-black text */
  --c-muted: #5c564b;       /* secondary text */
  --c-faint: #9a8f7d;       /* labels */
  --c-line: #ddd5c7;        /* hairlines */
  --c-accent: #b4502e;      /* terracotta accent, used sparingly */

  /* Type */
  --font-serif: Georgia, 'Iowan Old Style', 'Times New Roman', serif;
  --font-sans: 'Helvetica Neue', Arial, system-ui, sans-serif;
  --fs-display: clamp(2.5rem, 6vw, 4.5rem);
  --fs-h2: clamp(1.6rem, 3vw, 2.25rem);
  --fs-h3: 1.25rem;
  --fs-body: 1.0625rem;
  --fs-small: 0.875rem;
  --lh-tight: 1.05;
  --lh-body: 1.6;

  /* Spacing scale */
  --s-1: 0.5rem;  --s-2: 1rem;   --s-3: 1.5rem;
  --s-4: 2.5rem;  --s-5: 4rem;   --s-6: 6rem;

  /* Layout */
  --maxw: 72rem;
  --maxw-prose: 40rem;
}
```

- [ ] **Step 2: Write `src/styles/global.css`**

```css
@import './tokens.css';

*, *::before, *::after { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; }
body {
  margin: 0;
  background: var(--c-bg);
  color: var(--c-ink);
  font-family: var(--font-sans);
  font-size: var(--fs-body);
  line-height: var(--lh-body);
}
h1, h2, h3 { font-family: var(--font-serif); line-height: var(--lh-tight); margin: 0 0 var(--s-2); }
h1 { font-size: var(--fs-display); }
h2 { font-size: var(--fs-h2); }
h3 { font-size: var(--fs-h3); }
a { color: inherit; text-decoration: none; }
a:hover { text-decoration: underline; text-underline-offset: 3px; }
img { max-width: 100%; height: auto; display: block; }
.container { max-width: var(--maxw); margin-inline: auto; padding-inline: var(--s-3); }
.prose { max-width: var(--maxw-prose); }
.label { font-family: var(--font-sans); font-size: var(--fs-small); letter-spacing: 0.18em; text-transform: uppercase; color: var(--c-faint); }
.muted { color: var(--c-muted); }
```

- [ ] **Step 3: Verify it compiles (imported in next task; for now lint via build after Task 3).** No standalone test — CSS is validated when a page imports it in Task 3.

- [ ] **Step 4: Commit**

```bash
git add src/styles
git commit -m "feat: add design tokens and global styles"
```

---

## Task 3: Work content collection schema

**Files:**
- Create: `src/content.config.ts`
- Create: `src/content/work/cdn-3d-gallery.mdx` (minimal stub to validate the schema; full content in Task 9)
- Create: `src/content/work/_images/.gitkeep`

- [ ] **Step 1: Write `src/content.config.ts`**

```ts
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const work = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      role: z.string(),
      year: z.number(),
      summary: z.string(),
      tags: z.array(z.string()).default([]),
      cover: image(),
      featured: z.boolean().default(false),
      order: z.number().default(0),
      liveEmbed: z.string().url().optional(),
    }),
});

export const collections = { work };
```

(The `[^_]*` glob skips the `_images` helper folder.)

- [ ] **Step 2: Add a temporary cover image + stub entry to exercise the schema**

Download a placeholder cover so `image()` resolves (replaced with real art in Task 9):

```bash
cd ~/Documents/portfolio
mkdir -p src/content/work/_images
curl -L -o src/content/work/_images/cdn-cover.jpg \
  "https://images.unsplash.com/photo-1558865869-c93f6f8482af?w=1600&q=80"
touch src/content/work/_images/.gitkeep
```

Create `src/content/work/cdn-3d-gallery.mdx`:

```mdx
---
title: "CDN 3D Gallery"
role: "Bachelor Thesis — UX & Interaction Design"
year: 2026
summary: "An interactive 3D gallery that engages young people with CDN's research."
tags: ["3D", "WebGL", "Research", "Thesis"]
cover: "./_images/cdn-cover.jpg"
featured: true
order: 1
---

Placeholder body — full case study added in Task 9.
```

- [ ] **Step 3: Write a schema check by building**

Run:
```bash
cd ~/Documents/portfolio && npm run build
```
Expected: build succeeds and reports 1 entry in `work`. (If a required field is missing, Astro fails the build with a Zod error — that is the schema test.)

- [ ] **Step 4: Prove the schema rejects bad data, then revert**

Temporarily delete the `title:` line from the stub and run `npm run build`.
Expected: build FAILS with `work → cdn-3d-gallery: title — Required`.
Then restore the `title:` line and rebuild to confirm PASS.

- [ ] **Step 5: Commit**

```bash
git add src/content.config.ts src/content/work
git commit -m "feat: add work content collection schema"
```

---

## Task 4: Base layout + header + footer

**Files:**
- Create: `src/layouts/BaseLayout.astro`
- Create: `src/components/SiteHeader.astro`
- Create: `src/components/SiteFooter.astro`

*(Load `frontend-design` before this task.)* Contact lives in the footer so it's on every page.

- [ ] **Step 1: Write `src/components/SiteHeader.astro`**

```astro
---
const { pathname } = Astro.url;
const nav = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
];
const isActive = (href: string) =>
  href === '/' ? pathname === '/' : pathname.startsWith(href);
---
<header class="site-header container">
  <a href="/" class="brand">Vera Canuto</a>
  <nav>
    {nav.map((n) => (
      <a href={n.href} class:list={['nav-link', { active: isActive(n.href) }]}>{n.label}</a>
    ))}
  </nav>
</header>

<style>
  .site-header { display: flex; justify-content: space-between; align-items: baseline; padding-block: var(--s-3); }
  .brand { font-family: var(--font-serif); font-size: 1.25rem; }
  nav { display: flex; gap: var(--s-3); }
  .nav-link { font-size: var(--fs-small); letter-spacing: 0.06em; text-transform: uppercase; color: var(--c-muted); }
  .nav-link.active { color: var(--c-ink); }
</style>
```

- [ ] **Step 2: Write `src/components/SiteFooter.astro`**

```astro
---
const email = 'vera@canuto.no';
const links = [
  { href: `mailto:${email}`, label: email },
  { href: 'https://www.linkedin.com/', label: 'LinkedIn' },
  { href: 'https://github.com/VeJoTo', label: 'GitHub' },
];
---
<footer class="site-footer">
  <div class="container footer-inner">
    <p class="footer-cta">Let's work together.</p>
    <nav class="footer-links">
      {links.map((l) => <a href={l.href}>{l.label}</a>)}
    </nav>
  </div>
</footer>

<style>
  .site-footer { border-top: 1px solid var(--c-line); margin-top: var(--s-6); padding-block: var(--s-4); }
  .footer-inner { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: var(--s-2); }
  .footer-cta { font-family: var(--font-serif); font-size: var(--fs-h3); margin: 0; }
  .footer-links { display: flex; gap: var(--s-3); flex-wrap: wrap; }
  .footer-links a { color: var(--c-muted); font-size: var(--fs-small); }
</style>
```

- [ ] **Step 3: Write `src/layouts/BaseLayout.astro`**

```astro
---
import '../styles/global.css';
import SiteHeader from '../components/SiteHeader.astro';
import SiteFooter from '../components/SiteFooter.astro';

interface Props {
  title: string;
  description?: string;
}
const { title, description = 'Vera Canuto — Interaction & UX Designer based in Bergen.' } = Astro.props;
---
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>{title}</title>
    <meta name="description" content={description} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:type" content="website" />
    <link rel="icon" href="/favicon.svg" />
  </head>
  <body>
    <SiteHeader />
    <main>
      <slot />
    </main>
    <SiteFooter />
  </body>
</html>
```

- [ ] **Step 4: Verify it renders**

Run `npm run build`. Expected: PASS, no errors. (Layout is wired into pages in the next tasks; build confirms valid Astro/TS.)

- [ ] **Step 5: Commit**

```bash
git add src/layouts src/components
git commit -m "feat: add base layout, header, and footer"
```

---

## Task 5: Home page

**Files:**
- Create: `src/components/CaseStudyCard.astro`
- Modify/replace: `src/pages/index.astro`

*(Load `frontend-design` before this task.)* Home = hero + featured-work grid + about teaser. Featured cards come from the collection, filtered by `featured` and sorted by `order`.

- [ ] **Step 1: Write `src/components/CaseStudyCard.astro`**

```astro
---
import { Image } from 'astro:assets';
import type { CollectionEntry } from 'astro:content';
interface Props { entry: CollectionEntry<'work'>; }
const { entry } = Astro.props;
const { title, role, year, summary, cover } = entry.data;
---
<a class="card" href={`/work/${entry.id}`}>
  <div class="card-media">
    <Image src={cover} alt={`${title} cover`} widths={[400, 800, 1200]} sizes="(max-width: 700px) 100vw, 50vw" />
  </div>
  <div class="card-body">
    <span class="label">{role} · {year}</span>
    <h3>{title}</h3>
    <p class="muted">{summary}</p>
  </div>
</a>

<style>
  .card { display: block; }
  .card-media { aspect-ratio: 4 / 3; overflow: hidden; background: var(--c-surface); border: 1px solid var(--c-line); }
  .card-media :global(img) { width: 100%; height: 100%; object-fit: cover; transition: transform .4s ease; }
  .card:hover .card-media :global(img) { transform: scale(1.03); }
  .card:hover { text-decoration: none; }
  .card-body { padding-top: var(--s-2); }
  .card-body h3 { margin: var(--s-1) 0; }
</style>
```

- [ ] **Step 2: Write `src/pages/index.astro`**

```astro
---
import { getCollection } from 'astro:content';
import BaseLayout from '../layouts/BaseLayout.astro';
import CaseStudyCard from '../components/CaseStudyCard.astro';

const featured = (await getCollection('work'))
  .filter((e) => e.data.featured)
  .sort((a, b) => a.data.order - b.data.order);
---
<BaseLayout title="Vera Canuto — Interaction & UX Designer">
  <section class="hero container">
    <span class="label">Selected Work</span>
    <h1>Interaction &amp; UX&nbsp;Designer crafting clear, human products.</h1>
    <p class="prose muted">I'm Vera — a Media &amp; Interaction Design student at the University of Bergen. I research, design, and build digital experiences end to end.</p>
  </section>

  <section class="container">
    <div class="work-grid">
      {featured.map((entry) => <CaseStudyCard entry={entry} />)}
    </div>
    <p class="see-all"><a href="/work">See all work →</a></p>
  </section>
</BaseLayout>

<style>
  .hero { padding-block: var(--s-6) var(--s-5); }
  .hero h1 { max-width: 18ch; }
  .work-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 22rem), 1fr)); gap: var(--s-4); }
  .see-all { margin-top: var(--s-4); font-family: var(--font-serif); font-size: var(--fs-h3); }
</style>
```

- [ ] **Step 3: Verify the home page renders with the featured card**

Run `npm run build`, then:
```bash
npm run preview &
sleep 2 && curl -s http://localhost:4321/ | grep -o "CDN 3D Gallery" ; kill %1
```
Expected: prints `CDN 3D Gallery` (the featured stub appears).

- [ ] **Step 4: Visual check**

Use the `run` skill (or `npm run dev`) to open the home page and confirm hero + card render with no gradients and the editorial palette. Note adjustments for later; don't block on polish.

- [ ] **Step 5: Commit**

```bash
git add src/pages/index.astro src/components/CaseStudyCard.astro
git commit -m "feat: add home page with featured work grid"
```

---

## Task 6: Work index page

**Files:**
- Create: `src/pages/work/index.astro`

*(Load `frontend-design` before this task.)* Lists every case study (sorted by `order`, then `year` desc).

- [ ] **Step 1: Write `src/pages/work/index.astro`**

```astro
---
import { getCollection } from 'astro:content';
import BaseLayout from '../../layouts/BaseLayout.astro';
import CaseStudyCard from '../../components/CaseStudyCard.astro';

const work = (await getCollection('work')).sort(
  (a, b) => a.data.order - b.data.order || b.data.year - a.data.year,
);
---
<BaseLayout title="Work — Vera Canuto" description="Selected design and interaction work by Vera Canuto.">
  <section class="container">
    <span class="label">All Projects</span>
    <h1>Work</h1>
    <div class="work-grid">
      {work.map((entry) => <CaseStudyCard entry={entry} />)}
    </div>
  </section>
</BaseLayout>

<style>
  section { padding-block: var(--s-5); }
  .work-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 22rem), 1fr)); gap: var(--s-4); margin-top: var(--s-4); }
</style>
```

- [ ] **Step 2: Verify**

Run `npm run build`. Expected: PASS, and a `/work/index.html` is emitted. Confirm with:
```bash
ls dist/work/index.html
```
Expected: the file exists.

- [ ] **Step 3: Commit**

```bash
git add src/pages/work/index.astro
git commit -m "feat: add work index page"
```

---

## Task 7: Case-study template (dynamic route)

**Files:**
- Create: `src/pages/work/[...slug].astro`

*(Load `frontend-design` before this task.)* One template renders every case study from its content file. Body MDX provides Context/Process/Outcome/Reflection prose; frontmatter provides the header.

- [ ] **Step 1: Write `src/pages/work/[...slug].astro`**

```astro
---
import { getCollection, render } from 'astro:content';
import { Image } from 'astro:assets';
import BaseLayout from '../../layouts/BaseLayout.astro';

export async function getStaticPaths() {
  const work = await getCollection('work');
  return work.map((entry) => ({ params: { slug: entry.id }, props: { entry } }));
}

const { entry } = Astro.props;
const { title, role, year, summary, tags, cover, liveEmbed } = entry.data;
const { Content } = await render(entry);
---
<BaseLayout title={`${title} — Vera Canuto`} description={summary}>
  <article>
    <header class="cs-header container">
      <span class="label">{role} · {year}</span>
      <h1>{title}</h1>
      <p class="prose muted summary">{summary}</p>
      {tags.length > 0 && (
        <ul class="tags">{tags.map((t) => <li>{t}</li>)}</ul>
      )}
    </header>

    <div class="cs-cover container">
      <Image src={cover} alt={`${title} hero`} widths={[600, 1200, 1800]} sizes="100vw" />
    </div>

    <div class="cs-body container prose">
      <Content />
    </div>

    {liveEmbed && (
      <div class="cs-embed container">
        <span class="label">Live Demo</span>
        <div class="embed-frame">
          <iframe src={liveEmbed} title={`${title} live demo`} loading="lazy" allowfullscreen></iframe>
        </div>
      </div>
    )}
  </article>
</BaseLayout>

<style>
  .cs-header { padding-block: var(--s-5) var(--s-3); }
  .summary { margin-top: var(--s-2); font-size: var(--fs-h3); }
  .tags { list-style: none; display: flex; gap: var(--s-1); flex-wrap: wrap; padding: 0; margin-top: var(--s-3); }
  .tags li { font-size: var(--fs-small); border: 1px solid var(--c-line); padding: 0.2em 0.7em; border-radius: 999px; color: var(--c-muted); }
  .cs-cover { margin-block: var(--s-3) var(--s-5); }
  .cs-body :global(h2) { margin-top: var(--s-5); }
  .cs-body :global(img) { margin-block: var(--s-3); border: 1px solid var(--c-line); }
  .cs-embed { margin-top: var(--s-5); }
  .embed-frame { aspect-ratio: 16 / 9; margin-top: var(--s-2); border: 1px solid var(--c-line); }
  .embed-frame iframe { width: 100%; height: 100%; border: 0; }
</style>
```

- [ ] **Step 2: Verify the case-study page builds and renders**

Run `npm run build`, then:
```bash
ls dist/work/cdn-3d-gallery/index.html
npm run preview &
sleep 2 && curl -s http://localhost:4321/work/cdn-3d-gallery/ | grep -o "Bachelor Thesis" ; kill %1
```
Expected: the HTML file exists and `Bachelor Thesis` is printed.

- [ ] **Step 3: Commit**

```bash
git add src/pages/work/\[...slug\].astro
git commit -m "feat: add case-study template route"
```

---

## Task 8: About page + CV

**Files:**
- Create: `src/pages/about.astro`
- Create: `public/cv.pdf` (placeholder until Vera supplies the real CV)

*(Load `frontend-design` before this task.)*

- [ ] **Step 1: Add a placeholder CV file**

```bash
cd ~/Documents/portfolio
printf '%%PDF-1.4\n%% Placeholder CV — replace with real export.\n' > public/cv.pdf
```

- [ ] **Step 2: Write `src/pages/about.astro`**

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
const skills = ['UX Research', 'Interaction Design', 'UI Design', 'Prototyping', 'Front-end (Astro/React)', '3D / WebGL'];
---
<BaseLayout title="About — Vera Canuto" description="About Vera Canuto, Interaction & UX Designer in Bergen.">
  <section class="container about">
    <div class="about-text prose">
      <span class="label">About</span>
      <h1>Designer, researcher, builder.</h1>
      <p>I'm Vera Canuto, a Media &amp; Interaction Design student at the University of Bergen. I care about products that are clear, human, and genuinely useful — and I like being involved from research through to a working interface.</p>
      <p>Recently I've been building an interactive 3D gallery for my bachelor thesis and shaping design-system tooling at Everviz.</p>
      <p><a class="cv-link" href="/cv.pdf">Download CV (PDF) →</a></p>
    </div>
    <aside class="about-side">
      <span class="label">Skills</span>
      <ul class="skills">{skills.map((s) => <li>{s}</li>)}</ul>
      <span class="label">Education</span>
      <p class="muted">BA Media &amp; Interaction Design<br />University of Bergen</p>
    </aside>
  </section>
</BaseLayout>

<style>
  .about { padding-block: var(--s-5); display: grid; grid-template-columns: 2fr 1fr; gap: var(--s-5); }
  @media (max-width: 700px) { .about { grid-template-columns: 1fr; } }
  .cv-link { font-family: var(--font-serif); font-size: var(--fs-h3); }
  .skills { list-style: none; padding: 0; margin: var(--s-1) 0 var(--s-4); }
  .skills li { padding: var(--s-1) 0; border-bottom: 1px solid var(--c-line); }
</style>
```

- [ ] **Step 3: Verify**

Run `npm run build`, then `ls dist/about/index.html`. Expected: file exists.

- [ ] **Step 4: Commit**

```bash
git add src/pages/about.astro public/cv.pdf
git commit -m "feat: add about page and placeholder CV"
```

---

## Task 9: Real content for the two case studies

**Files:**
- Modify: `src/content/work/cdn-3d-gallery.mdx` (full body)
- Create: `src/content/work/designer-flow-everviz.mdx`
- Add images under `src/content/work/_images/`

*(Content/copy task — `frontend-design` not required, but keep prose tight.)*

- [ ] **Step 1: Add a cover image for designer-flow**

```bash
cd ~/Documents/portfolio
curl -L -o src/content/work/_images/designer-flow-cover.jpg \
  "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=1600&q=80"
```
(Both covers are temporary stand-ins; replace with real project screenshots when available.)

- [ ] **Step 2: Flesh out `src/content/work/cdn-3d-gallery.mdx`**

```mdx
---
title: "CDN 3D Gallery"
role: "Bachelor Thesis — UX & Interaction Design"
year: 2026
summary: "An interactive 3D gallery that engages young people with CDN's research."
tags: ["3D", "WebGL", "Research", "Thesis"]
cover: "./_images/cdn-cover.jpg"
featured: true
order: 1
---

## Context

Young people rarely engage with academic research presented as dense PDFs. For my
bachelor thesis I asked: could an explorable 3D space make CDN's research feel
inviting and worth spending time with?

## Process

I grounded the design in Self-Determination Theory — supporting autonomy,
competence, and relatedness — and moved from paper sketches to a navigable WebGL
prototype, testing how spatial layout and pacing affect curiosity and dwell time.

## Outcome

A browser-based 3D gallery where each exhibit unpacks a piece of research at the
visitor's own pace. Built with Three.js and tuned for smooth performance.

## Reflection

The spatial framing changed how people approached the material — they explored
rather than skimmed. Next I'd test it with a larger cohort and add guided paths
for first-time visitors.
```

- [ ] **Step 3: Write `src/content/work/designer-flow-everviz.mdx`**

```mdx
---
title: "Designer Flow — Everviz"
role: "Product & UX Design"
year: 2026
summary: "Streamlining how teams configure and reuse data-visualization templates in Everviz."
tags: ["Product Design", "Design System", "UX"]
cover: "./_images/designer-flow-cover.jpg"
featured: true
order: 2
---

## Context

Everviz users repeatedly rebuilt similar charts and maps from scratch. The goal:
let people capture a look once and reuse it confidently across projects.

## Process

I mapped the existing creation flow, separated "manage templates" from "pick a
template to use," and designed a wizard that surfaces the right configuration at
the right step — validating each section against real editor states.

## Outcome

A clearer template and mini-map configuration flow that fits the existing editor,
reducing repeated setup and making consistent output the default.

## Reflection

Splitting create-vs-select by conceptual role removed a recurring source of
confusion. The pattern generalizes to other parts of the editor.
```

- [ ] **Step 4: Verify both case studies build and both appear on /work**

Run `npm run build`, then:
```bash
ls dist/work/cdn-3d-gallery/index.html dist/work/designer-flow-everviz/index.html
npm run preview &
sleep 2 && curl -s http://localhost:4321/work/ | grep -oE "CDN 3D Gallery|Designer Flow" | sort -u ; kill %1
```
Expected: both HTML files exist; grep prints both titles.

- [ ] **Step 5: Commit**

```bash
git add src/content/work
git commit -m "content: add CDN gallery and designer-flow case studies"
```

---

## Task 10: SEO, favicon, sitemap, and responsive pass

**Files:**
- Create: `public/favicon.svg`
- Modify: `astro.config.mjs` (set `site`, add sitemap)

- [ ] **Step 1: Add a simple favicon**

```bash
cd ~/Documents/portfolio
cat > public/favicon.svg <<'SVG'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#1a1a17"/><text x="16" y="22" font-family="Georgia, serif" font-size="18" fill="#f4efe6" text-anchor="middle">V</text></svg>
SVG
```

- [ ] **Step 2: Add sitemap integration**

```bash
npx astro add sitemap --yes
```

- [ ] **Step 3: Set `site` in `astro.config.mjs`**

Edit `astro.config.mjs` so the config includes the deployed URL (update the domain after the first Vercel deploy in Task 12):

```js
// astro.config.mjs
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://vera-portfolio.vercel.app',
  integrations: [mdx(), sitemap()],
});
```

- [ ] **Step 4: Verify build emits a sitemap**

Run `npm run build`, then `ls dist/sitemap-index.xml`. Expected: file exists.

- [ ] **Step 5: Responsive check**

Use the `run` skill to view home, work, and a case study at a narrow (≈375px) and wide viewport. Confirm grids collapse to one column and nothing overflows. Fix any overflow in the relevant component's `<style>` block.

- [ ] **Step 6: Commit**

```bash
git add astro.config.mjs public/favicon.svg package.json package-lock.json
git commit -m "feat: add favicon, sitemap, and SEO site config"
```

---

## Task 11: Create the public GitHub repo and push

**Files:** none (repo operation)

Per Vera's instruction, the repo is created and pushed only now — once real scaffolding exists.

- [ ] **Step 1: Confirm `gh` is authenticated**

Run:
```bash
gh auth status
```
Expected: shows a logged-in account. If not, tell Vera to run `! gh auth login` in the session.

- [ ] **Step 2: Create the public repo under VeJoTo and push**

```bash
cd ~/Documents/portfolio
gh repo create VeJoTo/vera-portfolio --public --source=. --remote=origin --push
```
Expected: repo created and the local `main` branch pushed.

- [ ] **Step 3: Verify**

Run:
```bash
gh repo view VeJoTo/vera-portfolio --web
```
Expected: opens the new public repo showing the pushed files.

---

## Task 12: Deploy to Vercel

**Files:** none (deploy operation)

- [ ] **Step 1: Deploy via Vercel's GitHub integration (preferred)**

Tell Vera to import `VeJoTo/vera-portfolio` at https://vercel.com/new. Vercel auto-detects Astro (build `astro build`, output `dist/`). No env vars needed. This wires auto-deploy on every push.

Alternative CLI path if Vera prefers:
```bash
cd ~/Documents/portfolio
npx vercel --prod
```

- [ ] **Step 2: Verify the live site**

Visit the Vercel URL. Confirm home, /work, both case studies, and /about all load, and the footer contact links work.

- [ ] **Step 3: Update `site` if the final domain differs**

If the production URL differs from `vera-portfolio.vercel.app`, update `site` in `astro.config.mjs`, then:
```bash
git add astro.config.mjs && git commit -m "chore: set production site URL" && git push
```

---

## Self-Review

- **Spec coverage:** Home/Work/Case-study/About/Contact-in-footer → Tasks 4–8. Reusable content-driven case-study template → Tasks 3, 7, 9. Easy to add case studies → Task 3 schema + Task 9 pattern. Astro + content collections + islands slot (liveEmbed) → Tasks 1, 3, 7. Central tokens → Task 2. Public repo VeJoTo/vera-portfolio, push only after scaffolding → Task 11. Vercel deploy → Task 12. Editorial/no-gradient visual → Tasks 2,4–8. SEO/fast/mobile → Tasks 4 (meta), 10. CV download → Task 8. All spec sections covered.
- **Placeholder scan:** Temporary assets (Unsplash covers, placeholder `cv.pdf`) are explicitly flagged as stand-ins with replacement noted — not unfinished plan steps. No TBDs in plan logic.
- **Type consistency:** `work` schema fields (`title, role, year, summary, tags, cover, featured, order, liveEmbed`) are used identically in `index.astro`, `work/index.astro`, `[...slug].astro`, and `CaseStudyCard.astro`. `entry.id` used consistently for routing and links. `getCollection('work')` / `render(entry)` match the Astro content-layer API.
```
