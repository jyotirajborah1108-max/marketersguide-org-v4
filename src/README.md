# MarketersGuide.org — AI Builder Handover README

> Give this file (plus the repo) to any AI agent to continue building. It contains
> everything needed: what exists, how it fits together, environment gotchas,
> and how to verify work.

## 1. What this project is

**MarketersGuide.org — "Understand Marketing. Master the Discipline."**
A structured marketing knowledge platform, not a blog: 15 disciplines, 277
guide pages (all 277 fully hand-written expert guides in `src/guides.js`,
all at v2 depth: key takeaways, 4 deep sections, worked examples, toolkit,
7 FAQs), 25 industry/business/career playbooks (full depth in
`src/collections.js`), 8 career pages covered by the same 25, 6 case studies
with moves and lessons, 36 journal articles (6 originals + 30 supporting
angles in `src/library-posts.js`, 2 per discipline, each linking back UP to
its pillar), copyable templates, site-wide search,
sitemap, custom 404, and an admin CMS. Zero runtime dependencies, a zero-dependency
Node static build, and no backend.

**Live state:** fully working. Home → discipline → topic → search → admin flows
all verified on desktop (1280px) and mobile (390px), error-free console.

## 2. File map (read in this order)

1. `main.pjs` — site config + `$meta` (title, description, tags). Perchance lists;
   keep presentation out. Top-level names become page globals.
2. `build.mjs` — zero-dependency static generator. Imports the same renderer as the browser, writes every route to a real `<route>/index.html`, and generates `sitemap.xml`, `robots.txt`, and `404.html`.
3. `index.html` — generated homepage plus shared header/mega-menu, search box, `<main id="app">`, footer, and ALL global CSS. Page content is present in the HTML before JavaScript runs.
4. `src/data.js` — **content registry (the CMS).** Categories, topics, industries,
   business types, careers, case studies, journal posts. Adding an item here
   auto-updates nav, search, sitemap, related-links, router. Journal = 6 originals
   here + 30 supporting posts merged at runtime from `src/library-posts.js`.
   Trust: `/about/` editorial-standard page linked from every byline + footer.
   `topicMeta()` hand-tunes the 9 VALIDATE money pages (CTR titles/metas).
5. `src/content.js` — body generator: `directAnswer/keyConcepts/stepsFor/
   examplesFor/mistakesFor/faqsFor/topicMeta/relatedTopics`. Edit to change the
   voice of all 277 pages at once.
6. `src/app.js` — shared page templates, clean-path client enhancement, exported
   static renderer, `searchAll()`, `renderSearch`, `renderSitemap`,
   `renderResources`, `renderAdmin` (localStorage drafts + JSON export), `setSEO()`.
7. `src/SEO-DOCTRINE.md` — the 12 SEO fundamentals every guide must agree with.
   Consult before writing or editing any SEO content.
8. `scratch/` — private scratch space (screenshots, zips, notes). Never ships.

## 3. URL scheme (static pages with clean paths)

`/` home · `/<discipline>/` (e.g. `/seo/`) · `/<discipline>/<topic>/`
(e.g. `/seo/keyword-clustering/`) · `/<industry>/` (e.g. `/saas-marketing/`) ·
`/case-studies/` + `/<case>/` · `/blog/` + `/blog/<slug>/` ·
`/search/?q=&f=` · `/sitemap/` · `/resources/` · `/about/` · `/admin/`.

Every public route is generated as a real `index.html` with its full body, unique
title/description, canonical, Open Graph tags, and JSON-LD in the initial HTML.
Legacy `#/...` links redirect to the equivalent clean path in the browser.
Topic slugs are derived via `slugify()` in `src/data.js`; duplicates across
disciplines are safe because the URL includes the discipline.

## 4. Build and hosting

- Run `npm run build` (Node 18+) after any content or template change. The build
  writes deployable files into the repository root; there is no `dist/` folder.
- Hostinger serves `<route>/index.html` directly at the clean URL. Deploy the
  generated route folders plus `index.html`, `404.html`, `sitemap.xml`,
  `robots.txt`, and `src/`.
- **Template source of truth: this repository only.** Copies in other workspaces are stale snapshots; edit `src/app.js` and `index.html` here, run `npm run build`, and deploy from this repo.
- Crawlers do not need JavaScript: disable JS or fetch the HTML directly and the
  complete guide body, metadata, canonical, and internal links must be present.
- `main.pjs` is legacy Perchance configuration. The static build does not use it.
- Fonts stay on system stacks; no frameworks or runtime dependencies are added.

## 5. Conventions

- Content in `data.js`, presentation in `index.html`/`app.js` — never mix.
- CSS: component classes (`.card .chiplink .answer .toc .defs .steps .ticks
  .faqs .facts .results .nl`) live in `index.html`'s `<style>`; reuse, don't Fork.
- SEO: every new route MUST call `setSEO({title, description, path, jsonLd})`
  with breadcrumbs; FAQs should emit `FAQPage` JSON-LD like `renderTopic` does.
- Max URL depth is 2 levels. One H1 per route. Chips/cards link to clean paths (`/...`).

## 6. How to do common tasks

| Task | Steps |
|---|---|
| Add a guide | Append topic string to `topics[]` in `src/data.js`, add its `src/guides.js` entry, run `npm run build`, then fetch the generated HTML with JS disabled |
| Add industry/case/post | Append object to the array in `src/data.js` (+ footer link in `index.html` if wanted), then run `npm run build` |
| Hand-write a flagship guide | Add/edit entry in `src/guides.js` keyed `"<catSlug>/<topicSlug>"` (`getGuide()` renders it automatically; all 277 follow this shape) — use `/admin/` drafts only for non-flagship community pages |
| Change all guides' voice | Edit generator fns in `src/content.js` |
| New page type | Add `render*()` + branch in `renderPath()` + `setSEO` + route entry in `build.mjs`, then rebuild |
| New global style | Extend `<style>` in `index.html`, reuse existing tokens (`--paper --ink --accent --accent2`) |
| Refresh dashboard | Open `src/tools/refresh-dashboard.html` (internal, unlisted; logic in `refresh-dashboard.js` — inline scripts were removed after the engine mangled `[...]`/`||` syntax): Planner-scored 277-row table, filters, per-page in-body-link checklist, merge panel, re-score via pasted Planner CSV |

## 7. Suggested roadmap (not started)

- Real CMS persistence (server-backed) replacing localStorage drafts
- Reading progress bar, estimated read time (never invented per-page dates — see `LIBRARY_EDITION`)
- Newsletter provider integration, if a signup form is reintroduced
- Named author bios with verifiable credentials, page imagery with useful alt text, and a favicon
- Pagination/analytics/Search Console hooks, print stylesheet for guides
- Comments (`comments-plugin`) on journal posts; AI glossary helper (`ai-text-plugin`)

## 8. Definition of done (every task)

1. `npm run build` completes and regenerates every public route.
2. Fetch a generated page with JavaScript disabled; assert its H1, body content,
   unique title/description, canonical, and clean internal links are in the HTML.
3. Exercise the route(s) in a browser; assert no console errors and check desktop
   plus mobile screenshots for UI-facing changes.
4. Update this README if architecture or workflow changed.
