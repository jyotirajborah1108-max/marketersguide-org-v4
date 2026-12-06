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
sitemap, custom 404, and an admin CMS. Zero dependencies, no build step, no backend.

**Live state:** fully working. Home → discipline → topic → search → admin flows
all verified on desktop (1280px) and mobile (390px), error-free console.

## 2. File map (read in this order)

1. `main.pjs` — site config + `$meta` (title, description, tags). Perchance lists;
   keep presentation out. Top-level names become page globals.
2. `index.html` — **shell only**: header/mega-menu, search box, `<main id="app">`,
   footer, ALL global CSS in one `<style>` block. No page content. Loads
   `src/app.js` as a module.
3. `src/data.js` — **content registry (the CMS).** Categories, topics, industries,
   business types, careers, case studies, journal posts. Adding an item here
   auto-updates nav, search, sitemap, related-links, router. Journal = 6 originals
   here + 30 supporting posts merged at runtime from `src/library-posts.js`.
   Trust: `#/about/` editorial-standard page linked from every byline + footer.
   `topicMeta()` hand-tunes the 9 VALIDATE money pages (CTR titles/metas).
4. `src/content.js` — body generator: `directAnswer/keyConcepts/stepsFor/
   examplesFor/mistakesFor/faqsFor/topicMeta/relatedTopics`. Edit to change the
   voice of all 277 pages at once.
5. `src/app.js` — hash router + 5 templates (`renderHome/Category/Topic/
   BlogPost/Case`), `searchAll()`, `renderSearch`, `renderSitemap`,
   `renderResources`, `renderAdmin` (localStorage drafts + JSON export), `setSEO()`.
6. `src/SEO-DOCTRINE.md` — the 12 SEO fundamentals every guide must agree with.
   Consult before writing or editing any SEO content.
7. `scratch/` — private scratch space (screenshots, zips, notes). Never ships.

## 3. URL scheme (hash-routed SPA)

`#/` home · `#/<discipline>/` (e.g. `#/seo/`) · `#/<discipline>/<topic>/`
(e.g. `#/seo/keyword-research/`) · `#/<industry>/` (e.g. `#/saas-marketing/`) ·
`#/case-studies/` + `#/<case>/` · `#/blog/` + `#/blog/<slug>/` ·
`#/search?q=&f=` · `#/sitemap/` · `#/resources/` · `#/admin/`.

Topic slugs are derived via `slugify()` in `src/data.js`; duplicates across
disciplines are safe (URL always includes the discipline). Canonical tags point
to `https://marketersguide.org/#<path>`; on real hosting, rewrite clean paths
(`/seo/keyword-research/`) to the hash form.

## 4. Environment gotchas (Perchance — read before touching anything)

- **Preview iframe hash is `#edit`.** The router treats `edit` as home
  (`route()` first branch). Never "fix" this; real users get `#/` or clean URLs.
- **Your edits do NOT reach the live page until `page_refresh`** (or `page_eval`
  with `reload:true`). `pendingSrcChanges:true` in a result = you're testing stale code.
- **Never put literal `[...]` or `{a|b}` patterns in index.html text nodes** —
  the Perchance engine evaluates them as template code. All dynamic text must be
  injected via JS (`src/*.js` files are safe; only inline HTML text is parsed).
- **Module scripts:** page JS lives in `src/app.js` (`type="module"`). `root.*`
  globals from `main.pjs` are available but this app doesn't need them.
- **Verify with `page_eval`:** set hash, wait ~350ms, assert `h1`/counts; check
  `consoleOutput` is empty. **Look at pixels** for visual work: capture via the
  snapshot helper to `scratch/shots/*.png` + `read_image`, at 1280×900 AND 390×844
  (`set_viewport_size`). Reset viewport when done.
- **No emojis** in UI unless the user asks. Fonts: system stacks only (no webfont
  payload). jQuery/frameworks: do not add — vanilla only.

## 5. Conventions

- Content in `data.js`, presentation in `index.html`/`app.js` — never mix.
- CSS: component classes (`.card .chiplink .answer .toc .defs .steps .ticks
  .faqs .facts .results .nl`) live in `index.html`'s `<style>`; reuse, don't Fork.
- SEO: every new route MUST call `setSEO({title, description, path, jsonLd})`
  with breadcrumbs; FAQs should emit `FAQPage` JSON-LD like `renderTopic` does.
- Max URL depth is 2 levels. One H1 per route. Chips/cards link relatively (`#/...`).

## 6. How to do common tasks

| Task | Steps |
|---|---|
| Add a guide | Append topic string to `topics[]` in `src/data.js` → refresh → check search/sitemap |
| Add industry/case/post | Append object to the array in `src/data.js` (+ footer link in `index.html` if wanted) |
| Hand-write a flagship guide | Add/edit entry in `src/guides.js` keyed `"<catSlug>/<topicSlug>"` (`getGuide()` renders it automatically; all 277 follow this shape) — use `#/admin/` drafts only for non-flagship community pages |
| Change all guides' voice | Edit generator fns in `src/content.js` |
| New page type | Add `render*()` + branch in `route()` + `setSEO` + sitemap entry |
| New global style | Extend `<style>` in `index.html`, reuse existing tokens (`--paper --ink --accent --accent2`) |
| Refresh dashboard | Open `src/tools/refresh-dashboard.html` (internal, unlisted; logic in `refresh-dashboard.js` — inline scripts were removed after the engine mangled `[...]`/`||` syntax): Planner-scored 277-row table, filters, per-page in-body-link checklist, merge panel, re-score via pasted Planner CSV |

## 7. Suggested roadmap (not started)

- All 277 topic guides complete (Nov 2026 content fill, all at v2 depth standard)
- Real CMS persistence (kv-plugin or server-plugin) replacing localStorage drafts
- `src/sitemap.xml` + `robots.txt` static files for the production host
- Reading progress bar, estimated read time (never invented per-page dates — see `LIBRARY_EDITION`)
- Newsletter provider wiring (currently browser-local demo list `mg_newsletter_list`)
- OG social card image (`$meta.image`, max 5 MiB) + favicon
- Pagination/analytics/Search Console hooks, print stylesheet for guides
- Comments (`comments-plugin`) on journal posts; AI glossary helper (`ai-text-plugin`)

## 8. Definition of done (every task)

1. `page_refresh` → console empty, no `perchanceErrors`.
2. Exercise the route(s): hash-navigate, assert H1/counts via `page_eval`.
3. Visual check via screenshot at desktop + mobile for anything UI-facing.
4. Update this README if architecture or workflow changed.


## Wave 1 refresh (2026-11-29)
9 VALIDATE money pages deepened in place: 7 new deep sections, 4 new worked examples,
UP/DOWN/inbound sentence links via markdown rendered by rich() in app.js, journal deep links
in the Part-of box, collection meta title-case fix. No new routes; sitemap still 365 URLs.

## Google-readiness pass (2026-12-01)
Unified renderer (one app.js for preview hash-mode + production clean-URL/static build),
unique front-loaded titles/metas (12 disambiguated cross-discipline titles), FAQ/Article/
Breadcrumb JSON-LD, clean sitemap + robots. Static output emulated for all 365 routes.

## Full-discipline outrank rollout (2026-12-07, staged — push pending)
All 277 guides upgraded to the same standard: Reviewed December 2026 (byline +
dateModified), tuned `(2026)` + hook titles/metas, +2 sections, +1 deep dive,
+2 mistakes, +2 FAQs, 3 sources each. Full 369-page static rebuild passes all
guards (H1 x1, no hash leaks, canonical match, 366-URL sitemap).