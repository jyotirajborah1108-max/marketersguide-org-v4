/* Free interactive tools behind /resources/ — one definition per tool page.
   Fields drive the form, the live document preview, copy/download text and
   browser autosave (mg_tool_<slug>). Keep labels short: they double as the
   document headings. */
export const TOOLS = [
{
  slug:"marketing-plan", code:"T01", kind:"form",
  name:"Marketing plan (one page)", short:"Marketing Plan Template",
  desc:"Objectives, audience, positioning, channels, budget, metrics — the strategy on a single sheet.",
  metaTitle:"One-Page Marketing Plan Template — Free | MarketersGuide.org",
  metaDesc:"Free one-page marketing plan template: objective, audience, positioning, channels, budget and metrics on one sheet. Fill it in, autosave, print or copy.",
  guidePath:"/marketing-strategy/marketing-plan/", guideLabel:"marketing plan guide",
  intro:"A one-page plan is not a shortened strategy deck. It is the set of choices you will defend when money and time get scarce: one commercial objective, one priority audience, a position you can state in a sentence, and the channels funded to support it. If a line on this page cannot change a decision, it does not belong here.\n\nFill it in before the quarter starts, not after it ends. The review date matters as much as the objective — a plan nobody revisits becomes a poster, and posters do not reallocate budget.",
  howto:"Write the objective as a number with a deadline, never as an activity (“post more content” is not an objective; “trial-to-paid from 18% to 24% by end of Q3” is). State the audience specifically enough that someone could recognise them in the street. The positioning sentence — for this audience, we are the choice that delivers this difference, because of this proof — is the line every campaign brief and page headline should trace back to, so spend the most time getting it falsifiable.",
  fields:[
    {id:"objective", label:"Objective — one commercial number + deadline", type:"textarea", ph:"e.g. Raise trial-to-paid conversion from 18% to 24% by 30 September"},
    {id:"audience", label:"Priority audience (who, specifically)", type:"textarea", ph:"e.g. Operations managers at 20–200-person logistics firms who onboard 30+ drivers a month"},
    {id:"positioning", label:"Positioning sentence", type:"textarea", hint:"For [audience], we are the [frame] that [difference], because [proof].", ph:"e.g. For growing logistics firms, we are the onboarding platform that gets drivers earning in a week, because of automated document checks"},
    {id:"channels", label:"Channels + the job each one does", type:"textarea", hint:"Mark each channel acquire, nurture or retain — a channel with no job is a cost looking for a reason.", ph:"e.g. Search ads (acquire), weekly email (nurture), in-product checklist (retain)"},
    {id:"budgetSplit", label:"Budget split (acquisition / retention / brand)", type:"text", ph:"e.g. 50% / 30% / 20% — or open the budget allocator tool"},
    {id:"metrics", label:"Success metric + how you'll know early", type:"textarea", ph:"Primary number, plus the weekly leading indicator that tells you sooner"},
    {id:"owner", label:"Owner", type:"text", ph:"One name"},
    {id:"reviewDate", label:"Review date", type:"date"}
  ],
  example:{objective:"Raise trial-to-paid conversion from 18% to 24% by 30 September", audience:"Operations managers at 20–200-person logistics firms onboarding 30+ drivers a month", positioning:"For growing logistics firms, we are the onboarding platform that gets drivers earning in a week, because document checks and training run automatically", channels:"Search ads (acquire new firms), weekly onboarding email (nurture trials), in-product checklist and customer calls (retain)", budgetSplit:"50% acquisition / 30% retention / 20% brand and content", metrics:"Trial-to-paid % monthly; leading indicator: trials completing document upload in week one, reviewed every Monday", owner:"Head of Growth", reviewDate:"2026-10-05"},
  faqs:[
    {q:"How is a one-page plan different from a strategy?", a:"Strategy is the logic — where to play and how to win. This page is that logic compressed into the funded commitments for one quarter: the number, the audience, the position, the channels and the budget. If the one-pager and the strategy disagree, the one-pager is what actually gets spent, which is why writing it forces honest choices."},
    {q:"What if we serve several audiences?", a:"Pick the priority audience for this quarter anyway. Serving everyone at once is how plans describe everybody and persuade nobody. Secondary audiences can still buy; they simply do not get to steer the message, the proof and the spend until the priority audience is won."},
    {q:"How often should the review date trigger a rewrite?", a:"At the review, decide explicitly: renew as-is, adjust budget and channels, or rewrite the objective. Most quarters need adjustments, not a new strategy. The failure mode to avoid is drifting past the date with no decision — that is when the plan stops governing spend."}
  ]
},
{
  slug:"content-calendar", code:"T02", kind:"calendar",
  name:"Content calendar", short:"Content Calendar Template",
  desc:"A month of topics, owners, channels and repurposing slots.",
  metaTitle:"Content Calendar Template — Free Monthly Planner | MarketersGuide.org",
  metaDesc:"Free content calendar template: pillars, assets, owners, channels and repurposing for a month. Fill it in, autosave, then copy or print your plan.",
  guidePath:"/content-marketing/content-planning/", guideLabel:"content planning guide",
  intro:"A calendar is where priorities either become production or evaporate. The useful version is ruthless about capacity: four weeks × one flagship asset each, every asset with a named owner, a destination channel, and a repurposing plan decided before anyone writes a word.\n\nPlan a month at a time. A quarter-long calendar feels strategic but breaks on first contact with reality — holidays, product changes and staff leave rewrite it within weeks. A monthly horizon is long enough to sequence ideas and short enough to stay true.",
  howto:"Start from the pillar, not the topic: each week should serve one content pillar tied to a business goal, so the month reads as an argument rather than a pile of posts. Assign the owner when you schedule the asset, not when it is late. The repurpose column is decided now, while the flagship is still an outline — a strong piece should always have its newsletter cut, social angles and community version named before publication day.",
  fields:[
    {id:"month", label:"Month", type:"text", ph:"e.g. March 2027"},
    {id:"goal", label:"This month's job", type:"text", ph:"e.g. Move trial users to first value; support the spring launch"},
    {id:"owner", label:"Calendar owner", type:"text", ph:"One name — who chases, publishes and reports"}
  ],
  checks:[
    {id:"dist_newsletter", label:"Newsletter feature or section"},
    {id:"dist_social", label:"5 social angles drafted"},
    {id:"dist_community", label:"3 community posts (adapted, not pasted)"},
    {id:"dist_partner", label:"2 partner shares requested"},
    {id:"dist_links", label:"Internal links added within 48 hours of publishing"}
  ],
  example:{month:"March 2027", goal:"Move trial users to first value; support the spring launch", owner:"Content Lead",
    dist_newsletter:true, dist_social:true, dist_community:true, dist_partner:false, dist_links:true,
    w1_pillar:"Onboarding speed", w1_asset:"Guide: driver onboarding in a week", w1_owner:"Priya", w1_channel:"Blog", w1_repurpose:"Email tutorial + LinkedIn carousel", w1_status:"Drafting",
    w2_pillar:"Proof", w2_asset:"Customer story: 40-driver firm, results and numbers", w2_owner:"Sam", w2_channel:"Blog", w2_repurpose:"Sales one-pager + short video clips", w2_status:"Planned",
    w3_pillar:"Product skill", w3_asset:"Template: document-check reminder emails", w3_owner:"Priya", w3_channel:"Newsletter", w3_repurpose:"In-product help centre article", w3_status:"Planned",
    w4_pillar:"Onboarding speed", w4_asset:"Checklist: first-week manager walkthrough", w4_owner:"Ana", w4_channel:"Blog", w4_repurpose:"Webinar recording + social quotes", w4_status:"Planned"},
  faqs:[
    {q:"How much should a small team schedule per week?", a:"One flagship asset per production slot you can staff every week, including holidays and sick days. Publish below capacity on purpose — promise fortnightly while producing weekly — so the bank grows instead of the calendar slipping publicly. A missed flagship costs more trust than a smaller, kept cadence."},
    {q:"What belongs in the repurpose column?", a:"The concrete derivatives, decided before writing: the email version, a number of social angles (five is a workable default), community adaptations in each community's own format, and any partner share. Repurposing decided after publishing rarely happens; the flagship's effort should be amortised by design, not hope."},
    {q:"How does the calendar connect to strategy?", a:"Through the pillar and the month's job. Each pillar traces to a goal in the marketing plan, and the monthly job says why this month's assets exist. When a proposed topic serves no pillar and no monthly job, it is a distraction with a deadline — park it in a backlog instead of squeezing it in."}
  ]
},
{
  slug:"seo-audit-checklist", code:"T03", kind:"audit",
  name:"SEO audit checklist", short:"SEO Audit Checklist",
  desc:"Crawl, index, speed, relevance and authority checks in priority order.",
  metaTitle:"SEO Audit Checklist — Free Priority-Order Checks | MarketersGuide.org",
  metaDesc:"Free SEO audit checklist in priority order: indexation, crawl, speed, intent mapping, internal links and authority. Tick checks, score progress, print the audit.",
  guidePath:"/seo/seo-audit/", guideLabel:"SEO audit guide",
  intro:"An audit earns its keep in priority order. Indexation and crawl problems hide pages Google cannot use at all, so they come before speed, which comes before content polish, which comes before authority work. Teams that start with meta descriptions while half the site is deindexed are decorating a locked shop.\n\nWork top to bottom, tick what you verified — not what you believe. “Probably fine” is not a tick. Each group below ties to a check you can run in Search Console, your crawler of choice, or a site: query in under a few minutes.",
  howto:"Run the full checklist quarterly, and the first group monthly on your top templates. When you finish, do not fix everything: pick the top three findings, give each an owner and a date in the notes below, and re-audit those areas after the fix ships. An audit with forty unfixed findings and no owners is a document, not a programme.",
  groups:[
    {title:"1 · Indexation — can Google use the page at all?", items:[
      {id:"idx_site", label:"Site: query returns a sane count vs your real page count", hint:"A large gap means deindexing, duplicates or a sitemap problem — investigate before anything else."},
      {id:"idx_sitemap", label:"XML sitemap submitted, no fetch errors, lists canonical URLs only"},
      {id:"idx_leaks", label:"No noindex or robots blocks on money pages (pricing, guides, product)"},
      {id:"idx_coverage", label:"Search Console coverage: no growing tail of excluded or error pages"}]},
    {title:"2 · Crawl — can Google reach what matters?", items:[
      {id:"crw_broken", label:"Broken links and 4xx/5xx errors fixed on priority templates"},
      {id:"crw_chains", label:"No redirect chains longer than one hop"},
      {id:"crw_orphans", label:"No important page is orphaned (zero internal links in)"},
      {id:"crw_budget", label:"Crawl budget spent on real pages, not faceted or duplicate sludge"}]},
    {title:"3 · Speed & experience — does it load and behave?", items:[
      {id:"spd_cwv", label:"Core Web Vitals pass (LCP, INP, CLS) on mobile and desktop for top templates"},
      {id:"spd_images", label:"Images compressed and sized; no layout shift from late-loading media"},
      {id:"spd_mobile", label:"Mobile templates tested by hand, not only by simulator"}]},
    {title:"4 · Intent & content — is the right page answering?", items:[
      {id:"int_map", label:"One page type per keyword cluster (no two URLs chasing the same intent)"},
      {id:"int_cannibal", label:"Cannibalisation checked for your top 20 queries"},
      {id:"int_thin", label:"Thinnest ranking pages listed for refresh, merger or retirement"},
      {id:"int_titles", label:"Titles and descriptions unique and written for the click, not the keyword count"}]},
    {title:"5 · Internal links & authority — does value flow?", items:[
      {id:"lnk_hubs", label:"Hub pages link down to every guide in their cluster"},
      {id:"lnk_up", label:"Guides link up to their hub and across to the natural next step"},
      {id:"lnk_orphan2", label:"No guide depends on a single internal link"},
      {id:"auth_trend", label:"Referring domains trend reviewed; unlinked brand mentions logged for outreach"},
      {id:"auth_toxic", label:"Obvious toxic-link risks reviewed (only act on clear spam patterns)"}]}
  ],
  fields:[
    {id:"topFixes", label:"Top 3 fixes (in priority order)", type:"textarea", ph:"1. ...  2. ...  3. ..."},
    {id:"owner", label:"Owner", type:"text", ph:"One name"},
    {id:"reviewDate", label:"Re-audit date", type:"date"}
  ],
  example:{idx_site:true, idx_sitemap:true, idx_leaks:false, idx_coverage:true,
    crw_broken:true, crw_chains:false, crw_orphans:true, crw_budget:true,
    spd_cwv:false, spd_images:true, spd_mobile:true,
    int_map:true, int_cannibal:false, int_thin:true, int_titles:true,
    lnk_hubs:true, lnk_up:true, lnk_orphan2:false, auth_trend:true, auth_toxic:true,
    topFixes:"1. Remove noindex accidentally left on /pricing/ (leaks) — fixed this week\n2. Collapse 3-hop redirect chain on old blog URLs (chains)\n3. Split two pages competing for “content calendar” (cannibalisation)", owner:"SEO Lead", reviewDate:"2027-01-15"},
  faqs:[
    {q:"How often should I run the full audit?", a:"Quarterly for the full checklist, monthly for the indexation and coverage group — those faults are silent and expensive. After any site migration, template change or CMS switch, run groups 1–3 immediately; migrations break indexation and redirects first and content quality later."},
    {q:"Why this order? My speed scores are red.", a:"Because a fast page Google cannot index earns nothing, and a slow page that ranks still earns something while you fix it. Red speed scores on a handful of templates are visible and fixable without risking the index. Sequence by revenue at risk: hidden pages, then unreachable pages, then slow pages, then polish."},
    {q:"What do I do with unchecked items I cannot fix yet?", a:"They go into the top-3 notes with an owner and a date, or into a backlog with a named reason (needs dev time, needs content decision). An unchecked item with no owner and no date will still be unchecked next quarter — that is the difference between an audit and a wish list."}
  ]
},
{
  slug:"campaign-brief", code:"T04", kind:"form",
  name:"Campaign brief", short:"Campaign Brief Template",
  desc:"Kill the vague brief: audience, insight, message, CTA, budget, success metric.",
  metaTitle:"Campaign Brief Template — Free Format That Works | MarketersGuide.org",
  metaDesc:"Free campaign brief template: audience, insight, single message, proof, CTA, channels, budget and kill criteria. Fill it in once; judge the campaign by it.",
  guidePath:"/advertising/advertising-campaigns/", guideLabel:"advertising campaigns guide",
  intro:"Most campaign failure is brief failure wearing a media costume. “Raise awareness among young professionals” cannot be executed, bought or judged — so agencies guess, media plans drift, and everyone blames the channel. A brief that names a specific audience, a real tension, one message and one action can fail honestly, which is the precondition for learning anything.\n\nThis template is deliberately short. Every field earns its place by changing a decision: who we buy, what we say, what proof carries it, what we ask for, and when we stop.",
  howto:"Write the insight as a tension you have evidence for — interview quotes, sales-call objections, review language — not as a demographic. One message means one: if the creative needs three claims, the brief has three campaigns hiding inside it. Set the kill criteria before launch, while stopping is still cheap and nobody's favourite asset is protected by sunk cost.",
  fields:[
    {id:"audience", label:"Audience (who, specifically)", type:"textarea", ph:"e.g. Café owners with 2–5 staff reordering beans every fortnight"},
    {id:"insight", label:"Insight — the tension we exploit", type:"textarea", hint:"One true sentence about their world, ideally in their words.", ph:"e.g. “Reordering is the errand I always forget until we run out mid-rush”"},
    {id:"message", label:"Single message (what they should think afterwards)", type:"text", ph:"e.g. Reordering takes one tap and never runs out"},
    {id:"proof", label:"Proof (why believe it)", type:"textarea", ph:"Numbers, guarantees, named customers, demonstrations — evidence, not adjectives"},
    {id:"cta", label:"Call to action (one action)", type:"text", ph:"e.g. Start a 14-day reorder trial — no card required"},
    {id:"channels", label:"Channels + role of each", type:"textarea", ph:"e.g. Search (capture intent), Instagram Reels (show the tap), email to lapsed users (reactivate)"},
    {id:"budget", label:"Budget + guardrails", type:"textarea", ph:"Total, split by channel, and the lines that may not be crossed"},
    {id:"success", label:"Success metric + target", type:"text", ph:"e.g. 400 trial starts at ≤ $38 each within 6 weeks"},
    {id:"kill", label:"Kill criteria + review date", type:"textarea", ph:"What result, by when, stops this — agreed before launch"},
    {id:"owner", label:"Owner", type:"text", ph:"One name"},
    {id:"deadline", label:"Launch date", type:"date"}
  ],
  example:{audience:"Café owners with 2–5 staff who reorder beans every fortnight", insight:"Reordering is the errand always forgotten until stock runs out mid-rush", message:"Reordering takes one tap and never runs out", proof:"Automatic reminders before stock-out; 4.8/5 from 1,200 subscribing cafés; pause or cancel anytime", cta:"Start a 14-day reorder trial — no card required", channels:"Search ads (capture “coffee beans wholesale” intent), 15-second Reels showing the one-tap reorder (demonstrate), email to lapsed subscribers (reactivate)", budget:"$9,000 total: $4,500 search, $3,000 social, $1,500 production. No channel may exceed its share without owner approval", success:"400 trial starts at ≤ $38 each within 6 weeks", kill:"If cost per trial start exceeds $55 after $3,000 spent, pause and rewrite the message before spending more. Review weekly, Fridays", owner:"Growth Lead", deadline:"2027-03-02"},
  faqs:[
    {q:"Who signs the brief, and when?", a:"The budget owner signs before creative or media work starts. Signing after launch converts the brief into a souvenir. If the signer cannot state the audience, message and kill criteria from memory a week later, the brief was never really agreed."},
    {q:"What makes a kill criterion honest?", a:"A number, a spend or date limit, and a pre-agreed consequence (“pause and rewrite”), set while everyone is calm. “Review performance” is not a criterion. The point is not pessimism — it is making the stop decision cheap enough that it actually happens when the evidence arrives."},
    {q:"Can one brief cover several channels?", a:"Yes — one brief, several executions. Each channel gets a stated role (capture, demonstrate, reactivate), but the audience, insight, message and CTA stay identical. Channel-specific messages are separate campaigns and should carry separate briefs and budgets."}
  ]
},
{
  slug:"buyer-persona", code:"T05", kind:"form",
  name:"Buyer persona worksheet", short:"Buyer Persona Worksheet",
  desc:"Jobs, pains, gains, objections and message angles per segment.",
  metaTitle:"Buyer Persona Worksheet — Free Template | MarketersGuide.org",
  metaDesc:"Free buyer persona worksheet: job-to-be-done, pains, gains, objections with answers, channels and message angles — grounded in evidence, not imagination.",
  guidePath:"/market-research/buyer-persona/", guideLabel:"buyer persona guide",
  intro:"A persona earns its keep only when it changes a brief. The test is practical: campaign copy, landing pages and sales openers should trace back to named pains, gains and objections on this sheet. A persona that never changes a decision is a poster — retire it.\n\nGround every line in evidence you can point to: interviews, win-loss notes, reviews, support tickets. “What we imagine buyers feel” produces confident fiction. Three real quotes beat thirty invented traits every time.",
  howto:"Start with the job-to-be-done — what progress is this person hiring your offer to make? Then rank pains and gains; a list of nine unranked pains decides nothing, so keep the top three of each. For objections, write the honest answer you would give on a sales call, not the marketing version. Finish with the channels where they actually spend attention and the angle that would stop their scroll — in their vocabulary, lifted from their reviews and calls.",
  fields:[
    {id:"nameRole", label:"Name / role / segment", type:"text", ph:"e.g. “Ops-director Osei” — operations director, 50–200-person logistics firm"},
    {id:"job", label:"Job-to-be-done (the progress they want)", type:"textarea", ph:"e.g. Get new drivers earning revenue in their first week, fully compliant"},
    {id:"pains", label:"Pains (top 3, ranked)", type:"textarea", ph:"1. ...  2. ...  3. ..."},
    {id:"gains", label:"Gains sought (top 3, ranked)", type:"textarea", ph:"1. ...  2. ...  3. ..."},
    {id:"objections", label:"Objections (top 3) + honest answers", type:"textarea", ph:"“Too expensive” → answer with payback maths, not discounts"},
    {id:"evidence", label:"Evidence behind this (interviews, reviews, calls)", type:"textarea", hint:"If you cannot name the source, you are guessing — mark it as a hypothesis to test.", ph:"e.g. 12 onboarding interviews (Nov), 40 G2 reviews mentioning documents, 6 lost-deal notes"},
    {id:"channels", label:"Where they learn (channels, voices they trust)", type:"textarea", ph:"e.g. Trade podcast, LinkedIn ops groups, peer recommendations"},
    {id:"angle", label:"Message angle that would stop their scroll", type:"text", hint:"In their words, aimed at their top pain.", ph:"e.g. “Drivers earning by Friday, not paperwork by Friday”"}
  ],
  example:{nameRole:"“Ops-director Osei” — operations director at a 50–200-person logistics firm", job:"Get new drivers earning revenue in their first week, fully compliant, without his team chasing documents", pains:"1. Drivers idle 5–10 days waiting on document checks\n2. Team spends mornings chasing licences and medicals by phone\n3. Compliance gaps discovered only at audit", gains:"1. First-week earnings per driver\n2. One dashboard instead of phone tag\n3. Audit-ready records without the scramble", objections:"“Too expensive” → payback from 3 recovered driver-days a month\n“His team won't adopt it” → drivers already upload from phones; ops sees one queue\n“What about data security?” → SOC 2 report available, EU hosting", evidence:"12 onboarding interviews (Nov 2026), 40 reviews mentioning documents, 6 lost-deal notes citing setup time", channels:"Trade podcast (industry ops), LinkedIn operations groups, peer referrals at industry events", angle:"“Drivers earning by Friday, not paperwork by Friday”"},
  faqs:[
    {q:"How many personas does a business need?", a:"As many as there are genuinely different buying decisions — often one to four. Each additional persona must change briefs, proof or channels; personas that differ only in name and photo are one persona wearing costumes. Two segments with the same pains, objections and media habits are one worksheet."},
    {q:"Where does persona evidence come from if we're small?", a:"Five to ten real conversations beat a survey of strangers. Record (with permission) the words customers use for their pains, mine reviews and support tickets for repeated jobs and objections, and read your last ten lost deals. A small firm can ground a persona in two weeks of listening; a large one has no excuse at all."},
    {q:"When should a persona be retired or rewritten?", a:"When win rates in that segment slip, when briefs stop citing it, or when its evidence is older than a year in a moving market. Unbriefed personas are either wrong or useless, and both should die — schedule the review date when you create the persona, or it will not happen."}
  ]
},
{
  slug:"budget-allocator", code:"T06", kind:"budget",
  name:"Marketing budget allocator", short:"Budget Allocator & Calculator",
  desc:"Split spend across acquisition, retention and brand with guardrails.",
  metaTitle:"Marketing Budget Allocator — Free Calculator | MarketersGuide.org",
  metaDesc:"Free marketing budget allocator: split spend across acquisition, retention, brand and testing with live amounts and guardrail warnings. Fill in your total and percentages.",
  guidePath:"/marketing-strategy/marketing-budget/", guideLabel:"marketing budget guide",
  intro:"Budgets are strategy expressed in money. The split between acquiring new customers, keeping existing ones, building brand and testing new loops says what you believe growth looks like this year — so it should be chosen deliberately, then defended when channels lobby for their share.\n\nDrag or type the percentages below. Amounts update live, the total is checked against 100%, and guardrails flag the splits that usually need a second look. Percentages are a starting argument, not a law: a business with 2% monthly churn should not fund acquisition like one losing a fifth of customers.",
  howto:"Set the total first, then the split. Protect two lines whatever the quarter brings: retention, because existing customers fund everything else, and a testing reserve of 5–10% spent only on new loops with pre-agreed kill criteria. Judge each bucket on its own clock — acquisition on CAC against first-year margin, retention on revenue per contact, brand on 6–12 month windows — and move money when evidence arrives, not at year-end out of habit.",
  fields:[
    {id:"total", label:"Total marketing budget per month", type:"number", ph:"e.g. 12000", hint:"Use one currency consistently; amounts below follow your number."},
    {id:"reviewDate", label:"Reallocation review date", type:"date"}
  ],
  buckets:[
    {id:"acquisition", label:"Acquisition", note:"New customers — judge on CAC vs first-year margin", def:50},
    {id:"retention", label:"Retention & lifecycle", note:"Email, onboarding, loyalty — judge on revenue per contact", def:25},
    {id:"brand", label:"Brand & content", note:"Compounding — judge on 6–12 month windows", def:15},
    {id:"testing", label:"Testing reserve", note:"New loops only, with pre-agreed kill criteria", def:10}
  ],
  example:{total:"12000", acquisition:"45", retention:"30", brand:"15", testing:"10", reviewDate:"2027-04-01"},
  faqs:[
    {q:"What split is “normal”?", a:"There is no normal worth copying — the right split follows your constraints. Early-stage companies with proven payback often weight acquisition heavily; mature bases with churn problems should weight retention first. Use the defaults here as a starting argument, then move money toward whichever bucket your unit economics can defend."},
    {q:"Why protect a testing reserve?", a:"Because without it, every experiment competes with proven channels and loses. A 5–10% reserve funds new loops with kill criteria agreed in advance, so next year's winners get discovered on purpose instead of arriving by accident. Unspent reserve carried into a proven channel is fine; quietly absorbing it into routine spend is not."},
    {q:"How often should the split change?", a:"At the review date you set — quarterly is typical — and immediately when evidence changes: CAC doubling, churn spiking, a test graduating. Moving money mid-quarter needs the same evidence standard as the original decision; reallocating on one bad week is panic, not management."}
  ]
}
];
export const WEEK_FIELDS = [
  {id:"pillar", label:"Pillar"},
  {id:"asset", label:"Asset (working title)"},
  {id:"owner", label:"Owner"},
  {id:"channel", label:"Channel", options:["Blog","Newsletter","LinkedIn","X / Twitter","Instagram","YouTube","Email","Podcast","Website","Partner"]},
  {id:"repurpose", label:"Repurpose into"},
  {id:"status", label:"Status", options:["Planned","Drafting","In review","Published","Refresh"]}
];
