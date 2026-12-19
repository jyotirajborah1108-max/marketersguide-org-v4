/* MarketersGuide.org — static-rendered pages with client-side enhancement. */
import { CATEGORIES, INDUSTRIES, BUSINESS_TYPES, CAREERS, CASE_STUDIES, BLOG_POSTS, slugify } from "./data.js";
import { COLLECTION_GUIDES } from "./collections.js";
import { LIBRARY_POSTS } from "./library-posts.js";
BLOG_POSTS.push(...LIBRARY_POSTS.filter(p => !BLOG_POSTS.some(b => b.slug === p.slug)));
const TAG_PILLAR = {Foundations:"marketing-fundamentals",Strategy:"marketing-strategy",Research:"market-research",Digital:"digital-marketing",SEO:"seo",PPC:"ppc",Content:"content-marketing",Social:"social-media-marketing",Email:"email-marketing",Branding:"branding",Advertising:"advertising",Conversion:"sales-conversion",Analytics:"marketing-analytics",Martech:"martech-ai",Frameworks:"marketing-frameworks",Careers:"marketing-fundamentals"};
function pillarOfPost(p){ return TAG_PILLAR[p.tag] || "marketing-fundamentals"; }
function relatedPostsFor(catSlug, n=3){
  const primary = BLOG_POSTS.filter(p => pillarOfPost(p) === catSlug);
  if (primary.length >= n) return primary.slice(0, n);
  const rest = BLOG_POSTS.filter(p => pillarOfPost(p) !== catSlug);
  return [...primary, ...rest].slice(0, n);
}
import { directAnswer, keyConcepts, stepsFor, examplesFor, mistakesFor, faqsFor, openerFor, topicMeta, relatedTopics, topicMapFor, clusterOf, LIBRARY_EDITION, authorityLinks } from "./content.js";
import { getGuide } from "./guides.js";
import { TOOLS, WEEK_FIELDS } from "./tools-defs.js";
import { PICK_PAGES, BOOK_PICKS, amazonLink } from "./products.js";
import { GUIDE_INTENT } from "./intent.js";
import { searcherIntentFor } from "./searcher-intent.js";
const INTENT_LABEL = { informational:"learn how it works", commercial:"compare options", transactional:"do or use something", navigational:"find your way around" };
function smTip(kw, intent){ return `Target: ${kw} · Intent: ${intent} (${INTENT_LABEL[intent] || intent})`; }
function smGuideLink(cat, t){
  const key = cat.slug + "/" + slugify(t);
  const meta = GUIDE_INTENT[key] || [t.toLowerCase(), "informational"];
  let extra = "", wantsAttr = "";
  try {
    const si = searcherIntentFor(cat.slug, t, getGuide(cat.slug, slugify(t)), meta[1]);
    extra = " — " + si.wants.slice(0, 2).join("; ");
    wantsAttr = ` data-wants="${si.wants.slice(0, 3).join(" | ").replace(/"/g, "&quot;")}"`;
  } catch { /* static fallback: keep funnel-only tip */ }
  const tip = (smTip(meta[0], meta[1]) + extra).replace(/"/g, "&quot;");
  return `<a class="chiplink" href="${LINK}/${key}/" title="${tip}" data-intent="${meta[1]}" data-keyword="${meta[0].replace(/"/g, "&quot;")}"${wantsAttr}>${t}</a>`;
}
function smLink(href, text, kw, intent){
  return `<a class="chiplink" href="${href}" title="${smTip(kw, intent).replace(/"/g, "&quot;")}" data-intent="${intent}" data-keyword="${kw.replace(/"/g, "&quot;")}">${text}</a>`;
}

const isBrowser = typeof window !== "undefined" && typeof document !== "undefined";
const $ = (s, r=document) => r.querySelector(s);
let app = isBrowser ? $("#app") : { innerHTML:"", querySelectorAll:()=>[] };
let seoOutput = null;
const DOMAIN = "https://marketersguide.org";
const inPerchance = isBrowser && (typeof window.generatorName !== "undefined" || /\.perchance\.org$/.test(location.hostname));
let LINK = inPerchance ? "#" : "";
export function __setLinkPrefix(v){ LINK = v; }
let currentPath = "/"; // updated in setSEO; auto-linking skips self-links

/* ---------- custom pages (admin CMS, localStorage) ---------- */
function getCustom(){
  if (!isBrowser) return [];
  try { return JSON.parse(localStorage.getItem("mg_custom_pages") || "[]"); } catch { return []; }
}
function topicIndex(){
  const map = new Map(); // "catSlug/topicSlug" -> {category, topic}
  for (const c of CATEGORIES) for (const t of c.topics) map.set(c.slug + "/" + slugify(t), { category:c, topic:t, custom:null });
  for (const p of getCustom()) if (p.cat && p.slug) {
    const c = CATEGORIES.find(x => x.slug === p.cat) || { slug:p.cat, title:p.catTitle || p.cat, tagline:"", description:"", topics:[] };
    map.set(p.cat + "/" + p.slug, { category:c, topic:p.title, custom:p });
  }
  return map;
}

/* ---------- SEO ---------- */
const OG_IMAGE = "https://user.uploads.dev/file/88e5e75d925699792209fc3c3937100f.jpg";
function setSEO({ title, description, path, jsonLd }){
  currentPath = path || currentPath;
  if (seoOutput){ seoOutput = { title, description, path, jsonLd }; return; }
  document.title = title;
  let m = document.querySelector('meta[name="description"]');
  if (!m){ m = document.createElement("meta"); m.name = "description"; document.head.appendChild(m); }
  m.content = description;
  let c = document.querySelector('link[rel="canonical"]');
  if (!c){ c = document.createElement("link"); c.rel = "canonical"; document.head.appendChild(c); }
  c.href = DOMAIN + path;
  const pathname = new URL(path, DOMAIN).pathname;
  let robots = document.querySelector('meta[name="robots"]');
  if (!robots){ robots = document.createElement("meta"); robots.name = "robots"; document.head.appendChild(robots); }
  robots.content = ["/search/", "/admin/", "/404/", "/sitemap/"].includes(pathname) ? "noindex,follow" : "index,follow";
  const og = [["og:title",title],["og:description",description],["og:type","article"],["og:url",DOMAIN+path],["og:site_name","MarketersGuide.org"],["og:image",OG_IMAGE]];
  for (const [p,content] of og){ let t = document.querySelector(`meta[property="${p}"]`); if(!t){ t=document.createElement("meta"); t.setAttribute("property",p); document.head.appendChild(t);} t.content = content; }
  const tw = [["twitter:card","summary_large_image"],["twitter:title",title],["twitter:description",description],["twitter:image",OG_IMAGE]];
  for (const [n,content] of tw){ let t = document.querySelector(`meta[name="${n}"]`); if(!t){ t=document.createElement("meta"); t.name = n; document.head.appendChild(t);} t.content = content; }
  $("#jsonld")?.remove();
  if (jsonLd){ const s = document.createElement("script"); s.type = "application/ld+json"; s.id = "jsonld"; s.textContent = JSON.stringify(jsonLd); document.head.appendChild(s); }
  window.scrollTo({top:0});
}
const orgLd = { "@context":"https://schema.org", "@type":"Organization", name:"Marketers Guide", url:DOMAIN+"/", slogan:"Understand Marketing. Master the Discipline.", sameAs:[] };
function crumbLd(items){
  return [orgLd, { "@context":"https://schema.org", "@type":"BreadcrumbList", itemListElement: items.map((it,i)=>({ "@type":"ListItem", position:i+1, name:it.name, item:DOMAIN+it.path })) }];
}

/* ---------- shared chrome ---------- */
function catCard(c){
  return `<a class="card" href="${LINK}/${c.slug}/"><span class="card-num">${c.num}</span><h3>${c.title}</h3><p>${c.tagline}</p><span class="card-meta">${c.topics.length} guides →</span></a>`;
}
function topicLink(cat, t){
  return `<a class="chiplink" href="${LINK}/${cat.slug}/${slugify(t)}/">${t}</a>`;
}
function breadcrumbs(items){
  return `<nav class="crumbs" aria-label="Breadcrumb"><ol>${items.map((it,i)=>`<li>${it.href?`<a href="${it.href}">${it.name}</a>`:`<span aria-current="page">${it.name}</span>`}${i<items.length-1?'<span class="sep">›</span>':""}</li>`).join("")}</ol></nav>`;
}
function faqBlock(faqs){
  return `<section class="block"><h2 id="faqs">Frequently asked questions</h2><div class="faqs">${faqs.map(f=>`<details><summary>${rich(f.q)}</summary><p>${rich(f.a)}</p></details>`).join("")}</div></section>`;
}
function libraryCta(){
  return `<section class="block nl"><h2>Put the ideas to work</h2><p>Move from reference to action with practical templates, campaign evidence and the editorial standard behind the library.</p><div class="cta-links"><a href="${LINK}/resources/">Browse practical templates →</a><a href="${LINK}/case-studies/">Read case studies →</a><a href="${LINK}/about/">How we write →</a></div></section>`;
}

/* ---------- pages ---------- */
function renderHome(){
  const total = CATEGORIES.reduce((a,c)=>a+c.topics.length,0);
  setSEO({ title:"Marketing Guide (2026): 277 Free Guides Across 15 Disciplines | MarketersGuide.org", path:"/",
    description:`The complete marketing guide: 277 in-depth guides across 15 disciplines — strategy, SEO, content, email, analytics — with methods, examples and FAQs.`,
    jsonLd:[orgLd,{"@context":"https://schema.org","@type":"WebSite",name:"MarketersGuide.org",url:DOMAIN+"/",potentialAction:{"@type":"SearchAction",target:DOMAIN+"/search/?q={query}", "query-input":"required name=query"}}] });
  const HOME_ORDER = ["marketing-fundamentals","content-marketing","martech-ai","digital-marketing","sales-conversion","market-research","advertising","branding","social-media-marketing","ppc","marketing-strategy","marketing-frameworks","marketing-analytics","seo","email-marketing"];
  const orderedCats = [...CATEGORIES].sort((a,b)=>HOME_ORDER.indexOf(a.slug)-HOME_ORDER.indexOf(b.slug));
  app.innerHTML = `
  <section class="hero"><div class="wrap">
    <p class="eyebrow">The complete marketing knowledge platform</p>
    <h1>Understand Marketing.<br>Master the Discipline.</h1>
    <p class="lede">Fifteen disciplines, ${total} structured guides, 25 industry and career playbooks, ${BLOG_POSTS.length} journal articles and case studies — organised as one interconnected library, from first principles to advanced practice.</p>
    <div class="searchbig"><input id="heroQ" type="search" placeholder="Search ${total} guides — try “positioning”, “keyword research”, “CAC”…" aria-label="Search guides"><button id="heroGo">Search</button><div id="heroSug" class="sug"></div></div>
    <div class="hero-stats"><div><b>15</b><span>disciplines</span></div><div><b>${total}</b><span>knowledge guides</span></div><div><b>25</b><span>industry playbooks</span></div><div><b>${BLOG_POSTS.length}</b><span>journal articles</span></div></div>
  </div></section>
  <div class="wrap">
    <section class="block" id="start-here"><div class="sechead"><h2>Start here: three essential guides</h2><a href="${LINK}/sitemap/">Browse all ${total} guides →</a></div>
      <p>New to the library? These three flagship guides show how to connect an offer to its market, organise search demand and judge the cost of growth.</p>
      <div class="grid3">
        <a class="card" href="${LINK}/marketing-fundamentals/marketing-mix-4ps/"><span class="card-num">Foundations</span><h3>Marketing Mix (4Ps)</h3><p>Audit product, price, place and promotion as one coherent system, then find the lever constraining growth.</p><span class="card-meta">Read the flagship guide →</span></a>
        <a class="card" href="${LINK}/seo/keyword-clustering/"><span class="card-num">SEO</span><h3>Keyword Clustering</h3><p>Use SERP overlap to group keywords by intent, choose one parent URL and prevent cannibalisation.</p><span class="card-meta">Read the flagship guide →</span></a>
        <a class="card" href="${LINK}/marketing-analytics/customer-acquisition-cost/"><span class="card-num">Analytics</span><h3>Customer Acquisition Cost</h3><p>Count the full cost of winning a customer, judge payback and LTV:CAC, and lower CAC structurally.</p><span class="card-meta">Read the flagship guide →</span></a>
      </div></section>
    <section class="block"><div class="sechead"><h2>Popular right now</h2><a href="${LINK}/sitemap/">Full sitemap →</a></div>
      <p>What readers search for most this month.</p>
      <div class="chips"><a class="chiplink" href="${LINK}/marketing-strategy/">Marketing strategies</a><a class="chiplink" href="${LINK}/marketing-skills/">How to improve marketing skills</a><a class="chiplink" href="${LINK}/content-marketing/content-creation/">Content creation guide</a><a class="chiplink" href="${LINK}/email-marketing/email-marketing/">Email marketing guide</a><a class="chiplink" href="${LINK}/social-media-marketing/influencer-marketing/">Influencer marketing guide</a><a class="chiplink" href="${LINK}/marketing-fundamentals/b2b-marketing/">B2B marketing</a></div></section>
    <section class="block"><div class="sechead"><h2>Explore the 15 disciplines</h2><a href="${LINK}/sitemap/">Full sitemap →</a></div>
      <div class="grid">${orderedCats.map(catCard).join("")}</div></section>
    <section class="block split">
      <div><h2>Start with a learning path</h2>
      <ol class="paths">
        <li><b>Foundations first:</b> <a href="${LINK}/marketing-fundamentals/">Marketing Fundamentals</a> → <a href="${LINK}/market-research/">Research &amp; Behaviour</a> → <a href="${LINK}/marketing-strategy/">Strategy &amp; Planning</a></li>
        <li><b>Go digital:</b> <a href="${LINK}/digital-marketing/">Digital Marketing</a> → <a href="${LINK}/seo/">SEO</a> → <a href="${LINK}/content-marketing/">Content</a> → <a href="${LINK}/social-media-marketing/">Social</a> → <a href="${LINK}/email-marketing/">Email</a></li>
        <li><b>Build the brand:</b> <a href="${LINK}/branding/">Branding</a> → <a href="${LINK}/advertising/">Advertising</a> → <a href="${LINK}/sales-conversion/">Conversion</a> → <a href="${LINK}/marketing-analytics/">Analytics</a></li>
        <li><b>Think in models:</b> <a href="${LINK}/marketing-frameworks/">Frameworks &amp; Theories</a> → <a href="${LINK}/martech-ai/">Martech &amp; AI</a></li>
      </ol></div>
      <div><h2>Marketing by industry</h2><div class="chips">${INDUSTRIES.map(i=>`<a class="chiplink" href="${LINK}/${i.slug}/">${i.title}</a>`).join("")}</div>
      <h2 style="margin-top:1.2rem">By business type</h2><div class="chips">${BUSINESS_TYPES.map(i=>`<a class="chiplink" href="${LINK}/${i.slug}/">${i.title}</a>`).join("")}</div></div>
    </section>
    <section class="block"><div class="sechead"><h2>Case studies</h2><a href="${LINK}/case-studies/">All case studies →</a></div>
      <div class="grid3">${CASE_STUDIES.slice(0,3).map(caseCard).join("")}</div></section>
    <section class="block"><div class="sechead"><h2>From the journal</h2><a href="${LINK}/blog/">All articles →</a></div>
      <div class="grid3">${BLOG_POSTS.slice(0,3).map(blogCard).join("")}</div></section>
    <section class="block" id="editorial-standard"><div class="sechead"><h2>Evidence you can inspect</h2><a href="${LINK}/about/">How we write →</a></div>
      <p>Prepared by the Marketers Guide editorial team, this is a reference library rather than a stream of hot takes. Flagship guides show their reference edition, reading time and cited sources so you can check the evidence behind the advice.</p>
      <div class="facts">
        <div><b>Clear provenance</b><span>Organisation-level bylines identify the editorial team and the guide's place in the library.</span></div>
        <div><b>Dated reference</b><span>The ${LIBRARY_EDITION} edition is stated on flagship guides, articles and case studies.</span></div>
        <div><b>Cited sources</b><span>Flagship guides list authoritative sources alongside definitions, methods and further reading.</span></div>
        <div><b>Applied evidence</b><span>Worked examples and case studies connect frameworks to decisions, execution and results.</span></div>
      </div></section>
    ${libraryCta()}
    <section class="block"><h2>How this library is organised</h2>
      <p>Each discipline is a <b>landing page</b> (overview + navigation) → containing <b>pillar guides</b> (comprehensive topics) → supported by <b>focused pages</b> (single questions, methods, tools) → extended by <b>articles and case studies</b>. Every page links up to its parent and sideways to genuinely related ideas, so you can read linearly or follow curiosity.</p>
      <p><a href="${LINK}/sitemap/">Browse the full sitemap</a> · <a href="${LINK}/resources/">Templates &amp; resources</a> · <a href="${LINK}/about/">Editorial standard</a></p></section>
  </div>`;
  bindSearchHero();
}
function caseCard(cs){ return `<a class="card" href="${LINK}/${cs.slug}/"><span class="card-num">Case</span><h3>${cs.title}</h3><p>${cs.description}</p><span class="card-meta">${cs.result} →</span></a>`; }
function blogCard(b){ return `<a class="card" href="${LINK}/blog/${b.slug}/"><span class="card-num">${b.tag}</span><h3>${b.title}</h3><p>${b.excerpt}</p><span class="card-meta">Read article →</span></a>`; }

const HUB_META = {
  "marketing-strategy": ["Marketing Strategies (2026): 16 Playbooks That Work | MarketersGuide.org", "16 in-depth marketing strategy guides: planning, positioning, go-to-market, budgets — with methods, examples and FAQs."],
  "marketing-frameworks": ["Marketing Frameworks (2026): STP, 4Ps, Ansoff + More | MarketersGuide.org", "Classic marketing models that still work: STP, 4Ps, Ansoff, Porter — each explained with a worked example and FAQs."]
};
function renderCategory(slug){
  const c = CATEGORIES.find(x => x.slug === slug); if (!c) return render404();
  const others = CATEGORIES.filter(x => x.slug !== slug);
  const rel = CATEGORIES[(CATEGORIES.indexOf(c)+3)%CATEGORIES.length];
  const hubMeta = HUB_META[c.slug];
  setSEO({ title: hubMeta ? hubMeta[0] : `${c.title} Guides | MarketersGuide.org`, path:`/${c.slug}/`,
    description: hubMeta ? hubMeta[1] : `${c.topics.length} in-depth ${c.title.replace(/\s*\(.*?\)\s*/g, "").toLowerCase()} guides with definitions, method, examples and FAQs.`,
    jsonLd: crumbLd([{name:"Home",path:"/"},{name:c.title,path:`/${c.slug}/`}]) });
  app.innerHTML = `<div class="wrap">${breadcrumbs([{name:"Home",href:LINK+"/"},{name:c.title}])}
  <p class="eyebrow">Discipline ${c.num} of 15</p><h1>${c.title}</h1>
  <p class="lede">${rich(c.description)}</p>${paras(c.overview)}
  <div class="toc"><b>On this page</b> · <a href="#guides">All ${c.topics.length} guides</a>${topicMapFor(c.slug) ? ' · <a href="#topical-map">Topical map</a>' : ''} · <a href="#featured">Featured</a> · <a href="#faqx">FAQs</a> · <a href="#next">Keep learning</a></div>
  <section class="block" id="guides"><h2>All ${c.title} guides</h2><div class="chips big">${c.topics.map(t=>topicLink(c,t)).join("")}</div></section>
  ${topicMapSection(c)}
  <section class="block" id="featured"><div class="sechead"><h2>Featured guides</h2></div><div class="grid3">${c.topics.slice(0,3).map(t=>featTopic(c,t)).join("")}</div></section>
  <section class="block"><h2>How to use this discipline</h2><ol class="steps"><li><b>Read the overviews first</b> — the first three guides define the vocabulary everything else assumes.</li><li><b>Go deep on one problem</b> — pick the guide matching your current task, apply its steps, then return.</li><li><b>Connect sideways</b> — each guide links to the ${rel.title} discipline and other neighbours where ideas overlap.</li></ol></section>
  <section class="block" id="faqs"><h2 id="faqx">Frequently asked questions</h2><div class="faqs">
    <details><summary>Where does ${c.title.toLowerCase()} sit in the marketing process?</summary><p>It sits between insight and execution: research feeds it, strategy directs it, and measurement proves it. Read it alongside <a href="${LINK}/${rel.slug}/">${rel.title}</a> to see the handoffs.</p></details>
    <details><summary>I'm a beginner — where do I start?</summary><p>Start with the first three guides listed above, then <a href="${LINK}/marketing-fundamentals/">Marketing Fundamentals</a> if any vocabulary feels unfamiliar. Apply each guide to one real example as you read.</p></details>
    <details><summary>How is this different from blog advice?</summary><p>These are structured reference guides: defined scope, prerequisites, steps, examples and further reading — designed to stay correct for years, not chase this week's tactic.</p></details></div></section>
  <section class="block" id="next"><h2>From the journal — ${c.title} in practice</h2><div class="grid3">${relatedPostsFor(c.slug,3).map(blogCard).join("")}</div>
  <p class="tiny"><a href="${LINK}/blog/">All journal articles →</a></p></section>
  <section class="block" id="next2"><h2>Keep learning</h2><div class="grid">${[rel, CATEGORIES[(CATEGORIES.indexOf(c)+1)%CATEGORIES.length]].map(catCard).join("")}</div>
  <p class="tiny">Other disciplines: ${others.slice(0,8).map(o=>`<a href="${LINK}/${o.slug}/">${o.title}</a>`).join(" · ")} · <a href="${LINK}/sitemap/">full sitemap</a></p></section></div>`;
}
function featTopic(c,t){
  return `<a class="card" href="${LINK}/${c.slug}/${slugify(t)}/"><h3>${t}</h3><p>${directAnswer(t,c).slice(0,140)}…</p><span class="card-meta">Read guide →</span></a>`;
}
function topicMapSection(c){
  const m = topicMapFor(c.slug); if (!m) return "";
  const titleOf = (s)=> c.topics.find(x=>slugify(x)===s) || s;
  return `<section class="block" id="topical-map"><div class="sechead"><h2>Topical map: how this discipline fits together</h2></div>
  <p>Start at the pillar — <a href="${LINK}/${c.slug}/${m.pillar}/">${titleOf(m.pillar)}</a> — then work through one cluster at a time. Every guide links up to its cluster hub and back to the pillar, so the thread never breaks.</p>
  <div class="grid">${m.clusters.map(cl=>`<div class="card"><span class="card-num">Cluster</span><h3>${cl.name}</h3><p>${cl.blurb}</p><p><b>Hub:</b> <a href="${LINK}/${c.slug}/${cl.hub}/">${titleOf(cl.hub)}</a></p><div class="chips">${cl.spokes.map(s=>topicLink(c,titleOf(s))).join("")}</div></div>`).join("")}</div>
  <p class="tiny">Suggested learning path: ${m.path.map((s,i)=>`<a href="${LINK}/${c.slug}/${s}/">${i+1}. ${titleOf(s)}</a>`).join(" → ")}</p></section>`;
}
function clusterBox(c,t){
  const slug = slugify(t);
  const info = clusterOf(c.slug, slug);
  if (!info) return "";
  const m = info.map;
  const titleOf = (s)=> c.topics.find(x=>slugify(x)===s) || s;
  const pos = m.path.indexOf(slug);
  const prev = pos > 0 ? m.path[pos-1] : null;
  const next = (pos >= 0 && pos < m.path.length-1) ? m.path[pos+1] : null;
  const crumb = info.isPillar
    ? `<b>${t}</b> is the pillar of ${c.title} — every cluster below links back here.`
    : info.cluster
      ? `Part of the <b>${info.cluster.name}</b> cluster · hub: <a href="${LINK}/${c.slug}/${info.cluster.hub}/">${titleOf(info.cluster.hub)}</a> · pillar: <a href="${LINK}/${c.slug}/${m.pillar}/">${titleOf(m.pillar)}</a>`
      : `Pillar: <a href="${LINK}/${c.slug}/${m.pillar}/">${titleOf(m.pillar)}</a>`;
  const sibs = info.cluster ? [info.cluster.hub, ...info.cluster.spokes].filter(s=>s!==slug) : [];
  return `<div class="answer" id="cluster"><b>Topic cluster</b><br>${crumb}`
    + (sibs.length ? `<br><span class="tiny">Same cluster: </span>${sibs.map(s=>`<a href="${LINK}/${c.slug}/${s}/">${titleOf(s)}</a>`).join(" · ")}` : "")
    + (info.cluster && info.cluster.bridge ? `<br><span class="tiny">Bridge: </span><a href="${LINK}${info.cluster.bridge.href}">${info.cluster.bridge.label}</a>` : "")
    + `</div>`;
}

function sectionsWithIds(sections){
  const used = new Set();
  return sections.map(section => {
    const base = `sec-${slugify(section.h).slice(0,24)}`;
    let id = base;
    let suffix = 2;
    while (used.has(id)) id = `${base}-${suffix++}`;
    used.add(id);
    return { ...section, id };
  });
}
function renderTopic(catSlug, topicSlug){
  const idx = topicIndex(); const e = idx.get(catSlug + "/" + topicSlug);
  if (!e) return render404();
  const { category:c, topic:t, custom } = e;
  const meta = topicMeta(t,c);
  const body = custom?.body;
  const g = body ? null : getGuide(c.slug, slugify(t));
  const sections = g ? sectionsWithIds([...g.sections, ...(g.deep||[])]) : [];
  const concepts = g ? [] : keyConcepts(t), steps = g ? [] : stepsFor(t), exs = g ? [] : examplesFor(t,c), errs = g ? [] : mistakesFor(t);
  const faqs = g ? [...g.faqs, ...(g.faqs_extra || [])] : faqsFor(t,c);
  const rel = relatedTopics(t,c,CATEGORIES);
  const dates = "Reference edition · " + LIBRARY_EDITION;
  const kind = g ? "In-depth flagship guide" : custom ? "Community-contributed guide" : "Knowledge guide";
  const whenBase = g ? (g.reviewed ? "Reviewed " + g.reviewed + " with cited sources" : "Written " + LIBRARY_EDITION + " with cited sources") : custom ? "Community-contributed guide" : dates;
  const readMins = g ? Math.max(4, Math.round([...g.intro, ...g.sections.map(s=>s.body), ...(g.deep||[]).map(s=>s.body)].join(" ").split(" ").length / 200)) : null;
  const when = readMins ? whenBase + " · " + readMins + " min read" : whenBase;
  setSEO({ title:meta.title, path:`/${c.slug}/${slugify(t)}/`, description:meta.description,
    jsonLd:[...crumbLd([{name:"Home",path:"/"},{name:c.title,path:`/${c.slug}/`},{name:t,path:`/${c.slug}/${slugify(t)}/`}]),
      {"@context":"https://schema.org","@type":"Article",headline:t,datePublished:"2026-11",...(g && g.reviewed ? {dateModified:g.reviewed} : {}),author:{"@type":"Organization",name:"Marketers Guide"},about:c.title},
      {"@context":"https://schema.org","@type":"FAQPage",mainEntity:faqs.map(f=>({"@type":"Question",name:f.q,acceptedAnswer:{"@type":"Answer",text:f.a}}))}] });
  app.innerHTML = `<div class="wrap narrow">${breadcrumbs([{name:"Home",href:LINK+"/"},{name:c.title,href:`${LINK}/${c.slug}/`},{name:t}])}
  <p class="eyebrow">${c.title}</p><h1>${t}</h1>
  ${byline(kind, when)}
  <div class="answer"><b>In brief:</b> ${body ? esc(body).split("\n")[0] : g ? rich(g.intro[0]) : directAnswer(t,c)}</div>
  ${g ? "" : `<p class="opener">${openerFor(t)}</p>`}
  <nav class="toc" aria-label="Table of contents"><b>Contents</b> · ${g ? sections.map(s=>`<a href="#${s.id}">${esc(s.h)}</a>`).join(" · ") + ' · <a href="#howto">Method</a>' + (g.examples ? ' · <a href="#examples">Examples</a>' : '') + (g.toolkit ? ' · <a href="#toolkit">Toolkit</a>' : '') + ' · <a href="#mistakes">Mistakes</a>' : '<a href="#what">What it is</a> · <a href="#concepts">Key concepts</a> · <a href="#howto">How to apply it</a> · <a href="#examples">Examples</a> · <a href="#mistakes">Mistakes</a>'} · <a href="#faqs">FAQs</a> · <a href="#read">Further reading</a></nav>
  ${clusterBox(c,t)}
  ${body ? `<section class="block"><div class="prose">${esc(body).replace(/\n/g,"<br>")}</div></section>` : g ? `
  ${g.intro.slice(1).map(p=>paras(p)).join("")}
  ${g.keyPoints ? `<div class="answer"><b>Key takeaways</b><ul>${g.keyPoints.map(k=>`<li>${rich(k)}</li>`).join("")}</ul></div>` : ""}
  ${sections.map(s=>`<section class="block" id="${s.id}"><h2>${esc(s.h)}</h2>${paras(s.body)}</section>`).join("")}
  <section class="block" id="howto"><h2>How to apply it, step by step</h2><ol class="steps">${g.steps.map(([k,v])=>`<li><b>${esc(k)}.</b> ${rich(v)}</li>`).join("")}</ol></section>
  ${g.examples ? `<section class="block" id="examples"><h2>Worked examples</h2>${g.examples.map(x=>`<h3>${esc(x.title)}</h3>${paras(x.body)}`).join("")}</section>` : ""}
  ${g.toolkit ? `<section class="block" id="toolkit"><h2>Toolkit and templates</h2><ul class="ticks">${g.toolkit.map(([k,v])=>`<li><b>${esc(k)}.</b> ${rich(v)}</li>`).join("")}</ul></section>` : ""}
  <section class="block" id="mistakes"><h2>Common mistakes</h2><ul class="ticks warn">${g.mistakes.map(x=>`<li>${rich(x)}</li>`).join("")}</ul></section>
  <section class="block"><h2>Sources</h2><ul class="ticks">${g.sources.map(s=>`<li><a href="${s.url}" rel="noopener nofollow">${esc(s.label)}</a>${s.note?`<br><span class="tiny">${esc(s.note)}</span>`:""}</li>`).join("")}</ul></section>` : `
  <section class="block" id="what"><h2>What ${t.toLowerCase()} means</h2><p>${directAnswer(t,c)}</p>
  <p>Inside ${c.title.toLowerCase()}, this topic answers one specific job: ${c.tagline.toLowerCase()} Where neighbouring guides describe the landscape, this one gives you the working procedure — precise enough to brief, budget and measure.</p></section>
  <section class="block" id="concepts"><h2>Key concepts</h2><dl class="defs">${concepts.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl></section>
  <section class="block" id="howto"><h2>How to apply it, step by step</h2><ol class="steps">${steps.map(([k,v])=>`<li><b>${k}.</b> ${v}</li>`).join("")}</ol></section>
  <section class="block" id="examples"><h2>Examples</h2><ul class="ticks">${exs.map(x=>`<li>${x}</li>`).join("")}</ul></section>
  <section class="block" id="mistakes"><h2>Common mistakes</h2><ul class="ticks warn">${errs.map(x=>`<li>${x}</li>`).join("")}</ul></section>`}
  ${faqBlock(faqs)}
  <section class="block" id="read"><h2>Related guides</h2>
  <p>Continue inside <a href="${LINK}/${c.slug}/">${c.title}</a>: ${rel.slice(0,3).map(r=>`<a href="${LINK}/${r.category.slug}/${slugify(r.topic)}/">${r.topic}</a>`).join(", ")} — each builds on this page with a narrower job to be done.</p>
  <div class="chips">${rel.map(r=>topicLink(r.category,r.topic)).join("")}</div>
  <p class="tiny">Parent discipline: <a href="${LINK}/${c.slug}/">${c.title}</a> · ${custom ? "Community-contributed guide." : g ? "Flagship guide with cited sources." : "Part of the structured knowledge library."} <a href="${LINK}/sitemap/">Sitemap</a></p></section>
  <section class="block" id="journal"><h2>Deeper reading from the journal</h2><div class="grid3">${relatedPostsFor(c.slug,3).map(blogCard).join("")}</div></section>
  ${furtherReading(c)}
  ${libraryCta()}</div>`;
}
function esc(s){ return String(s).replace(/[&<>"]/g, m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[m])); }
/* Wikipedia-style auto-linking: every prose paragraph links its key terms to
   their guides. Dictionary = all 277 topics (+short forms) + curated aliases
   (Porter, STP, SWOT, CAC, ...). First mention per target per paragraph wins;
   never links the page to itself; never touches existing manual/markdown links. */
const WIKI_SINGLES = new Set(["porter","ansoff","maslow","swot","stp","pestle","aida","race","bcg","cac","ltv","roi","roas","cpa","cpc","mql","sql","4ps","7ps","4cs","backlinks","remarketing","retargeting","copywriting","blogging","storytelling","frameworks","segmentation","targeting","positioning","funnel","persona","journey","attribution","dashboard"]);
const WIKI_STRIP = new Set(["framework","model","matrix","theory"]);
const WIKI_ALIASES = [["porter","/marketing-frameworks/porters-five-forces/"],["five forces","/marketing-frameworks/porters-five-forces/"],["stp","/marketing-frameworks/stp-marketing-model/"],["segmentation","/marketing-frameworks/stp-marketing-model/"],["segment","/market-research/market-segmentation/"],["targeting","/marketing-frameworks/stp-marketing-model/"],["positioning","/marketing-frameworks/stp-marketing-model/"],["swot","/marketing-frameworks/swot-analysis/"],["pestle","/marketing-frameworks/pestle-analysis/"],["aida","/marketing-frameworks/aida-model/"],["race","/marketing-frameworks/race-framework/"],["bcg","/marketing-frameworks/bcg-matrix/"],["ansoff","/marketing-frameworks/ansoff-matrix/"],["maslow","/marketing-frameworks/maslows-hierarchy-of-needs-in-marketing/"],["funnel","/marketing-frameworks/marketing-funnel/"],["persona","/market-research/buyer-persona/"],["journey","/market-research/customer-journey/"],["attribution","/marketing-analytics/attribution-modelling/"],["dashboard","/marketing-analytics/marketing-dashboard/"],["cac","/marketing-analytics/customer-acquisition-cost/"],["ltv","/marketing-analytics/customer-lifetime-value/"],["roi","/marketing-analytics/marketing-roi/"],["roas","/marketing-analytics/return-on-advertising-spend/"],["cpa","/ppc/cost-per-acquisition/"],["cpc","/ppc/cost-per-click/"],["mql","/sales-conversion/marketing-qualified-leads/"],["sql","/sales-conversion/sales-qualified-leads/"],["frameworks","/marketing-frameworks/"]];
let WIKI_MAP = null, WIKI_RX = null;
function wikiInit(){
  if (WIKI_MAP) return;
  WIKI_MAP = new Map();
  const byTerm = new Map();
  for (const c of CATEGORIES) for (const t of c.topics){
    const k = String(t).toLowerCase().replace(/[?!]+$/,"");
    if (!byTerm.has(k)) byTerm.set(k, []);
    byTerm.get(k).push(c.slug);
  }
  const pick = (slugs) => {
    for (const p of ["marketing-frameworks","marketing-analytics"]) if (slugs.includes(p)) return p;
    return slugs[0];
  };
  function add(term, catSlug, topicName){
    const k = String(term).toLowerCase().replace(/[?!]+$/,"").trim();
    if (k.length < 2 || WIKI_MAP.has(k)) return;
    if (!k.includes(" ") && !WIKI_SINGLES.has(k)) return;
    WIKI_MAP.set(k, `/${catSlug}/${slugify(topicName)}/`);
  }
  for (const [k, slugs] of byTerm){
    const cat = pick(slugs);
    add(k, cat, k);
    const pm = k.match(/^(.+?)\s*\(.+\)\s*$/);
    if (pm) add(pm[1].trim(), cat, k);
    const pm2 = k.match(/\(([^)]+)\)/);
    if (pm2 && pm2[1].trim().length >= 2) add(pm2[1].trim(), cat, k);
    const words = k.split(/\s+/);
    if (words.length >= 3 && WIKI_STRIP.has(words[words.length-1])) add(words.slice(0,-1).join(" "), cat, k);
  }
  for (const [term, route] of WIKI_ALIASES) if (!WIKI_MAP.has(term)) WIKI_MAP.set(term, route);
  const alts = [...WIKI_MAP.keys()].sort((a,b)=>b.length-a.length).map(t=>t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"));
  WIKI_RX = new RegExp(`(^|[^A-Za-z0-9_])(${alts.join("|")})(s|'s)?(?![A-Za-z0-9_])`, "gi");
}
function autoLink(segment){
  wikiInit();
  const seen = new Set();
  let count = 0;
  return segment.replace(WIKI_RX, (m, pre, core, suff) => {
    if (count >= 12) return m;
    const route = WIKI_MAP.get(core.toLowerCase());
    if (!route || route === currentPath || seen.has(route)) return m;
    seen.add(route); count++;
    const text = core + (suff || "");
    return `${pre}<a href="${LINK}${route}">${text}</a>`;
  });
}
function rich(s){
  wikiInit();
  const e = esc(s);
  return e.split(/(\[[^\]\n]+\]\(#\/[a-z0-9\/\-?=&#;%.+_~:]+\))/g).map((part, i) =>
    i % 2 === 1
      ? part.replace(/\[([^\]\n]+)\]\(#\/([a-z0-9\/\-?=&#;%.+_~:]+)\)/, (m,a,p)=>`<a href="${LINK}/${p}">${a}</a>`)
      : autoLink(part)
  ).join("");
}
/* richHtml: same auto-linking for strings that already contain HTML tags.
   Text inside existing <a> elements is left alone (no nested links). */
function richHtml(s){
  wikiInit();
  let inA = false;
  return String(s).split(/(<[^>]+>)/g).map(seg => {
    if (seg.charAt(0) === "<"){
      if (/^<a[\s>]/i.test(seg)) inA = true;
      else if (/^<\/a\s*>/i.test(seg)) inA = false;
      return seg;
    }
    return inA ? esc(seg) : autoLink(esc(seg));
  }).join("");
}
/* paras: section bodies may hold several paragraphs separated by blank lines.
   Each paragraph renders as its own <p> (with auto-linking). Bodies without
   blank lines render exactly as before — one <p> — UNLESS the single block is
   a wall of text (>80 words / 2+ sentences), in which case it is split on
   sentence boundaries into ~45-65 word paragraphs. Readability rule: one idea
   per paragraph, ~60 words max, story before principle. Manual blank-line
   breaks (e.g. STP pilot) are always respected. */
function splitSentences(text){
  const prot = [
    ["e.g.", "e\uE000g\uE000"], ["i.e.", "i\uE000e\uE000"], ["etc.", "etc\uE000"],
    ["vs.", "vs\uE000"], ["Mr.", "Mr\uE000"], ["Mrs.", "Mrs\uE000"], ["Ms.", "Ms\uE000"],
    ["Dr.", "Dr\uE000"], ["Prof.", "Prof\uE000"], ["Sr.", "Sr\uE000"], ["Jr.", "Jr\uE000"],
    ["St.", "St\uE000"], ["No.", "No\uE000"], ["U.S.A.", "U\uE000S\uE000A\uE000"],
    ["U.S.", "U\uE000S\uE000"], ["U.K.", "U\uE000K\uE000"],
    ["a.m.", "a\uE000m\uE000"], ["p.m.", "p\uE000m\uE000"],
    ["approx.", "approx\uE000"], ["dept.", "dept\uE000"], ["Fig.", "Fig\uE000"]
  ];
  let t = String(text);
  for (const [a, b] of prot) t = t.split(a).join(b);
  const parts = t.split(/(?<=[.!?…]["'”’)\]]?)\s+(?=[A-Z0-9“"'(])/);
  return parts.map(p => {
    let s = p;
    for (const [a, b] of prot) s = s.split(b).join(a);
    return s.trim();
  }).filter(Boolean);
}
function groupSentences(sentences){
  const groups = [];
  let cur = [], wc = 0;
  const words = (s) => s.split(/\s+/).filter(Boolean).length;
  for (const sent of sentences){
    cur.push(sent);
    wc += words(sent);
    if (wc >= 40){ groups.push(cur.join(" ")); cur = []; wc = 0; }
  }
  if (cur.length){
    const tailW = words(cur.join(" "));
    const lastW = groups.length ? words(groups[groups.length - 1]) : 0;
    if (groups.length && tailW <= 18 && lastW + tailW <= 68) groups[groups.length - 1] += " " + cur.join(" ");
    else groups.push(cur.join(" "));
  }
  return groups;
}
function autoParas(chunk, fmt){
  const text = String(chunk).trim();
  if (!text) return "";
  let sentences = splitSentences(text);
  const totalW = text.split(/\s+/).filter(Boolean).length;
  if (totalW <= 65 || sentences.length <= 1){
    // Fallback: one giant sentence — split on strong clause breaks.
    if (sentences.length <= 1 && totalW > 70){
      const clauses = text.split(/;\s+| — (?=[A-Z])/).map(s => s.trim()).filter(Boolean);
      if (clauses.length > 1){
        const groups = groupSentences(clauses);
        if (groups.length > 1) return groups.map(g => `<p>${fmt(g)}</p>`).join("");
      }
    }
    if (sentences.length <= 1 || totalW <= 65) return `<p>${fmt(text)}</p>`;
  }
  const groups = groupSentences(sentences);
  if (groups.length <= 1) return `<p>${fmt(text)}</p>`;
  return groups.map(g => `<p>${fmt(g)}</p>`).join("");
}
function paras(s){ return String(s).split(/\n\s*\n/).map(chunk => autoParas(chunk, rich)).join(""); }
function parasHtml(s){ return String(s).split(/\n\s*\n/).map(chunk => autoParas(chunk, richHtml)).join(""); }
const POST_DEEP_LINKS = {"topical-authority-playbook":["seo/seo-tools/","SEO tools guide"],"seo-in-age-of-ai-search":["martech-ai/ai-seo-tools/","AI SEO tools guide"],"welcome-sequence-maths":["email-marketing/email-marketing-software/","email marketing software guide"],"deliverability-basics":["email-marketing/email-marketing-software/","email software shortlist"],"dashboards-that-decide":["marketing-analytics/customer-acquisition-cost/","customer acquisition cost guide"],"full-funnel-tracking":["digital-marketing/digital-marketing-tools/","digital marketing tools guide"],"channel-focus":["digital-marketing/digital-marketing-tools/","digital marketing tools guide"],"organic-social-truth":["social-media-marketing/social-media-marketing-tools/","social media marketing tools guide"],"creator-whitelisting":["social-media-marketing/social-media-marketing-tools/","creator and whitelisting tools guide"],"incrementality-explained":["marketing-analytics/customer-acquisition-cost/","customer acquisition cost guide"],"ai-content-workflow":["martech-ai/ai-marketing-tools/","AI marketing tools guide"],"stack-before-ai":["martech-ai/ai-marketing-tools/","AI marketing tools guide"],"search-intent-mismatch":["martech-ai/ai-seo-tools/","AI SEO tools guide"],"strategy-vs-plan":["marketing-strategy/marketing-audit/","marketing audit guide"],"swot-to-decision":["marketing-strategy/marketing-audit/","marketing audit guide"]};
function byline(kind, when){
  return `<p class="byline">By the <b>Marketers Guide editorial team</b> · ${kind} · ${when} · <a href="${LINK}/about/">how we write and review</a></p>`;
}
function furtherReading(c){
  const auth = authorityLinks(c.slug);
  const total = CATEGORIES.reduce((x,y)=>x+y.topics.length,0);
  return `<section class="block"><h2>Further reading</h2><ul class="ticks"><li>Parent hub: <a href="${LINK}/${c.slug}/">${c.title}</a> — ${esc(c.tagline.toLowerCase())}</li>${auth.map(a=>`<li>External authority: <a href="${a.url}" rel="noopener nofollow">${esc(a.label)}</a></li>`).join("")}<li>Full index: <a href="${LINK}/sitemap/">sitemap of all ${total} guides</a></li></ul></section>`;
}

/* collection items: industries / business types / careers */
const COLLECTIONS = [
  { items: INDUSTRIES, kind:"Marketing by industry", parent:"Industries" },
  { items: BUSINESS_TYPES, kind:"Marketing by business type", parent:"Business types" },
  { items: CAREERS, kind:"Marketing education & careers", parent:"Careers" }
];
const COLL_META = {
  "marketing-skills": ["How to Improve Marketing Skills (2026): 12 Skills + Plan | MarketersGuide.org", "The 12 marketing skills that matter in 2026 — positioning, research, writing, data, experimentation, AI fluency — plus a 90-day learning plan."],
  "financial-services-marketing": ["Financial Services Marketing (2026): Compliance-First Playbook | MarketersGuide.org", "Grow a bank, insurer or advisory firm: compliant acquisition, trust-building content and retention — with examples and FAQs."],
  "b2b-marketing": ["B2B Marketing Playbook (2026): ABM, Demand Gen + Alignment | MarketersGuide.org", "Committee selling across long cycles: ABM, content, outbound, events and sales alignment — with examples and FAQs."],
  "healthcare-marketing": ["Healthcare Marketing (2026): Trust + Compliance Playbook | MarketersGuide.org", "Trust-first patient acquisition: compliance-aware content, reviews, local search and referral systems — with examples."],
  "tourism-marketing": ["Tourism Marketing (2026): Bookings Playbook for Every Season | MarketersGuide.org", "Fill rooms and tours year-round: seasonal campaigns, OTA vs direct, reviews and packages — with examples and FAQs."],
  "retail-marketing": ["Retail Marketing (2026): Foot Traffic + Local Sales Playbook | MarketersGuide.org", "Drive store visits and local sales: local SEO, offers, events and loyalty — with examples and FAQs."]
};
function renderCollection(a, b){
  if (a === "case-studies" && !b){ return renderCaseIndex(); }
  if (a === "blog" && !b){ return renderBlogIndex(); }
  if (a === "blog" && b){ return renderBlogPost(b); }
  const found = CASE_STUDIES.find(x => x.slug === (b || a)); if (found) return renderCase(found.slug);
  for (const col of COLLECTIONS){
    const it = col.items.find(x => x.slug === (b || a));
    if (it){
      const g = COLLECTION_GUIDES[it.slug];
      if (g) return renderCollectionGuide(it, col, g);
      const rel = CATEGORIES.slice(0,4);
      const cm = COLL_META[it.slug];
      setSEO({ title: cm ? cm[0] : `${it.title} — Complete Guide | MarketersGuide.org`, path:`/${it.slug}/`, description: cm ? cm[1] : `${it.description}`, jsonLd: crumbLd([{name:"Home",path:"/"},{name:it.title,path:`/${it.slug}/`}]) });
      app.innerHTML = `<div class="wrap narrow">${breadcrumbs([{name:"Home",href:LINK+"/"},{name:col.parent},{name:it.title}])}
      <p class="eyebrow">${col.kind}</p><h1>${it.title}</h1><div class="answer"><b>In brief:</b> ${it.description}</div>
      <section class="block"><h2>Strategy for ${it.title.toLowerCase()}</h2><ol class="steps">
      <li><b>Define the buyer and the job.</b> Who decides, who influences, what triggers the search — written as one persona plus one journey.</li>
      <li><b>Choose 2–3 channels to win.</b> Depth beats breadth: master the channels where this audience already compares options.</li>
      <li><b>Build proof assets.</b> Case evidence, reviews, demos or samples matched to each journey stage.</li>
      <li><b>Instrument the funnel.</b> Capture, nurture and conversion events tracked from day one; review weekly.</li>
      <li><b>Compound quarterly.</b> Keep winners, kill losers, and reinvest savings into the highest-ROI loop.</li></ol></section>
      ${faqBlock([{q:`How is ${it.title.toLowerCase()} different from general marketing?`,a:`The principles are identical; the application differs — different buyers, buying triggers, channels, compliance constraints and sales cycles. This page adapts the general system to those specifics.`},{q:`What budget does it need?`,a:`Start with time, not spend: one strong channel, one proof asset and one nurture sequence. Add paid distribution only once organic conversion is proven.`},{q:`What should I read next?`,a:`Pair this with Marketing Strategy for planning, the relevant channel discipline for execution, and Analytics for measurement.`}])}
      <section class="block"><h2>Connected disciplines</h2><div class="grid">${rel.map(catCard).join("")}</div></section></div>`;
      return;
    }
  }
  if (a && !b && CATEGORIES.some(c=>c.slug===a)) return renderCategory(a);
  return render404();
}

function relatedPostsForCollection(it, n=3){
  const words = (it.title + " " + it.description).toLowerCase().replace(/[^a-z0-9]+/g," ").split(" ").filter(w=>w.length>4);
  const score = (p) => {
    const t = (p.title + " " + p.excerpt).toLowerCase();
    let s = 0; for (const w of words) if (t.includes(w)) s++;
    return s;
  };
  return [...BLOG_POSTS].sort((a,b)=>score(b)-score(a)).slice(0,n);
}
function renderCollectionGuide(it, col, g){
  const sections = sectionsWithIds(g.sections);
  const rel = CATEGORIES.slice(0,4);
  const words = [...g.intro, ...g.sections.map(s=>s.body)].join(" ").split(" ").length + 400;
  const cm2 = COLL_META[it.slug];
  setSEO({ title: cm2 ? cm2[0] : `${it.title} — Complete Guide | MarketersGuide.org`, path:`/${it.slug}/`,
    description: cm2 ? cm2[1] : `${it.description} Strategy, channels and measurement.`,
    jsonLd:[...crumbLd([{name:"Home",path:"/"},{name:col.parent,path:"/sitemap/"},{name:it.title,path:`/${it.slug}/`}])
      .map(x=>x),
      {"@context":"https://schema.org","@type":"Article",headline:it.title,datePublished:"2026-11",author:{"@type":"Organization",name:"Marketers Guide"},about:col.kind},
      {"@context":"https://schema.org","@type":"FAQPage",mainEntity:g.faqs.map(f=>({"@type":"Question",name:f.q,acceptedAnswer:{"@type":"Answer",text:f.a}}))}] });
  app.innerHTML = `<div class="wrap narrow">${breadcrumbs([{name:"Home",href:LINK+"/"},{name:col.parent},{name:it.title}])}
  <p class="eyebrow">${col.kind}</p><h1>${it.title}</h1>
  ${byline("In-depth industry guide", "Written " + LIBRARY_EDITION + " · " + words + " words")}
  <div class="answer"><b>In brief:</b> ${esc(g.intro[0])}</div>
  ${paras(g.intro[1])}
  <nav class="toc" aria-label="Table of contents"><b>Contents</b> · ${sections.map(s=>`<a href="#${s.id}">${esc(s.h)}</a>`).join(" · ")} · <a href="#howto">Method</a> · <a href="#examples">Examples</a> · <a href="#mistakes">Mistakes</a> · <a href="#faqs">FAQs</a></nav>
  ${sections.map(s=>`<section class="block" id="${s.id}"><h2>${esc(s.h)}</h2>${paras(s.body)}</section>`).join("")}
  ${it.slug === "marketing-books" ? bookPicksSection() : ""}
  <section class="block" id="howto"><h2>How to apply it, step by step</h2><ol class="steps">${g.steps.map(([k,v])=>`<li><b>${esc(k)}.</b> ${rich(v)}</li>`).join("")}</ol></section>
  <section class="block" id="examples"><h2>Worked examples</h2>${g.examples.map(x=>`<h3>${esc(x.title)}</h3>${paras(x.body)}`).join("")}</section>
  <section class="block" id="mistakes"><h2>Common mistakes</h2><ul class="ticks warn">${g.mistakes.map(x=>`<li>${rich(x)}</li>`).join("")}</ul></section>
  ${faqBlock(g.faqs)}
  <section class="block"><h2>Sources</h2><ul class="ticks">${g.sources.map(s=>`<li><a href="${s.url}" rel="noopener nofollow">${esc(s.label)}</a>${s.note?`<br><span class="tiny">${esc(s.note)}</span>`:""}</li>`).join("")}</ul></section>
  <section class="block" id="journal"><h2>Deeper reading from the journal</h2><div class="grid3">${relatedPostsForCollection(it,3).map(blogCard).join("")}</div></section>
  <section class="block"><h2>Connected disciplines</h2><div class="grid">${rel.map(catCard).join("")}</div></section>
  ${libraryCta()}</div>`;
}

function renderCaseIndex(){
  setSEO({ title:"Marketing Case Studies — MarketersGuide.org", path:"/case-studies/", description:"Campaign breakdowns: objectives, strategy, execution, results and takeaways.", jsonLd: crumbLd([{name:"Home",path:"/"},{name:"Case studies",path:"/case-studies/"}]) });
  app.innerHTML = `<div class="wrap">${breadcrumbs([{name:"Home",href:LINK+"/"},{name:"Case studies"}])}<h1>Marketing case studies</h1><p class="lede">Objectives, strategy, execution, results and the lesson worth stealing — in five minutes each.</p>
  <section class="block"><h2>How to read these</h2>${parasHtml(`Every case follows the same anatomy: the objective it was hired to achieve, the story of what actually happened, the moves that did the work, and the lessons with the context they depend on. Read them backwards from your own problem — start with the objective closest to yours, then steal the mechanism, not the tactic. Spotify Wrapped works because personal data becomes identity content, not because year-in-review posts are magic; the same mechanism powers usage recaps, onboarding teardowns and milestone emails in unglamorous B2B products.`)}${parasHtml(`Check the date and the economics before copying anything. A 2012 launch video bought attention when feeds were empty; the same creative today buys far less. What transfers across eras is the structure underneath: a sharp enemy, a proof asset, a distribution mechanic and a retention loop that banks the spike. Each case below names those four explicitly so you can lift them without the nostalgia — and the journal goes deeper on single questions when you need the surrounding theory.`)}</section>
  <div class="grid">${CASE_STUDIES.map(caseCard).join("")}</div>
  <section class="block"><h2>What the library covers</h2>${parasHtml(`Six campaigns, six different jobs. <a href="${LINK}/spotify-wrapped/">Spotify Wrapped</a> shows how personalisation becomes a scheduled cultural event. <a href="${LINK}/airbnb-belong/">Airbnb's Belong Anywhere</a> shows how narrative plus trust infrastructure creates a category. <a href="${LINK}/dollar-shave-club/">Dollar Shave Club</a> shows how one joke-dense asset plus subscription economics beats incumbents. <a href="${LINK}/hubspot-inbound/">HubSpot's inbound movement</a> shows how teaching the problem sells the solution. <a href="${LINK}/nike-find-greatness/">Nike's Find Your Greatness</a> shows how constraints produce bigger brand ideas. <a href="${LINK}/duolingo-tiktok/">Duolingo on TikTok</a> shows how a native social voice compounds into daily active use. New cases are added when a campaign teaches a mechanism the library does not already cover — suggest one via <a href="${LINK}/contact/">contact</a> if you have numbers, not just admiration.`)}</section></div>`;
}
function renderCase(slug){
  const cs = CASE_STUDIES.find(x=>x.slug===slug); if(!cs) return render404();
  setSEO({ title:`${cs.title} | MarketersGuide.org`, path:`/${cs.slug}/`, description:`${cs.company} case study: ${cs.description}`, jsonLd: crumbLd([{name:"Home",path:"/"},{name:"Case studies",path:"/case-studies/"},{name:cs.title,path:`/${cs.slug}/`}]) });
  app.innerHTML = `<div class="wrap narrow">${breadcrumbs([{name:"Home",href:LINK+"/"},{name:"Case studies",href:LINK+"/case-studies/"},{name:cs.company}])}
  <p class="eyebrow">Case study · ${cs.company}</p><h1>${cs.title}</h1>
  ${byline("Case study", "Written " + LIBRARY_EDITION)}
  <div class="facts"><div><b>Objective</b><span>${rich(cs.objective)}</span></div><div><b>Result</b><span>${rich(cs.result)}</span></div></div>
  <section class="block"><h2>Background</h2>${paras(cs.story || cs.description)}</section>
  <section class="block"><h2>What they actually did</h2><ol class="steps">${(cs.moves || ["Launched to the warmest audience first and learned cheaply.","Scaled the winning variant with paid and partner distribution.","Gave the audience a role so reach compounded."]).map((m,i)=>`<li><b>Move ${i+1}.</b> ${rich(m)}</li>`).join("")}</ol></section>
  <section class="block"><h2>Results &amp; lessons</h2><p><b>Headline result:</b> ${rich(cs.result)}.</p><ul class="ticks">${(cs.lessons || ["Distribution is part of the idea.","Participation beats interruption.","Measure the behaviour that pays."]).map(l=>`<li>${rich(l)}</li>`).join("")}</ul></section>
  <section class="block"><h2>More case studies</h2><div class="grid3">${CASE_STUDIES.filter(x=>x.slug!==slug).slice(0,3).map(caseCard).join("")}</div></section></div>`;
}
function renderBlogIndex(){
  setSEO({ title:"Marketing Blog (2026): Strategy Notes, Data + AI Search | MarketersGuide.org", path:"/blog/", description:"Practical marketing analysis: strategy teardowns, measurement guides, AI search playbooks and career advice — new every week.", jsonLd: crumbLd([{name:"Home",path:"/"},{name:"Journal",path:"/blog/"}]) });
  app.innerHTML = `<div class="wrap">${breadcrumbs([{name:"Home",href:LINK+"/"},{name:"Journal"}])}<h1>Journal</h1><p class="lede">Editorial thinking that complements the reference library — slower, opinionated, practical.</p><div class="grid">${BLOG_POSTS.map(blogCard).join("")}</div></div>`;
}
function renderBlogPost(slug){
  const b = BLOG_POSTS.find(x=>x.slug===slug); if(!b) return render404();
  const pillar = pillarOfPost(b);
  const pillarCat = CATEGORIES.find(c=>c.slug===pillar);
  setSEO({ title:`${b.title} | MarketersGuide.org`, path:`/blog/${b.slug}/`, description:b.excerpt, jsonLd: crumbLd([{name:"Home",path:"/"},{name:"Journal",path:"/blog/"},{name:b.title,path:`/blog/${b.slug}/`}]) });
  app.innerHTML = `<div class="wrap narrow">${breadcrumbs([{name:"Home",href:LINK+"/"},{name:"Journal",href:LINK+"/blog/"},{name:b.tag}])}
  <p class="eyebrow">${b.tag} · ${b.body ? b.body.join(" ").split(" ").length : 120} words</p><h1>${b.title}</h1><p class="lede">${rich(b.excerpt)}</p>
  ${byline("Journal article", "Written " + LIBRARY_EDITION)}
  ${pillarCat ? `<div class="answer"><b>Part of:</b> <a href="${LINK}/${pillarCat.slug}/">${pillarCat.title}</a> — start with the pillar hub, then use this article as the supporting angle. <a href="${LINK}/${pillarCat.slug}/">Read the ${pillarCat.title.toLowerCase()} guides →</a>${POST_DEEP_LINKS[b.slug] ? ` Also see the <a href="${LINK}/${POST_DEEP_LINKS[b.slug][0]}">${POST_DEEP_LINKS[b.slug][1]}</a>.` : ""}</div>` : ""}
  ${(b.body || []).map((p,i)=>`<section class="block">${paras(p)}</section>`).join("")}
  ${b.takeaway ? `<div class="answer"><b>Takeaway:</b> ${rich(b.takeaway)}</div>` : ""}
  <section class="block"><h2>More ${b.tag.toLowerCase()} reading</h2><div class="grid3">${relatedPostsFor(pillar,3).filter(x=>x.slug!==b.slug).slice(0,3).map(blogCard).join("")}</div></section>
  <section class="block"><h2>Related reading</h2><div class="chips">${CATEGORIES.slice(0,4).map(c=>`<a class="chiplink" href="${LINK}/${c.slug}/">${c.title}</a>`).join("")}</div></section>${libraryCta()}</div>`;
}

function searchAll(q){
  q = q.trim().toLowerCase(); if (!q) return [];
  const score = [];
  for (const c of CATEGORIES){ for (const t of c.topics){ const s = (t+" "+c.title).toLowerCase(); let r = 0; if (s.includes(q)) r = 2 + (t.toLowerCase().startsWith(q)?1:0); else if (q.split(/\s+/).every(w=>s.includes(w))) r = 1; if (r) score.push({r, kind:c.title, title:t, href:`${LINK}/${c.slug}/${slugify(t)}/`, desc:directAnswer(t,c).slice(0,120)+"…"}); } }
  for (const it of [...INDUSTRIES,...BUSINESS_TYPES,...CAREERS]){ if (it.title.toLowerCase().includes(q)||it.description.toLowerCase().includes(q)) score.push({r:1.5,kind:"Guide",title:it.title,href:`${LINK}/${it.slug}/`,desc:it.description}); }
  for (const cs of CASE_STUDIES){ if ((cs.title+cs.description).toLowerCase().includes(q)) score.push({r:1.5,kind:"Case study",title:cs.title,href:`${LINK}/${cs.slug}/`,desc:cs.description}); }
  for (const b of BLOG_POSTS){ if ((b.title+b.excerpt).toLowerCase().includes(q)) score.push({r:1.5,kind:"Journal",title:b.title,href:`${LINK}/blog/${b.slug}/`,desc:b.excerpt}); }
  for (const t of TOOLS){ const s = (t.name+" "+t.short+" "+t.desc).toLowerCase(); if (s.includes(q)) score.push({r:1.8,kind:"Template",title:t.name,href:`${LINK}/resources/${t.slug}/`,desc:t.desc}); }
  for (const p of PICK_PAGES){ const s = (p.name+" "+p.short+" "+p.desc).toLowerCase(); if (s.includes(q)) score.push({r:1.7,kind:"Gear guide",title:p.name,href:`${LINK}${pickHref(p)}`,desc:p.desc}); }
  return score.sort((a,b2)=>b2.r-a.r).slice(0,40);
}
function renderSearch(q, filter){
  const res = searchAll(q||"").filter(r=>!filter||r.kind===filter);
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (filter) params.set("f", filter);
  const searchPath = `/search/${params.toString() ? "?" + params.toString() : ""}`;
  setSEO({ title:`Search: ${q} | MarketersGuide.org`, path:searchPath, description:`Search results for "${q}" across the marketing knowledge library.`, jsonLd: crumbLd([{name:"Home",path:"/"},{name:"Search",path:"/search/"}]) });
  const kinds = ["",...new Set(searchAll(q||"").map(r=>r.kind))];
  app.innerHTML = `<div class="wrap narrow">${breadcrumbs([{name:"Home",href:LINK+"/"},{name:"Search"}])}<h1>Search the library</h1>
  <div class="searchbig"><input id="sq" type="search" value="${esc(q||"").replace(/"/g,"&quot;")}" aria-label="Search"><button id="sgo">Search</button></div>
  <div class="chips">${kinds.map(k=>`<a class="chiplink${(filter||"")===k?" on":""}" href="${LINK}/search/?q=${encodeURIComponent(q||"")}${k?`&f=${encodeURIComponent(k)}`:""}">${k||"All"}</a>`).join("")}</div>
  <p class="tiny">${res.length} result${res.length===1?"":"s"}${q?` for “${esc(q)}”`:""}</p>
  <div class="results">${res.map(r=>`<a class="result" href="${r.href}"><span class="rkind">${r.kind}</span><b>${r.title}</b><span>${r.desc}</span></a>`).join("") || `<p>No matches yet — try “strategy”, “SEO”, “brand” or “pricing”. Browse the <a href="${LINK}/sitemap/">sitemap</a>.</p>`}</div></div>`;
  if (!isBrowser) return;
  const go = ()=>{ const v = $("#sq").value; location.assign(LINK+"/search/?q="+encodeURIComponent(v)); };
  $("#sgo").onclick = go; $("#sq").addEventListener("keydown", e=>{ if(e.key==="Enter") go(); });
}

function renderSitemap(){
  setSEO({ title:"Sitemap — MarketersGuide.org", path:"/sitemap/", description:"Every discipline, guide, industry playbook, case study and article on MarketersGuide.org.", jsonLd: crumbLd([{name:"Home",path:"/"},{name:"Sitemap",path:"/sitemap/"}]) });
  app.innerHTML = `<div class="wrap">${breadcrumbs([{name:"Home",href:LINK+"/"},{name:"Sitemap"}])}<h1>Sitemap</h1><p class="lede">${CATEGORIES.reduce((a,c)=>a+c.topics.length,0)} guides across 15 disciplines. This page doubles as the human sitemap; crawlers use the same structure.</p>
  <div class="toc"><b>What each page is for.</b> Every link carries its target keyword and funnel intent <span class="tiny">(informational: learn how it works · commercial: compare options · transactional: use a tool, template or audit · navigational: hub pages that route you onward)</span> — hover any link to see the job the searcher is trying to do.</div>
  <section class="block"><h2>How this content is made</h2>${paras(`Flagship guides are written by the Marketers Guide editorial team with cited sources. Reference pages follow documented templates with worked examples; community pages are labelled as such. No per-page publish dates are shown because none predate this library edition (${LIBRARY_EDITION}) — provenance is stated on each page instead of implied.`)}</section>
  <section class="block"><h2>Templates &amp; tools <span class="tiny">interactive · transactional</span></h2><div class="chips">${TOOLS.map(t=>smLink(LINK+"/resources/"+t.slug+"/", t.name, t.short.toLowerCase(), "transactional")).join("")}${PICK_PAGES.map(p=>smLink(LINK+pickHref(p), p.name, p.short.toLowerCase(), "transactional")).join("")}</div></section>
  ${CATEGORIES.map(c=>`<section class="block"><h2><a href="${LINK}/${c.slug}/" title="${smTip(c.title.toLowerCase(), "navigational")}" data-intent="navigational">${c.num} · ${c.title}</a></h2><div class="chips">${c.topics.map(t=>smGuideLink(c,t)).join("")}</div></section>`).join("")}
  <section class="block"><h2>Industries <span class="tiny">playbooks · commercial</span></h2><div class="chips">${INDUSTRIES.map(i=>smLink(LINK+"/"+i.slug+"/", i.title, (i.title||"").toLowerCase(), "commercial")).join("")}</div></section>
  <section class="block"><h2>Business types &amp; careers <span class="tiny">playbooks · commercial</span></h2><div class="chips">${[...BUSINESS_TYPES,...CAREERS].map(i=>smLink(LINK+"/"+i.slug+"/", i.title, (i.title||"").toLowerCase(), "commercial")).join("")}</div></section>
  <section class="block"><h2>Case studies &amp; journal <span class="tiny">proof &amp; support · informational</span></h2><div class="chips">${[...CASE_STUDIES.map(c=>smLink(LINK+"/"+c.slug+"/", c.title, (c.title+" case study").toLowerCase(), "informational")),...BLOG_POSTS.map(b=>smLink(LINK+"/blog/"+b.slug+"/", b.title, b.title.toLowerCase(), "informational"))].join("")}</div></section></div>`;
}
/* ---------- interactive resource tools ---------- */
function toolBySlug(slug){ return TOOLS.find(t => t.slug === slug); }
function toolFields(tool){
  if (tool.kind === "calendar"){
    const out = [...tool.fields];
    for (let w = 1; w <= 4; w++) for (const f of WEEK_FIELDS) out.push({ id:`w${w}_${f.id}`, label:`Week ${w} — ${f.label}` });
    return out;
  }
  if (tool.kind === "budget") return [...tool.fields, ...tool.buckets.map(b => ({ id:b.id, label:b.label + " (%)" }))];
  return tool.fields;
}
function auditItems(tool){ return (tool.groups || []).flatMap(g => g.items); }
function initialVals(tool){
  const v = {};
  if (tool.kind === "budget") for (const b of tool.buckets) v[b.id] = String(b.def);
  return v;
}
function moneyFmt(n){ return "$" + Math.round(n).toLocaleString("en-US"); }
function budgetWarnings(tool, vals){
  const pcts = tool.buckets.map(b => parseFloat(vals[b.id]) || 0);
  const sum = pcts.reduce((a, b) => a + b, 0);
  const byId = {};
  tool.buckets.forEach((b, i) => byId[b.id] = pcts[i]);
  const w = [];
  if (sum > 0 && sum !== 100) w.push(`Percentages add to ${sum}%, not 100% — balance them before approving this budget.`);
  if (byId.testing > 0 && byId.testing < 5) w.push("Testing reserve under 5% leaves almost nothing to learn with — new loops will never get a fair trial.");
  if (byId.testing > 20) w.push("A testing reserve over 20% usually means proven channels are being starved to fund experiments that have not earned it yet.");
  if (byId.acquisition > 70) w.push("Acquisition above 70% typically starves retention — check churn before scaling spend on new customers.");
  if (byId.acquisition > 50 && byId.retention < 15) w.push("Retention under 15% while acquisition dominates is a leaky-bucket risk: new customers arrive into a base that is leaving.");
  return w;
}
function filled(v){ return v !== undefined && v !== null && String(v).trim() !== "" && v !== false; }
function toolDocText(tool, vals){
  const line = (label, val) => `${label}: ${filled(val) ? String(val).trim() : "________"}`;
  if (tool.kind === "audit"){
    const parts = [tool.name.toUpperCase(), ""];
    for (const g of tool.groups){
      parts.push(g.title);
      for (const it of g.items) parts.push(`[${vals[it.id] ? "x" : " "}] ${it.label}`);
      parts.push("");
    }
    for (const f of tool.fields) parts.push(line(f.label, vals[f.id]));
    return parts.join("\n");
  }
  if (tool.kind === "calendar"){
    const parts = [tool.name.toUpperCase(), ...tool.fields.map(f => line(f.label, vals[f.id])), ""];
    for (let w = 1; w <= 4; w++){
      parts.push(`Week ${w} — ${filled(vals[`w${w}_asset`]) ? String(vals[`w${w}_asset`]).trim() : "________"} (${filled(vals[`w${w}_channel`]) ? vals[`w${w}_channel`] : "channel not set"})`);
      parts.push(`  Pillar: ${filled(vals[`w${w}_pillar`]) ? vals[`w${w}_pillar`] : "________"} · Owner: ${filled(vals[`w${w}_owner`]) ? vals[`w${w}_owner`] : "________"} · Status: ${filled(vals[`w${w}_status`]) ? vals[`w${w}_status`] : "Planned"}`);
      parts.push(`  Repurpose into: ${filled(vals[`w${w}_repurpose`]) ? vals[`w${w}_repurpose`] : "________"}`);
    }
    if (tool.checks && tool.checks.length){
      parts.push("", "Distribution checklist (per asset):");
      for (const c of tool.checks) parts.push(`[${vals[c.id] ? "x" : " "}] ${c.label}`);
    }
    return parts.join("\n");
  }
  if (tool.kind === "budget"){
    const total = parseFloat(vals.total) || 0;
    const pcts = tool.buckets.map(b => parseFloat(vals[b.id]) || 0);
    const sum = pcts.reduce((a, b) => a + b, 0);
    const parts = [tool.name.toUpperCase(), `Total monthly budget: ${total ? moneyFmt(total) : "________"}`, ""];
    tool.buckets.forEach((b, i) => parts.push(`${b.label}: ${pcts[i]}%${total ? ` = ${moneyFmt(total * pcts[i] / 100)} / month` : ""}`));
    parts.push(`Total allocated: ${sum}%`, line("Reallocation review date", vals.reviewDate));
    const warns = budgetWarnings(tool, vals);
    if (warns.length){ parts.push("", "Guardrails to check:"); for (const w of warns) parts.push(`! ${w}`); }
    return parts.join("\n");
  }
  return [tool.name.toUpperCase(), ...tool.fields.map(f => line(f.label, vals[f.id]))].join("\n");
}
function toolDocHtml(tool, vals){
  const v = x => filled(x) ? esc(String(x).trim()) : "<em>Not filled in yet</em>";
  const cell = x => filled(x) ? esc(String(x).trim()) : "—";
  const row = (label, val) => `<p><span class="dlabel">${label}</span><span class="dval">${v(val)}</span></p>`;
  if (tool.kind === "audit"){
    let h = `<h3>${esc(tool.name)}</h3>`;
    for (const g of tool.groups){
      h += `<h4>${esc(g.title)}</h4>` + g.items.map(it => `<div class="chk ${vals[it.id] ? "done" : "todo"}">${esc(it.label)}${it.hint ? `<span>${esc(it.hint)}</span>` : ""}</div>`).join("");
    }
    return h + tool.fields.map(f => row(f.label, vals[f.id])).join("");
  }
  if (tool.kind === "calendar"){
    let h = `<h3>${esc(tool.name)}</h3>` + tool.fields.map(f => row(f.label, vals[f.id])).join("");
    h += `<div class="tool-table-wrap"><table><tr><th>Week</th><th>Pillar</th><th>Asset</th><th>Owner</th><th>Channel</th><th>Repurpose into</th><th>Status</th></tr>`;
    for (let w = 1; w <= 4; w++) h += `<tr><td>${w}</td><td>${cell(vals[`w${w}_pillar`])}</td><td>${cell(vals[`w${w}_asset`])}</td><td>${cell(vals[`w${w}_owner`])}</td><td>${cell(vals[`w${w}_channel`])}</td><td>${cell(vals[`w${w}_repurpose`])}</td><td>${cell(vals[`w${w}_status`])}</td></tr>`;
    h += `</table></div>`;
    if (tool.checks && tool.checks.length) h += `<h4>Distribution checklist — every asset</h4>` + tool.checks.map(c => `<div class="chk ${vals[c.id] ? "done" : "todo"}">${esc(c.label)}</div>`).join("");
    return h;
  }
  if (tool.kind === "budget"){
    const total = parseFloat(vals.total) || 0;
    const pcts = tool.buckets.map(b => parseFloat(vals[b.id]) || 0);
    const sum = pcts.reduce((a, b) => a + b, 0);
    let h = `<h3>${esc(tool.name)}</h3><p><span class="dlabel">Total per month</span><span class="dval">${total ? moneyFmt(total) : "<em>Not filled in yet</em>"}</span></p>`;
    h += `<div class="tool-table-wrap"><table><tr><th>Bucket</th><th>Share</th><th>Per month</th></tr>`;
    tool.buckets.forEach((b, i) => h += `<tr><td><b>${esc(b.label)}</b><br><span style="color:var(--muted);font-size:12.5px">${esc(b.note)}</span></td><td>${pcts[i]}%</td><td>${total ? moneyFmt(total * pcts[i] / 100) : "—"}</td></tr>`);
    h += `<tr class="tot"><td>Total allocated</td><td>${sum}%</td><td>${total && sum === 100 ? moneyFmt(total) : "—"}</td></tr></table></div>`;
    const warns = budgetWarnings(tool, vals);
    if (warns.length) h += `<div class="tool-warn"><b>Guardrails to check</b><ul style="margin:0;padding-left:18px">${warns.map(w => `<li>${esc(w)}</li>`).join("")}</ul></div>`;
    return h + row("Reallocation review date", vals.reviewDate);
  }
  return `<h3>${esc(tool.name)}</h3>` + tool.fields.map(f => row(f.label, vals[f.id])).join("");
}
function fieldInputHtml(f){
  const hint = f.hint ? `<span class="hint">${esc(f.hint)}</span>` : "";
  if (f.type === "textarea") return `<label>${esc(f.label)}<textarea name="${f.id}" rows="3" placeholder="${esc(f.ph || "")}"></textarea>${hint}</label>`;
  if (f.type === "select") return `<label>${esc(f.label)}<select name="${f.id}"><option value="">Select…</option>${(f.options || []).map(o => `<option>${esc(o)}</option>`).join("")}</select>${hint}</label>`;
  return `<label>${esc(f.label)}<input type="${f.type || "text"}" name="${f.id}" placeholder="${esc(f.ph || "")}">${hint}</label>`;
}
function toolFormHtml(tool){
  if (tool.kind === "audit"){
    let h = tool.groups.map(g => `<fieldset><legend>${esc(g.title)}</legend>${g.items.map(it => `<label class="check"><input type="checkbox" name="${it.id}"><span>${esc(it.label)}${it.hint ? `<small>${esc(it.hint)}</small>` : ""}</span></label>`).join("")}</fieldset>`).join("");
    return h + tool.fields.map(fieldInputHtml).join("");
  }
  if (tool.kind === "calendar"){
    let h = tool.fields.map(fieldInputHtml).join("");
    for (let w = 1; w <= 4; w++){
      h += `<fieldset><legend>Week ${w}</legend>` + WEEK_FIELDS.map(f => fieldInputHtml({ ...f, id:`w${w}_${f.id}`, type: f.options ? "select" : "text" })).join("") + `</fieldset>`;
    }
    if (tool.checks && tool.checks.length) h += `<fieldset><legend>Distribution checklist — every asset</legend>` + tool.checks.map(c => `<label class="check"><input type="checkbox" name="${c.id}"><span>${esc(c.label)}</span></label>`).join("") + `</fieldset>`;
    return h;
  }
  if (tool.kind === "budget"){
    let h = tool.fields.map(fieldInputHtml).join("");
    h += tool.buckets.map(b => `<fieldset><legend>${esc(b.label)}</legend><span class="hint" style="display:block;margin-bottom:6px">${esc(b.note)}</span><div class="range-row"><input type="range" name="${b.id}_r" min="0" max="100" step="1" value="${b.def}" aria-label="${esc(b.label)} percentage"><input type="number" name="${b.id}_n" min="0" max="100" value="${b.def}" aria-label="${esc(b.label)} percent"><span>%</span></div><div class="bucket-amt" id="amt_${b.id}">— / month</div></fieldset>`).join("");
    return h;
  }
  return tool.fields.map(fieldInputHtml).join("");
}
function toolProgress(tool, vals){
  if (tool.kind === "audit"){
    const items = auditItems(tool);
    return items.length ? Math.round(items.filter(it => vals[it.id]).length / items.length * 100) : 0;
  }
  const fields = toolFields(tool);
  let done = fields.filter(f => filled(vals[f.id])).length;
  let all = fields.length;
  if (tool.checks){ done += tool.checks.filter(c => vals[c.id]).length; all += tool.checks.length; }
  return all ? Math.round(done / all * 100) : 0;
}
function renderTool(slug){
  const tool = toolBySlug(slug);
  if (!tool) return render404();
  setSEO({ title:tool.metaTitle, path:`/resources/${tool.slug}/`, description:tool.metaDesc, jsonLd: crumbLd([{name:"Home",path:"/"},{name:"Resources",path:"/resources/"},{name:tool.short,path:`/resources/${tool.slug}/`}]) });
  const others = TOOLS.filter(t => t.slug !== tool.slug).map(t => `<a class="card" href="${LINK}/resources/${t.slug}/"><span class="card-num">${t.code}</span><h3>${t.name}</h3><p>${t.desc}</p><span class="card-meta">Open tool →</span></a>`).join("");
  app.innerHTML = `<div class="wrap"><div class="tool-no-print">${breadcrumbs([{name:"Home",href:LINK+"/"},{name:"Resources",href:LINK+"/resources/"},{name:tool.short}])}<p class="eyebrow">Free tool · ${tool.code}</p><h1>${tool.name}</h1><p class="lede">${tool.desc}</p><section class="block">${parasHtml(tool.intro)}</section></div>
  <div class="tool-actions tool-no-print"><div class="tool-progress"><div id="toolBar"></div></div><span class="tool-progress-label" id="toolPct">0% filled in</span></div>
  <div class="tool-actions tool-no-print"><button class="btn" id="toolCopy">Copy document</button><button class="btn ghost" id="toolDl">Download .txt</button><button class="btn ghost" id="toolPrint">Print / PDF</button><button class="btn ghost" id="toolExample">Fill with an example</button><button class="btn ghost" id="toolClear">Clear</button></div>
  <p class="tiny tool-no-print" id="toolSaved">Your entries autosave in this browser only — nothing is sent anywhere. Copy, download or print to keep your version.</p>
  <div class="tool-layout"><section class="tool-no-print"><h2>Fill it in</h2><form id="toolForm" class="form tool-form" onsubmit="return false">${toolFormHtml(tool)}</form></section>
  <aside class="tool-preview"><h2>Your document</h2><div class="tool-doc" id="toolDoc">${toolDocHtml(tool, initialVals(tool))}</div></aside></div>
  <div class="tool-no-print"><section class="block"><h2>How to use this properly</h2>${parasHtml(tool.howto)}</section>
  ${faqBlock(tool.faqs)}
  <section class="block"><h2>Pair this tool with the guide</h2>${parasHtml(`This template compresses the method in the <a href="${LINK}${tool.guidePath}">${tool.guideLabel}</a>. If a field here is hard to fill in, that guide is where the reasoning lives — read the relevant section, then come back and finish the line.`)}</section>
  <section class="block"><h2>Other templates</h2><div class="grid">${others}</div></section>${libraryCta()}</div></div>`;
  if (!isBrowser) return;
  bindTool(tool);
}
function bindTool(tool){
  const form = $("#toolForm"), doc = $("#toolDoc");
  if (!form || !doc) return;
  const KEY = "mg_tool_" + tool.slug;
  const collect = () => {
    const vals = {};
    form.querySelectorAll("[name]").forEach(el => {
      if (tool.kind === "budget" && /_(r|n)$/.test(el.name)) vals[el.name.slice(0, -2)] = el.value;
      else if (el.type === "checkbox") vals[el.name] = el.checked;
      else vals[el.name] = el.value;
    });
    return vals;
  };
  const apply = vals => {
    form.querySelectorAll("[name]").forEach(el => {
      if (tool.kind === "budget" && /_(r|n)$/.test(el.name)){ const v = vals[el.name.slice(0, -2)]; if (v !== undefined) el.value = v; }
      else if (el.type === "checkbox"){ if (vals[el.name] !== undefined) el.checked = !!vals[el.name]; }
      else if (vals[el.name] !== undefined) el.value = vals[el.name];
    });
  };
  const update = () => {
    const vals = collect();
    doc.innerHTML = toolDocHtml(tool, vals);
    const pct = toolProgress(tool, vals);
    const bar = $("#toolBar"), lab = $("#toolPct");
    if (bar) bar.style.width = pct + "%";
    if (lab) lab.textContent = (tool.kind === "audit" ? `${auditItems(tool).filter(it => vals[it.id]).length} of ${auditItems(tool).length} checks passed` : `${pct}% filled in`);
    if (tool.kind === "budget"){
      const total = parseFloat(vals.total) || 0;
      for (const b of tool.buckets){ const s = $("#amt_" + b.id); if (s) s.textContent = total ? `${moneyFmt(total * (parseFloat(vals[b.id]) || 0) / 100)} / month` : "— / month"; }
    }
    try { localStorage.setItem(KEY, JSON.stringify(vals)); } catch(e){}
  };
  try { const saved = JSON.parse(localStorage.getItem(KEY) || "null"); if (saved) apply(saved); } catch(e){}
  form.addEventListener("input", e => {
    if (tool.kind === "budget" && e.target.name && /_(r|n)$/.test(e.target.name)){
      const base = e.target.name.slice(0, -2), other = form.querySelector(`[name="${base}_${e.target.name.endsWith("_r") ? "n" : "r"}"]`);
      if (other) other.value = e.target.value;
    }
    update();
  });
  form.addEventListener("change", update);
  const flash = (btn, txt, done) => { const old = btn.textContent; btn.textContent = done; setTimeout(() => btn.textContent = old, 1600); };
  $("#toolCopy").addEventListener("click", async e => {
    const txt = toolDocText(tool, collect()), btn = e.currentTarget;
    try { await navigator.clipboard.writeText(txt); }
    catch { const ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); }
    flash(btn, btn.textContent, "Copied ✓");
  });
  $("#toolDl").addEventListener("click", () => {
    const blob = new Blob([toolDocText(tool, collect())], { type:"text/plain" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = tool.slug + ".txt"; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  });
  $("#toolPrint").addEventListener("click", () => window.print());
  $("#toolExample").addEventListener("click", () => { apply(tool.example); update(); const s = $("#toolSaved"); if (s) s.textContent = "Example filled in — edit any line to make it yours. Your edits autosave here."; });
  $("#toolClear").addEventListener("click", () => {
    if (!confirm("Clear this tool? Your autosaved entries will be deleted.")) return;
    try { localStorage.removeItem(KEY); } catch(e){}
    form.reset(); update();
  });
  update();
}
/* ---------- Amazon.in picks pages ---------- */
function pickHref(p){ return p.integratedInto ? p.integratedInto : `/resources/${p.slug}/`; }
function pickCardHtml(p){
  return `<div class="pick-card"><h3>${esc(p.name)}</h3><p class="pick-best">${esc(p.bestFor)}</p><p>${p.specs.map(s => esc(s)).join(" · ")}</p><p>${esc(p.why)}</p>${p.caution ? `<p class="tiny"><b>Check before buying:</b> ${esc(p.caution)}</p>` : ""}<p><a class="btn" href="${amazonLink(p.asin)}" target="_blank" rel="sponsored nofollow noopener">View on Amazon.in →</a></p><p class="pick-meta">ASIN ${esc(p.asin)} · Price and variant are live on Amazon.in — links carry our Associate tag (marketersguid-21) at no extra cost to you.</p></div>`;
}
function pickBySlug(slug){ return PICK_PAGES.find(p => p.slug === slug); }
function bookPicksSection(){
  return `<section class="block" id="buyshelf"><h2>Buy the shelf on Amazon.in</h2><div class="answer"><b>Affiliate disclosure:</b> the buttons below are Amazon.in affiliate links (tag marketersguid-21). If you buy through them we may earn a commission at no extra cost to you. Titles are chosen by the shelf criteria in this guide — no publisher or manufacturer pays for placement, and we do not print prices because they change; check the live price and edition on Amazon.in.</div>${BOOK_PICKS.map(pickCardHtml).join("")}</section>`;
}
function renderPickPage(slug){
  const page = pickBySlug(slug);
  if (!page || page.integratedInto) return render404();
  setSEO({ title:page.metaTitle, path:`/resources/${page.slug}/`, description:page.metaDesc, jsonLd: crumbLd([{name:"Home",path:"/"},{name:"Resources",path:"/resources/"},{name:page.short,path:`/resources/${page.slug}/`}]) });
  const others = PICK_PAGES.filter(p => p.slug !== page.slug).map(p => `<a class="card" href="${LINK}${pickHref(p)}"><span class="card-num">${p.code}</span><h3>${p.name}</h3><p>${p.desc}</p><span class="card-meta">Open picks →</span></a>`).join("");
  const pairLinks = [`<a href="${LINK}${page.guidePath}">${page.guideLabel}</a>`];
  if (page.guide2Path) pairLinks.push(`<a href="${LINK}${page.guide2Path}">${page.guide2Label}</a>`);
  app.innerHTML = `<div class="wrap">${breadcrumbs([{name:"Home",href:LINK+"/"},{name:"Resources",href:LINK+"/resources/"},{name:page.short}])}
  <p class="eyebrow">Gear &amp; book picks · ${page.code}</p><h1>${page.name}</h1><p class="lede">${page.desc}</p>
  <div class="answer"><b>Affiliate disclosure:</b> buttons on this page are Amazon.in affiliate links carrying our Associate tag (marketersguid-21). If you buy through them we may earn a commission at no extra cost to you. Picks are chosen by the criteria below — no manufacturer pays for placement, commission size never decides a pick, and we do not print prices because they change; the live price, variant and stock are on Amazon.in.</div>
  <section class="block">${parasHtml(page.intro)}</section>
  <section class="block"><h2>How we choose</h2><ul class="ticks">${page.criteria.map(([h, b]) => `<li><b>${esc(h)}.</b> ${esc(b)}</li>`).join("")}</ul></section>
  <section class="block"><h2>The picks</h2>${page.products.length ? page.products.map(pickCardHtml).join("") : `<p>This shortlist is being verified one product at a time against live Amazon.in pages (title, ASIN and specifications checked). Picks appear here only once verified — the criteria above are the standard every entry must pass.</p>`}</section>
  <section class="block"><h2>Common mistakes</h2><ul class="ticks warn">${page.mistakes.map(m => `<li>${esc(m)}</li>`).join("")}</ul></section>
  ${faqBlock(page.faqs)}
  <section class="block"><h2>Pair these picks with the guide</h2>${parasHtml(`Gear and books earn their keep inside a workflow. Work through ${pairLinks.join(" and ")} for the method, then come back to this page and buy only what the method actually requires.`)}</section>
  <div class="tool-no-print"><section class="block"><h2>Other picks</h2><div class="grid">${others}</div></section>${libraryCta()}</div></div>`;
}
function renderResources(){
  setSEO({ title:"Templates & Resources — MarketersGuide.org", path:"/resources/", description:"Free interactive marketing templates: one-page plan, content calendar, SEO audit checklist, campaign brief, persona worksheet and budget allocator. Fill, autosave, print.", jsonLd: crumbLd([{name:"Home",path:"/"},{name:"Resources",path:"/resources/"}]) });
  app.innerHTML = `<div class="wrap">${breadcrumbs([{name:"Home",href:LINK+"/"},{name:"Resources"}])}<h1>Templates &amp; resources</h1><p class="lede">Six working tools, not downloads. Open one, fill it in, and take away your finished document.</p>
  <section class="block"><h2>How to use these</h2>${parasHtml(`Open a tool and fill in the fields — your document builds beside the form as you type, and your entries autosave in this browser (nothing is sent anywhere, and no account is needed). When it reads like a decision rather than a worksheet, copy it into your docs, download it as text, or print it to PDF for the workshop wall. Assign one owner and one review date on the day you adopt a template; documents without owners rot within a quarter as channels, prices and team members change. The finished version you copy out is the one to keep as the version of record, so improvements accumulate instead of scattering across decks.`)}</section>
  <section class="block"><h2>Which template when</h2><ul class="ticks"><li><b><a href="${LINK}/resources/marketing-plan/">Marketing plan</a></b> — yearly or quarterly direction: objectives, audience, positioning, channels, budget and metrics on one sheet. Pair with the <a href="${LINK}/marketing-strategy/marketing-plan/">marketing plan guide</a> when choices need defending.</li><li><b><a href="${LINK}/resources/content-calendar/">Content calendar</a></b> — monthly execution: topics, owners, channels and repurposing slots. Pair with the <a href="${LINK}/content-marketing/content-planning/">content planning guide</a> so priorities turn into production-ready specifications.</li><li><b><a href="${LINK}/resources/seo-audit-checklist/">SEO audit</a></b> — quarterly health check in priority order: indexation, crawl, speed, intent mapping and authority. Pair with the <a href="${LINK}/seo/seo-audit/">SEO audit guide</a>; fix the top three findings before re-auditing.</li><li><b><a href="${LINK}/resources/campaign-brief/">Campaign brief</a></b> — before any significant spend: audience, insight, single message, proof, CTA, budget and kill criteria. Pair with the <a href="${LINK}/advertising/advertising-campaigns/">advertising campaigns guide</a>; vague briefs are the root cause behind most media blame.</li><li><b><a href="${LINK}/resources/buyer-persona/">Buyer persona worksheet</a></b> — before messaging work: jobs, pains, gains, objections and scroll-stopping angles. Pair with the <a href="${LINK}/market-research/buyer-persona/">buyer persona guide</a>; retire personas that never change a brief.</li><li><b><a href="${LINK}/resources/budget-allocator/">Budget allocator</a></b> — annual or quarterly planning: acquisition versus retention versus brand with guardrails and a testing reserve. Pair with the <a href="${LINK}/marketing-strategy/marketing-budget/">marketing budget guide</a> and reallocate the moment evidence arrives.</li></ul></section>
  <div class="grid">${TOOLS.map(t => `<a class="card" href="${LINK}/resources/${t.slug}/"><span class="card-num">${t.code}</span><h3>${t.name}</h3><p>${t.desc}</p><span class="card-meta">Open the tool →</span><span class="tiny" style="display:block;margin-top:4px">Fill in · autosaves here · copy / download / print your version</span></a>`).join("")}</div>
  <section class="block"><h2>Gear &amp; book picks</h2>${parasHtml(`Beyond templates, six disclosed Amazon.in shortlists live here — one per buyer job, each with its choosing criteria stated before the products. Books integrate into the <a href="${LINK}/marketing-books/">marketing books shelf</a>; the rest are creator kit, desk setup, reading setup, gaming laptops for creators and software worth renewing. Every pick carries the same disclosure: affiliate links (tag marketersguid-21) at no extra cost to you, chosen by criteria, never by commission size.`)}<div class="grid">${PICK_PAGES.map(p=>`<a class="card" href="${LINK}${pickHref(p)}"><span class="card-num">${p.code}</span><h3>${p.name}</h3><p>${p.desc}</p><span class="card-meta">Open picks →</span></a>`).join("")}</div></section>
  <section class="block"><h2>Template questions, answered</h2>${parasHtml(`<b>Do I need all six?</b> No — adopt the one that serves this quarter's constraint, then add the next when the first runs on routine. A team that runs one template weekly beats a team that downloads six and runs none.`)}${parasHtml(`<b>How often should each be revisited?</b> Plans and budgets quarterly, the SEO audit monthly on your top templates, briefs per campaign, personas yearly or when win rates slip. Put the next review date on the document itself or it will not happen.`)}${parasHtml(`<b>Is my work saved anywhere I can't see?</b> No. Entries save only in this browser on this device, so you can close the tab and return later. Nothing is uploaded and no account is created — copy, download or print whenever you want a portable copy.`)}${parasHtml(`<b>Can I share these with clients or students?</b> Yes — they are made to be used. Keep the attribution line when you republish adapted versions, and prefer linking here over copying the whole library; the guides around each template explain the reasoning the template compresses.`)}</section>${libraryCta()}</div>`;
}
function renderAdmin(){
  setSEO({ title:"Admin — MarketersGuide.org", path:"/admin/", description:"Add or edit knowledge pages stored locally (demo CMS workflow).", jsonLd: crumbLd([{name:"Home",path:"/"},{name:"Admin",path:"/admin/"}]) });
  const pages = getCustom();
  app.innerHTML = `<div class="wrap narrow">${breadcrumbs([{name:"Home",href:LINK+"/"},{name:"Admin"}])}<h1>Content admin</h1>
  <p>Add a knowledge page to any discipline. Pages save to this browser (localStorage) and merge into navigation, search and sitemap immediately — demonstrating the centralised-CMS workflow. Export JSON to promote drafts into <code>src/data.js</code>.</p>
  <section class="block"><h2>New page</h2><form id="pgForm" class="form">
  <label>Title<input id="pgTitle" required placeholder="e.g. Demographic Segmentation"></label>
  <label>Discipline<select id="pgCat">${CATEGORIES.map(c=>`<option value="${c.slug}">${c.title}</option>`).join("")}</select></label>
  <label>Body (supports paragraphs)<textarea id="pgBody" rows="6" required placeholder="Write the guide…"></textarea></label>
  <button type="submit">Publish page</button></form></section>
  <section class="block"><h2>Draft pages (${pages.length})</h2>${pages.map((p,i)=>`<div class="result"><b>${esc(p.title)}</b><span>${esc(p.cat)} · <a href="${LINK}/${esc(p.cat)}/${esc(p.slug)}/" data-custom-view>view</a> · <button class="btn ghost" data-del="${i}">delete</button></span></div>`).join("")||"<p class='tiny'>No drafts yet.</p>"}
  ${pages.length?`<button class="btn" id="expBtn">Export JSON for src/data.js</button><pre id="expOut" class="tiny"></pre>`:""}</section></div>`;
  if (!isBrowser) return;
  $("#pgForm").addEventListener("submit", e=>{ e.preventDefault();
    const title = $("#pgTitle").value.trim(); const cat = $("#pgCat").value; const body = $("#pgBody").value.trim();
    const arr = getCustom(); arr.push({ title, cat, slug:slugify(title), body }); localStorage.setItem("mg_custom_pages", JSON.stringify(arr)); history.pushState({}, "", LINK + `/${cat}/${slugify(title)}/`); route(true); });
  app.querySelectorAll("[data-custom-view]").forEach(a=>a.addEventListener("click", event=>{
    event.preventDefault();
    history.pushState({}, "", a.getAttribute("href"));
    route(true);
  }));
  app.querySelectorAll("[data-del]").forEach(b=>b.addEventListener("click", ()=>{
    if (!confirm("Delete this draft page?")) return;
    const arr = getCustom(); arr.splice(+b.dataset.del,1); localStorage.setItem("mg_custom_pages", JSON.stringify(arr)); route();
  }));
  $("#expBtn")?.addEventListener("click", ()=>{ $("#expOut").textContent = JSON.stringify(getCustom(), null, 2); });
}
function renderAbout(){
  setSEO({ title:"About — What MarketersGuide.org Is & Where to Start | MarketersGuide.org", path:"/about/", description:"MarketersGuide.org is a structured marketing reference library: 277 guides across 15 disciplines, industry playbooks, templates and case studies. Start here.", jsonLd: crumbLd([{name:"Home",path:"/"},{name:"About",path:"/about/"}]) });
  app.innerHTML = `<div class="wrap narrow">${breadcrumbs([{name:"Home",href:LINK+"/"},{name:"About"}])}
  <p class="eyebrow">Start here</p><h1>What is MarketersGuide.org?</h1>
  <p class="lede">A structured reference library for marketing — 277 guides across 15 disciplines, plus industry playbooks, templates and case studies. Look up what you need, in the order you need it.</p>
  ${byline("Editorial standard", "Effective " + LIBRARY_EDITION)}
  <section class="block"><h2>The problem with learning marketing</h2>${parasHtml(`Marketing knowledge is scattered: a blog post here, a guru thread there, a 40-minute video that never states its assumptions. You drown in tips with no order — tactics before foundations, frameworks with no worked examples, advice with no stated limits. This library is built the other way: foundations first, one job per page, every claim checkable. If you only remember one rule for using this site, it is this: <b>start from your decision, not from the homepage.</b>`)}</section>
  <section class="block"><h2>Pick your path</h2><ol class="steps"><li><b>Learn a discipline.</b> New to an area? Start at its discipline page — e.g. <a href="${LINK}/seo/">SEO</a>, <a href="${LINK}/email-marketing/">email marketing</a>, <a href="${LINK}/marketing-strategy/">strategy</a> — and read its guides in order. Foundations first, advanced pages later.</li><li><b>Solve one job.</b> Have a decision to make? Search the library for the exact task — <a href="${LINK}/seo/keyword-research/">keyword research</a>, <a href="${LINK}/email-marketing/email-marketing/">email marketing</a>, <a href="${LINK}/ppc/google-search-ads/">Google Search ads</a> — and follow the method, worked example and mistakes list.</li><li><b>Copy a playbook.</b> Work in a specific industry? The <a href="${LINK}/saas-marketing/">25 industry and business playbooks</a> translate the general guides to your context — SaaS, real estate, healthcare, small business and more.</li></ol></section>
  <section class="block"><h2>How the library is organised</h2><ul class="ticks"><li><b>15 disciplines</b> — from <a href="${LINK}/marketing-fundamentals/">fundamentals</a> and <a href="${LINK}/market-research/">research</a> to <a href="${LINK}/martech-ai/">martech &amp; AI</a>. Each discipline page lists its guides in learning order.</li><li><b>277 guides</b> — one page, one job. Every guide follows the same shape: definition, method, worked example with numbers, common mistakes, FAQs, cited sources.</li><li><b>25 playbooks</b> — industry, business-type and career guides that apply the library to a real context.</li><li><b>Journal &amp; case studies</b> — the <a href="${LINK}/blog/">journal</a> goes deeper on single questions; <a href="${LINK}/case-studies/">case studies</a> show what worked, with numbers.</li><li><b>Templates &amp; tools</b> — <a href="${LINK}/resources/">interactive planners</a> that autosave in your browser: briefs, calendars, audits and a budget allocator.</li></ul></section>
  <section class="block"><h2>Who it is for</h2><ul class="ticks"><li><b>Founders doing their own marketing</b> — follow path 2: one job at a time, no theory detours.</li><li><b>Marketers levelling up</b> — follow path 1 in your weakest discipline, then path 3 for your industry.</li><li><b>Students</b> — read <a href="${LINK}/marketing-fundamentals/">fundamentals</a> and <a href="${LINK}/marketing-frameworks/">frameworks</a> end to end; cite the primary sources, not us.</li></ul></section>
  <section class="block"><h2>How a guide is built</h2><ol class="steps"><li><b>Define the job.</b> One intent per page, checked against what searchers actually ask.</li><li><b>Write to the procedure.</b> Definition, method, worked example with numbers, mistakes, FAQs — no filler sections.</li><li><b>Show the evidence.</b> Peer-reviewed papers first, then industry studies, then official docs — each with a plain-English note on what it means for you.</li><li><b>State the limits.</b> Every guide says where it does not apply. Frameworks chained, not worshipped.</li></ol></section>
  <section class="block"><h2>Money and measurement topics</h2>${parasHtml(`CAC, ROI, ROAS and attribution pages show formulas with numerators, windows and baseline warnings. They recommend triangulation (last-click for direction, cohorts for pattern, incrementality for causality) and never present a single metric as truth. Tool pages score by job and total cost, and say what to skip. Six Resources picks areas (books, creator kit, desk setup, reading setup, gaming laptops and software) carry disclosed Amazon.in affiliate links (tag marketersguid-21): picks follow published criteria on each page, commission size never decides a pick, and no manufacturer pays for placement.`)}</section>
  <section class="block"><h2>What this site is not</h2><ul class="ticks"><li>No news cycle and no hot takes — pages are reference editions, reviewed, not rushed.</li><li>No guru advice without evidence — claims link to sources you can inspect.</li><li>No pay-to-rank lists — no manufacturer can pay for placement. Amazon.in affiliate links appear only on the six disclosed Resources picks areas.</li></ul></section>
  <section class="block"><h2>Recent corrections</h2>${parasHtml(`Corrections are published here, not silently absorbed. December 2026: fixed the churn-adjusted payback maths in the <a href="${LINK}/marketing-analytics/customer-acquisition-cost/">customer acquisition cost guide</a> — with 5% monthly churn, a $150 CAC at $50 monthly profit pays back in about 3.2 months, not past five as previously stated; the full month-by-month walk is now shown so readers can check it. Replaced generic homepage source links with specific cited pages plus plain-English notes on every money-topic guide (acquisition cost, lifetime value, ROI, ROAS, attribution, CPA, budget, conversion tracking). Rewrote several hundred template-generated sentences where topic names had been substituted into fixed grammar. Each fix sits inside the affected page's December 2026 review. Also in December 2026: added six disclosed Amazon.in picks areas in Resources (books integrated into the marketing-books shelf, plus creator kit, desk setup, reading setup, gaming laptops and software pages) under Associate tag marketersguid-21 — selection criteria are published on each page, commission never decides a pick, and no manufacturer pays for placement.`)}</section>
  <section class="block"><h2>Dates, corrections and contact</h2>${parasHtml(`The library was written in ${LIBRARY_EDITION}. There are no invented per-page publish dates; substantively refreshed pages carry the review month in the byline. Found an error — a broken link, an outdated platform limit, a number that no longer holds? Send the page URL and the exact sentence to <a href="${LINK}/contact/">contact</a>; consequential errors are checked against primary documentation and the fix is recorded in the byline. You may quote short passages with attribution and a link; do not republish full guides.`)}</section></div>`;
}
function renderContact(){
  setSEO({ title:"Contact — MarketersGuide.org", path:"/contact/", description:"How to report an error, suggest a topic, or cite MarketersGuide.org.", jsonLd: crumbLd([{name:"Home",path:"/"},{name:"Contact",path:"/contact/"}]) });
  app.innerHTML = `<div class="wrap narrow">${breadcrumbs([{name:"Home",href:LINK+"/"},{name:"Contact"}])}
  <p class="eyebrow">Contact</p><h1>Contact</h1>
  <p class="lede">Corrections first, suggestions welcome. No pitches, no link schemes.</p>
  <section class="block"><h2>Email</h2>${parasHtml(`For anything below: <a href="mailto:info@marketersguide.org">info@marketersguide.org</a>. Include the page URL and the exact sentence for corrections; reports with a primary source get priority.`)}</section>
  <section class="block"><h2>Report an error</h2>${parasHtml(`Found something wrong — a broken link, an outdated platform limit, a number that no longer holds? Send the page URL, the exact sentence, and (if you have it) the current source. Consequential errors are reviewed against primary documentation and the fix is recorded in the page byline. See <a href="${LINK}/about/">how this library is written</a> for the editorial standard corrections are judged against.`)}</section>
  <section class="block"><h2>Suggest a topic</h2>${parasHtml(`Topic suggestions must name the searcher: who is asking, what decision the answer changes, and why the existing guides do not cover it. Suggestions that describe a real, unanswered question go into the topic backlog; the rest do not.`)}</section>
  <section class="block"><h2>Cite this library</h2>${parasHtml(`You may quote short passages with attribution and a link to the page. Do not republish full guides. Flagship guides carry cited sources — prefer the primary source when it settles the claim.`)}</section>
  <section class="block"><h2>Before you write</h2>${parasHtml(`Check the <a href="${LINK}/sitemap/">sitemap</a> or search first — suggested topics are often covered under a different name. Error reports need three things: the page URL, the exact sentence, and the current primary source if you have it. Topic suggestions need two: who is asking, and what decision the answer would change. Reports with sources and suggestions with named searchers go first; everything else joins the queue. No pitches, no guest posts, no link exchanges — those are deleted unread.`)}</section>
  <section class="block"><h2>Contact questions, answered</h2>${parasHtml(`<b>Will my correction be fixed?</b> Consequential errors — broken links, outdated platform limits, numbers that no longer hold — are checked against primary documentation and the fix is recorded in the page byline. Matters of emphasis or opinion are read but rarely change reference pages.`)}${parasHtml(`<b>Can I republish your guides?</b> Short passages with attribution and a link, yes. Full guides, no — link to the living page instead so your readers always see the corrected edition.`)}${parasHtml(`<b>Do you accept guest posts or paid links?</b> No. The library has no paid entries and no pay-to-rank placements. The six disclosed Amazon.in picks areas in Resources carry affiliate links chosen by published criteria — manufacturers cannot buy their way in, and pure link-selling offers are deleted unread.`)}</section></div>`;
}
function render404(){
  setSEO({ title:"Page not found — MarketersGuide.org", path:"/404/", description:"The page you requested does not exist. Search the library or browse the sitemap.", jsonLd: crumbLd([{name:"Home",path:"/"},{name:"Not found",path:"/404/"}]) });
  app.innerHTML = `<div class="wrap narrow">${breadcrumbs([{name:"Home",href:LINK+"/"},{name:"Not found"}])}<h1>That page doesn't exist (404)</h1><p class="lede">It may have moved. Try searching, or browse the disciplines below.</p><div class="grid">${CATEGORIES.slice(0,6).map(catCard).join("")}</div><p><a href="${LINK}/sitemap/">Full sitemap →</a></p></div>`;
}

/* ---------- header/footer/search ---------- */
function bindChrome(){
  const q = $("#q"), sug = $("#sug");
  const go = v => { location.assign(LINK+"/search/?q=" + encodeURIComponent(v)); sug.hidden = true; };
  let t;
  q.addEventListener("input", ()=>{ clearTimeout(t); t = setTimeout(()=>{
    const v = q.value.trim(); if (v.length < 2){ sug.hidden = true; return; }
    const r = searchAll(v).slice(0,7);
    sug.innerHTML = r.map(x=>`<a href="${x.href}"><b>${x.title}</b><span>${x.kind}</span></a>`).join("") || `<span class="nosug">No matches — press Enter to search anyway</span>`;
    sug.hidden = false;
  },120); });
  q.addEventListener("keydown", e=>{ if(e.key==="Enter") go(q.value.trim()); if(e.key==="Escape") sug.hidden = true; });
  document.addEventListener("click", e=>{ if(!sug.contains(e.target) && e.target!==q) sug.hidden = true; });
  $("#navToggle").addEventListener("click", ()=> document.body.classList.toggle("navopen"));
  document.addEventListener("click", e=>{ const a = e.target.closest("#siteNav a"); if(a) document.body.classList.remove("navopen"); });
  try { if (!document.documentElement.dataset.theme){ const s = localStorage.getItem("mg_theme"); document.documentElement.dataset.theme = (s === "dark" || s === "light") ? s : (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"); } } catch(e){}
  const paintTheme = ()=>{ const d = document.documentElement.dataset.theme === "dark"; const tt = $("#themeToggle"); if (tt){ tt.textContent = d ? "☀" : "☾"; tt.setAttribute("aria-pressed", String(d)); } };
  paintTheme();
  const tt = $("#themeToggle");
  if (tt) tt.addEventListener("click", ()=>{ const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; try { localStorage.setItem("mg_theme", next); } catch(e){} document.documentElement.dataset.theme = next; paintTheme(); });
}
function bindSearchHero(){
  if (!isBrowser) return;
  const go = ()=>{ const v = $("#heroQ").value.trim(); if(v) location.assign(LINK+"/search/?q="+encodeURIComponent(v)); };
  $("#heroGo").onclick = go; $("#heroQ").addEventListener("keydown", e=>{ if(e.key==="Enter") go(); });
  let t; $("#heroQ").addEventListener("input", e=>{ clearTimeout(t); t=setTimeout(()=>{ const v=e.target.value.trim(); const box=$("#heroSug");
    if(v.length<2){box.hidden=true;return;} box.innerHTML = searchAll(v).slice(0,6).map(x=>`<a href="${x.href}"><b>${x.title}</b><span>${x.kind}</span></a>`).join(""); box.hidden=false; },150); });
}

/* ---------- routing ---------- */
export function renderPath(pathname){
  app.innerHTML = "";
  const url = new URL(pathname, DOMAIN);
  const pathPart = url.pathname.replace(/^\/+|\/+$/g, "");
  const seg = pathPart ? pathPart.split("/").map(decodeURIComponent) : [];
  const qp = new URLSearchParams(url.search);
  if (seg.length === 0) return renderHome();
  if (seg[0] === "search" && seg.length === 1) return renderSearch(qp.get("q")||"", qp.get("f")||"");
  if (seg[0] === "sitemap" && seg.length === 1) return renderSitemap();
  if (seg[0] === "resources" && seg.length === 1) return renderResources();
  if (seg[0] === "resources" && seg.length === 2) return (pickBySlug(seg[1]) && !pickBySlug(seg[1]).integratedInto) ? renderPickPage(seg[1]) : renderTool(seg[1]);
  if (seg[0] === "about" && seg.length === 1) return renderAbout();
  if (seg[0] === "contact" && seg.length === 1) return renderContact();
  if (seg[0] === "admin" && seg.length === 1) return renderAdmin();
  if (seg[0] === "case-studies" && seg.length === 1) return renderCaseIndex();
  if (seg[0] === "blog" && seg.length === 1) return renderBlogIndex();
  if (seg[0] === "blog" && seg.length === 2) return renderBlogPost(seg[1]);
  if (seg.length === 1){
    if (CATEGORIES.some(c=>c.slug===seg[0])) return renderCategory(seg[0]);
    return renderCollection(seg[0], null);
  }
  if (seg.length === 2 && (CATEGORIES.some(c=>c.slug===seg[0]) || getCustom().some(p=>p.cat===seg[0]))) return renderTopic(seg[0], seg[1]);
  return render404();
}

export function renderStaticPage(pathname){
  seoOutput = {};
  try {
    renderPath(pathname);
    return { html: app.innerHTML, seo: seoOutput };
  } finally {
    seoOutput = null;
  }
}

let perchBooted = false;
function route(force=false){
  if (!isBrowser) return;
  $("#year").textContent = new Date().getFullYear();
  if (inPerchance){
    const m = location.hash.match(/^#(\/[^?]*)(\?.*)?$/);
    if (!m){ if (!perchBooted){ perchBooted = true; renderPath("/"); } return; }
    perchBooted = true;
    renderPath((m[1] || "/") + (m[2] || ""));
    return;
  }
  const legacyRedirect = location.hash.startsWith("#/") || location.hash === "#edit";
  if (legacyRedirect){
    const legacy = location.hash.replace(/^#\/?/, "").replace(/^\/+/, "");
    const target = legacy && legacy !== "edit" ? "/" + legacy : "/";
    const queryAt = target.indexOf("?");
    const targetPath = queryAt === -1 ? target : target.slice(0, queryAt);
    const query = queryAt === -1 ? "" : target.slice(queryAt);
    history.replaceState({}, "", targetPath.replace(/\/+$/, "") + "/" + query);
  }
  const pathname = location.pathname.replace(/\/+$/, "") + "/";
  const canonicalPath = new URL(document.querySelector('link[rel="canonical"]')?.href || "", DOMAIN).pathname.replace(/\/+$/, "") + "/";
  const dynamic = force || legacyRedirect || !app.dataset.prerendered || ["/", "/search/", "/admin/"].includes(pathname) || pathname.startsWith("/resources/") || canonicalPath !== pathname;
  if (!dynamic) return;
  renderPath(pathname + location.search);
}
if (isBrowser){
  window.addEventListener("popstate", ()=>route(true));
  if (inPerchance) window.addEventListener("hashchange", ()=>route());
  bindChrome();
  window.__mg = { renderStaticPage, renderPath, route, setLinkPrefix: __setLinkPrefix };
  route();
}
