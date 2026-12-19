import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import { renderStaticPage } from "./src/app.js";
import { CATEGORIES, INDUSTRIES, BUSINESS_TYPES, CAREERS, CASE_STUDIES, BLOG_POSTS, slugify } from "./src/data.js";
import { LIBRARY_POSTS } from "./src/library-posts.js";
import { GUIDES } from "./src/guides.js";

const root = path.dirname(fileURLToPath(import.meta.url));
const domain = "https://marketersguide.org";
const ogImage = "https://user.uploads.dev/file/88e5e75d925699792209fc3c3937100f.jpg";
const appVersion = createHash("sha256").update(await readFile(path.join(root, "src", "app.js"))).digest("hex").slice(0, 12);
const template = await readFile(path.join(root, "index.html"), "utf8");
const posts = [...BLOG_POSTS, ...LIBRARY_POSTS.filter(post => !BLOG_POSTS.some(item => item.slug === post.slug))];
const routes = [];
const seen = new Set();

function addRoute(route, priority, changefreq = "monthly", noindex = false){
  if (seen.has(route)) throw new Error(`Duplicate route: ${route}`);
  seen.add(route);
  routes.push({ route, priority, changefreq, noindex });
}

function escapeHtml(value){
  return String(value).replace(/[&<>"]/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" }[char]));
}

function escapeXml(value){
  return String(value).replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&apos;" }[char]));
}

function seoBlock({ title, description, path: route, jsonLd }, noindex){
  const canonical = domain + route;
  const tags = [
    `<link rel="canonical" href="${escapeHtml(canonical)}">`,
    `<meta name="robots" content="${noindex ? "noindex,follow" : "index,follow"}">`,
    `<meta property="og:title" content="${escapeHtml(title)}">`,
    `<meta property="og:description" content="${escapeHtml(description)}">`,
    `<meta property="og:type" content="article">`,
    `<meta property="og:url" content="${escapeHtml(canonical)}">`,
    `<meta property="og:site_name" content="MarketersGuide.org">`,
    `<meta property="og:image" content="${escapeHtml(ogImage)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${escapeHtml(title)}">`,
    `<meta name="twitter:description" content="${escapeHtml(description)}">`,
    `<meta name="twitter:image" content="${escapeHtml(ogImage)}">`
  ];
  if (jsonLd?.length){
    const json = JSON.stringify(jsonLd).replace(/</g, "\\u003c");
    tags.push(`<script type="application/ld+json" id="jsonld">${json}</script>`);
  }
  return tags.join("\n");
}

function pageHtml(page, noindex){
  if (!page.seo?.title || !page.seo?.description) throw new Error("Missing page metadata");
  if (!page.html.includes("<h1>")) throw new Error(`Missing H1 for ${page.seo.path}`);
  if (page.html.includes("Loading the knowledge library")) throw new Error(`Shell-only page: ${page.seo.path}`);
  if (/href="#\//.test(page.html)) throw new Error(`Hash link remains on ${page.seo.path}`);

  const head = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(page.seo.title)}</title>`)
    .replace(/<script type="module" src="\/src\/app\.js(?:\?[^"]*)?"><\/script>/, `<script type="module" src="/src/app.js?v=${appVersion}"></script>`)
    .replace(/<link rel="canonical"[^>]*>\s*/gi, "")
    .replace(/<meta\s+(?:name|property)="(?:og:[^"]+|twitter:[^"]+|robots)"[^>]*>\s*/gi, "")
    .replace(/<script type="application\/ld\+json" id="jsonld">[\s\S]*?<\/script>\s*/gi, "")
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${escapeHtml(page.seo.description)}">\n${seoBlock(page.seo, noindex)}`);

  return head.replace(/<main\b[^>]*\bid="app"[^>]*>[\s\S]*?<\/main>/, `<main id="app" aria-live="polite" data-prerendered="true">${page.html}</main>`).replace(/[ \t]+$/gm, "");
}

function fileForRoute(route){
  const clean = route.replace(/^\/+|\/+$/g, "");
  return clean ? path.join(root, ...clean.split("/"), "index.html") : path.join(root, "index.html");
}

addRoute("/", 1.0, "weekly");
for (const category of CATEGORIES){
  addRoute(`/${category.slug}/`, 0.9, "weekly");
  for (const topic of category.topics){
    const route = `/${category.slug}/${slugify(topic)}/`;
    if (!GUIDES[`${category.slug}/${slugify(topic)}`]) throw new Error(`Missing guide content: ${route}`);
    addRoute(route, 0.8);
  }
}
for (const item of [...INDUSTRIES, ...BUSINESS_TYPES, ...CAREERS]) addRoute(`/${item.slug}/`, 0.7);
addRoute("/case-studies/", 0.7);
for (const item of CASE_STUDIES) addRoute(`/${item.slug}/`, 0.7);
addRoute("/blog/", 0.7, "weekly");
for (const post of posts) addRoute(`/blog/${post.slug}/`, 0.6);
addRoute("/sitemap/", 0.5, "weekly");
addRoute("/resources/", 0.6);
addRoute("/resources/marketing-plan/", 0.6);
addRoute("/resources/content-calendar/", 0.6);
addRoute("/resources/seo-audit-checklist/", 0.6);
addRoute("/resources/campaign-brief/", 0.6);
addRoute("/resources/buyer-persona/", 0.6);
addRoute("/resources/budget-allocator/", 0.6);
addRoute("/resources/creator-kit/", 0.6);
addRoute("/resources/desk-setup/", 0.6);
addRoute("/resources/reading-setup/", 0.6);
addRoute("/resources/gaming-laptops/", 0.6);
addRoute("/resources/software-picks/", 0.6);
addRoute("/about/", 0.5);
addRoute("/contact/", 0.5);
addRoute("/search/", 0, "monthly", true);
addRoute("/admin/", 0, "monthly", true);

for (const entry of routes){
  const page = renderStaticPage(entry.route);
  if (page.seo.path !== entry.route) throw new Error(`Canonical mismatch for ${entry.route}: ${page.seo.path}`);
  const output = fileForRoute(entry.route);
  await mkdir(path.dirname(output), { recursive: true });
  await writeFile(output, pageHtml(page, entry.noindex), "utf8");
}

const notFound = renderStaticPage("/404/");
await writeFile(path.join(root, "404.html"), pageHtml(notFound, true), "utf8");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.filter(entry => !entry.noindex).map(entry => `  <url><loc>${escapeXml(domain + entry.route)}</loc><lastmod>2026-12-19</lastmod><changefreq>${entry.changefreq}</changefreq><priority>${entry.priority.toFixed(1)}</priority></url>`).join("\n")}\n</urlset>\n`;
await writeFile(path.join(root, "sitemap.xml"), sitemap, "utf8");
await writeFile(path.join(root, "src", "sitemap.xml"), sitemap, "utf8");

const robots = `User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /search/\nDisallow: /wp-admin/\nDisallow: /wp-login.php\nDisallow: /wp-content/\nDisallow: /wp-includes/\nDisallow: /*.php\nDisallow: /category/\n\nSitemap: https://marketersguide.org/sitemap.xml\n`;
await writeFile(path.join(root, "robots.txt"), robots, "utf8");
await writeFile(path.join(root, "src", "robots.txt"), robots, "utf8");

console.log(`Built ${routes.length} static pages, including ${CATEGORIES.reduce((total, category) => total + category.topics.length, 0)} guides.`);
