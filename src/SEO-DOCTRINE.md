# SEO Doctrine — fundamentals this library is built on

Irrespective of any site, these are the operating principles. Every SEO guide on
MarketersGuide.org must agree with them; where a guide simplifies, it must not
contradict them.

## 1. Keyword Clustering
Group keywords by **same intent**, not by same words.

## 2. SERP Similarity = Intent
If Google shows the same top pages for 2 keywords, they have the same intent.
**Same SERP = Same page. Different SERP = Different page.**

## 3. Parent Topic / Cluster
One cluster has one **Parent Topic** — the keyword that sends most traffic to the top page.
Parent = Page, Children = Headings.

## 4. Secondary Keywords = Sections, Not Pages
Don't make a page for every variation. Make it an H2 / FAQ / Tab inside the parent page.

## 5. One Cluster = One URL
Two pages for one cluster = cannibalisation. Both lose.

## 6. Intent Types
- **Informational** = Learn
- **Commercial** = Compare
- **Transactional** = Buy
Never mix them on one page.

## 7. Page Types by Intent
- **Main Page** = Permanent pillar, Parent Topic
- **Sub-Page** = Same topic, different intent / audience, permanent
- **Blog Post** = Question / How-to / Supporting angle, links back to Main Page
- **Section** = Same intent variation, H2 only

## 8. Topical Authority / Silo
Authority doesn't come from one page. It comes from **complete coverage** of one
topic in one clean silo — pillar + hubs + sub-pages + blogs, all interlinked,
nothing leaking out.

## 9. Volume vs Opportunity
- **Planner Volume** = bucketed demand, not exact traffic
- **Planner "Low Competition"** = Ads competition, not SEO difficulty
- **Real opportunity** = High volume + Low SEO difficulty + Right intent
- Sort by Avg. Monthly Searches to find high volume, then check top 5 SERP manually

## 10. Tools Suggest, SERPs Decide
Tools are 80% right. Final decision is always manual check of top 5 pages — their
content, DR, backlinks.

## 11. E-E-A-T (for Personal / Authority Sites)
Person + Original experience + Proof = Authority. Content alone is not enough.
Author, video, events, real commentary beat copy-paste.

## 12. Internal Linking Rule
Every Sub-Page + Blog links **UP** to Hub / Pillar. Hub links **DOWN**.
Never link sideways between competitors.

## The one line
> Cluster by intent, not by words. One cluster, one page.

## How this library implements it
- Discipline landing pages are **pillars**; topic guides are **hub/sub-pages**;
  journal posts are **supporting angles** linking back up (rule 7, rule 12).
- `relatedTopics()` links up to the parent and down to siblings within the silo;
  cross-discipline links are labelled as such and kept few (rule 8, rule 12).
- Flagship guides carry editorial-team authorship (no named author or bio yet — an acknowledged gap), real examples and cited sources;
  reference pages are honestly labelled as reference (rule 11, within a template's means).
- The keyword guides cover rules 1–7 between them: Keyword Research teaches
  rules 1–5 (clustering procedure); What Is SEO teaches rule 6 (intent types);
  the Keyword Clustering flagship teaches the worked clustering procedure and
  rule 7 (page-type taxonomy). Generated reference pages mention the rules;
  only the flagships teach them — check the table, don't assume.
