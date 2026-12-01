/* MarketersGuide.org — educational body generator (fallback templates).
   All 277 topic guides are fully hand-written in src/guides.js; this module
   remains as fallback safety if a topic is ever added to data.js without a
    guide entry. Variant banks + type-aware templates keep any fallback page
   differentiated instead of a templated duplicate. */

import { slugify } from "./data.js";

function hash(s){ let h = 2166136261; for (const ch of s){ h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function pick(arr, seed){ return arr[hash(seed) % arr.length]; }

export function topicType(topic){
  const t = topic.toLowerCase();
  if (/(what is|types of|difference|vs\b)/.test(t)) return "definition";
  if (/tool|software|platform|stack/.test(t)) return "tools";
  if (/metric|kpi|\broi\b|roas|cost|rate|value|acquisition cost|lifetime/.test(t)) return "metrics";
  if (/strateg|plan|budget|objective|goal/.test(t)) return "strategy";
  if (/audit|analysis|analysing|research|method/.test(t)) return "research";
  if (/step|how|guide|process|framework|model|funnel|journey|persona|calendar/.test(t)) return "method";
  if (/example|case|campaign/.test(t)) return "examples";
  return "general";
}

const OPENERS = [
  "In practice, this is one of those ideas that rewards precision: people who define it crisply execute it well, and people who wave at it vaguely waste budget.",
  "This guide gives you the working version — what practitioners mean by the term, how it connects to neighbouring ideas, and how to apply it this week.",
  "Understanding this topic pays compound interest: it shows up inside strategy documents, campaign briefs, interviews and board conversations.",
  "Treat this page as both reference and playbook: the first half defines and explains, the second half tells you exactly what to do."
];
export function openerFor(topic){ return pick(OPENERS, topic); }

export function directAnswer(topic, category){
  const t = topic.toLowerCase();
  if (t.startsWith("what is") || t.startsWith("what are"))
    return `${topic.replace(/\?$/,"")} is best understood as a disciplined way of creating, communicating and capturing customer value. In one sentence: the set of decisions and activities that connect a real customer need to a sustainable business outcome — researched, targeted, executed and measured.`;
  if (topicType(topic) === "strategy") return `${topic} is a written account of where to play and how to win: the audience, the positioning, the channels, the sequencing, the budget and the metrics that prove it worked. Strategy precedes tactics — this page shows you how to build one you can actually execute.`;
  if (topicType(topic) === "tools") return `${topic} covers the software professionals use to research, execute, automate and measure this work — what each category of tool does, how to choose, and the lean stack to start with before you spend anything.`;
  if (topicType(topic) === "examples") return `${topic} collects real-world instances worth studying: what each example attempted, why it worked (or failed), and the transferable principle you can reuse in your own context.`;
  if (topicType(topic) === "metrics") return `${topic} is how you price, prove and improve performance. This guide defines the metric precisely, shows how to calculate and benchmark it, and explains which decisions it should drive — and which it should never drive alone.`;
  if (topicType(topic) === "research") return `${topic} produces the evidence strategy depends on: what to investigate, which methods fit which questions, how to gather data honestly, and how to turn findings into decisions rather than slideware.`;
  return `${topic} is a core building block of ${category.title.toLowerCase()}. This guide defines it precisely, explains why it matters commercially, breaks it into its essential components, and gives you a step-by-step method plus examples you can adapt immediately.`;
}

const CONCEPT_SETS = {
  tools: [["Categories, not brands","Start from jobs (research, execute, automate, measure) and map tool categories to each — brands come last, or you buy overlapping subscriptions."],["Build vs buy vs bundle","Score integration cost honestly: three best-of-breed tools that don't talk to each other often lose to one adequate suite."],["Total cost of ownership","Licence plus implementation, training, migration and the staff time to run it. The sticker price is rarely the price."],["Adoption is the ROI","A tool nobody uses returns nothing. Pilot with the actual team, measure usage weekly, and kill shelfware fast."],["Exit before entry","Check data export, contract terms and migration paths before signing — leverage only decreases after purchase."]],
  metrics: [["Precise definition","The exact numerator, denominator and time window — most metric arguments are actually definition arguments in disguise."],["Baseline and incrementality","What would have happened anyway? Without a baseline, every number flatters whoever reports it."],["Segmentation","Averages lie: cut the metric by channel, cohort and segment until the action becomes obvious."],["Lag and window","Choose the window the effect actually needs — brand over quarters, performance over weeks — and state it on every report."],["Decision rights","Name the decision each metric drives. Metrics without decisions attached become theatre."]],
  strategy: [["Diagnosis","The obstacle stated plainly with evidence. Strategy without diagnosis is a wish list."],["Choice and sacrifice","Whom you serve and — explicitly — whom you don't. A strategy that chooses nothing changes nothing."],["Coherence","Every element (offer, price, channel, message) confirming the same position. Contradictions are taxes customers make you pay."],["Resourcing","Owners, budgets and timelines attached to each move. Unresourced strategy is commentary."],["Learning loop","Pre-agreed metrics and review cadence, so evidence reallocates budget instead of opinions."]],
  research: [["Question first","The decision the research must inform, written before any method is chosen. Method-first research produces interesting irrelevance."],["Method fit","Surveys for breadth, interviews for depth, observation for behaviour, experiments for causality — mismatch is the commonest failure."],["Sampling honesty","Who you asked determines what you can claim. Name the sample's limits on the same page as the findings."],["Analysis before slides","Find the 2–3 findings that change a decision; everything else is appendix. If nothing would change a decision, say so."],["From finding to action","Each insight ships with an owner, a next step and a date — or it was entertainment."]],
  method: [["Scope and entry criteria","When this method applies and when it doesn't — methods misapplied cause the failures blamed on them."],["Inputs required","The data, access and preparation the method needs. Most failures are input failures wearing execution costumes."],["The sequence","Steps in order with exit criteria per step, so partial work still produces usable output."],["Quality checks","How to tell good execution from theatre at each stage."],["Handoff","What the output looks like and who acts on it — methods die in handover gaps."]],
  definition: [["Core definition","The precise meaning practitioners use — and the common misuses to avoid."],["Boundaries","What the concept includes and excludes. Drawing the boundary keeps briefs, budgets and roles honest."],["Why it matters commercially","The line from this idea to revenue, cost, risk or asset value. If you can't draw it, you can't defend its budget."],["Relationship to neighbours","Where it overlaps sibling ideas — and where practitioners most often confuse them."],["How good looks","Observable hallmarks of excellence you can audit yourself against."]],
  examples: [["Context","The situation each example faced — constraints, market, timing. Examples without context don't transfer."],["The move","What was actually done, specifically enough to copy the mechanism rather than the surface."],["Why it worked","The underlying principle (incentive, psychology, economics) that generalises beyond the case."],["Limits","Where the example wouldn't apply — budget, category, timing conditions that made it possible."],["Your version","The smallest faithful adaptation you could test in two weeks."]]
};
export function keyConcepts(topic){
  const set = CONCEPT_SETS[topicType(topic)] || CONCEPT_SETS.definition;
  return set.map(([k,v]) => [k, v.replace(/this (work|method|idea)/g, `${topic.toLowerCase()}`)]);
}

const STEP_SETS = {
  tools: [["List the jobs","Write the 5–8 jobs software must do here (research, execute, automate, measure) before looking at any brand."],["Shortlist categories","For each job, name the tool category — then shortlist at most three products per category."],["Pilot with real work","Trial top candidates on a live two-week task with the actual team; score usability, output quality and integration."],["Price the total","Licence plus implementation, training and run-time. Compare three-year cost, not year-one discounts."],["Govern and review","One owner, usage reviewed quarterly, contracts diaried. Kill anything under 50% adoption."]],
  metrics: [["Fix the definition","Write numerator, denominator, window and exclusions; get finance to co-sign it once."],["Establish the baseline","Measure four weeks of current performance before judging any change — most 'lifts' are seasonality."],["Segment until actionable","Cut by channel, cohort and segment; act on the cuts, report the headline."],["Set the window honestly","Match review cadence to effect lag; never judge brand spend on a week's data."],["Tie to a decision","Each metric owns a decision (kill, scale, fix, investigate). Review the decision, not just the number."]],
  strategy: [["Diagnose in writing","One paragraph on the actual constraint, with evidence. Signed off before tactics are discussed."],["Choose and sacrifice","Name the audience served and the opportunities declined — in writing."],["Design the mix","Translate choices into offer, price, channel and message moves with owners attached."],["Budget and sequence","Allocate across acquisition, retention and brand; order work so each step unlocks the next."],["Review and reallocate","Monthly metric review with pre-agreed kill criteria; move money to evidence."]],
  research: [["Write the decision","One sentence: what will we do differently depending on the answer? No decision, no research."],["Pick the method","Match method to question type (breadth/depth/behaviour/causality) and budget honestly."],["Design the sample","Define who, how many, and what limits that imposes — before fieldwork, not after."],["Analyse for action","Extract the 2–3 decision-changing findings; park the rest in an appendix."],["Assign next steps","Every insight gets an owner, an action and a date within a week of delivery."]],
  method: [["Check fit","Confirm this method suits your question, data and timeline — or pick a different one deliberately."],["Assemble inputs","Gather the data, access and stakeholders the method requires before starting."],["Run the sequence","Execute steps in order with a time-box per step; record decisions as you go."],["Quality-check","Apply the method's own validity tests before trusting or presenting output."],["Hand over","Deliver in the format the next owner needs, with limits stated honestly."]],
  definition: [["Learn the boundary","Write what the concept includes and excludes in your own words — precision here prevents misuse everywhere."],["Connect to money","Draw the line from this idea to revenue, cost or risk in your context."],["Study one example","Find a real company doing it well and dissect which part of the concept they execute best."],["Apply to your case","Run the concept against your own product or campaign and note what changes."],["Teach it once","Explain it to a colleague; the gaps in your explanation are the gaps in your understanding."]],
  examples: [["Read for mechanism","For each example, write the underlying mechanism in one sentence — ignore surface details."],["Check fit","Score each mechanism against your audience, budget and timing; discard mismatches early."],["Adapt, don't adopt","Translate the winning mechanism into your constraints rather than copying the execution."],["Test the smallest version","Build the cheapest faithful test of the adapted idea within two weeks."],["Keep or kill","Judge against a pre-agreed metric; systematise winners, document losers."]]
};
export function stepsFor(topic){
  return STEP_SETS[topicType(topic)] || STEP_SETS.definition;
}

/* Discipline-specific concrete examples keep sibling pages distinct */
const DISCIPLINE_EXAMPLE = {
  "marketing-fundamentals": "a challenger oat-milk brand reframes its 4Ps around one idea — premium product, premium price, selective distribution, blunt humour — so every element confirms the same position",
  "marketing-strategy": "a regional gym chain picks one segment (shift workers), one promise (24/7 staffed safety), and kills its discount campaigns to fund retention",
  "market-research": "a B2B software firm interviews 15 churned customers and discovers onboarding confusion, not pricing, is the killer — reshaping the roadmap",
  "digital-marketing": "a local clinic fixes tracking, repairs its booking page, then scales one proven Google Ads loop instead of running five half-managed channels",
  "seo": "a B2B software firm clusters 400 keywords into 12 intent hubs, builds one comparison page per hub, and compounds assisted pipeline over a year",
  "ppc": "an ecommerce brand splits brand vs. non-brand search, caps CPA against first-year margin, and kills broad match waste within a fortnight",
  "content-marketing": "a payroll startup turns one salary-benchmark survey into a report, five posts, a calculator and a webinar series that sources a third of pipeline",
  "social-media-marketing": "a skincare brand gives creators a repeatable unboxing format and whitelists winners into paid social, halving creative costs",
  "email-marketing": "a bookshop segments buyers by genre, automates post-purchase recommendations, and lifts repeat purchase without discounting",
  "branding": "a fintech startup names an enemy (hidden fees), proves the opposite with radical fee transparency, and turns compliance into its tagline",
  "advertising": "a furniture retailer tests three creative angles with small paid social budgets, then scales the winner into TV with proof already in hand",
  "sales-conversion": "a SaaS team adds a 5-minute demo video and one risk-reversal to its trial page, lifting trial-to-paid before spending more on ads",
  "marketing-analytics": "a retailer runs a geo holdout on its biggest channel and discovers true incremental lift is half of last-click claims — reallocating accordingly",
  "martech-ai": "a mid-market team connects CRM, email and ad platforms into one customer record before buying any AI tool, so models train on truth",
  "marketing-frameworks": "a nonprofit runs SWOT→TOWS into an Ansoff decision, choosing market penetration over diversification with the reasoning documented"
};
const EXAMPLE_TAILS = {
  tools: t => `A team auditing its stack for ${t.toLowerCase()} cancels two overlapping subscriptions and reinvests the saving into training on the one tool that survived the pilot.`,
  metrics: t => `A team tracking ${t.toLowerCase()} discovers the headline number is flat while one segment collapses — the segmented view triggers the fix the average hid.`,
  strategy: t => `A company turns ${t.toLowerCase()} into a one-page document with owners and a review date — and strategy stops being a deck nobody reopens.`,
  research: t => `A team runs ${t.toLowerCase()} on a sample of fifteen customers, finds one decision-changing insight, and acts on it the same week instead of commissioning a bigger study.`,
  method: t => `A practitioner runs ${t.toLowerCase()} end to end on a single live problem first — the pilot surfaces every input gap before the rollout that matters.`,
  definition: t => `A founder who finally pins down ${t.toLowerCase()} in one sentence uses it to kill three debates that had been running on vibes.`,
  examples: t => `A team adapts one mechanism from ${t.toLowerCase()} to its own constraints and tests the smallest faithful version within two weeks.`,
  general: t => `A business applies ${t.toLowerCase()} with a one-page worksheet and a weekly 30-minute review — proving the discipline scales down, not just up.`
};
export function examplesFor(topic, category){
  const concrete = DISCIPLINE_EXAMPLE[category.slug] || "a mid-market team pilots the idea on one segment before rolling it out";
  const tail = (EXAMPLE_TAILS[topicType(topic)] || EXAMPLE_TAILS.general)(topic);
  return [
    `Concrete: ${concrete}.`,
    `Small-scale: ${tail}`,
    `Scaled: an enterprise embeds ${topic.toLowerCase()} in operating rhythm — ownership, governance and tooling — so quality survives staff turnover.`
  ];
}

const MISTAKE_BANKS = [
  ["Skipping diagnosis — executing before understanding the actual problem this must solve.", "Confusing activity with outcome — reporting effort (posts, spend, meetings) instead of changed customer behaviour.", "Copying tactics without context — importing someone else's playbook while ignoring differences in audience, margin and timing.", "No owner and no metric — shared responsibility that dissolves into nobody checking whether it worked."],
  ["Optimising the visible part while the constraint sits elsewhere — polishing messages when the offer, price or follow-up is the leak.", "Judging too early or too late — weekly verdicts on compounding work, or annual reviews of fast-moving tactics.", "Borrowed benchmarks treated as targets — chasing someone else's numbers instead of your own baseline-plus-ambition.", "One attempt, one verdict — declaring the idea dead after a single weak execution instead of iterating the implementation."],
  ["Starting with tools instead of jobs — buying software before defining what must be done, then bending the work to fit the tool.", "Averaging away the insight — reporting the headline number while the segments that demand action hide underneath.", "Scaling before proof — rolling out across segments and channels before one loop works end to end.", "No kill criteria — every initiative survives because nothing was pre-agreed to end, so budgets fossilise."]
];
export function mistakesFor(topic){ return MISTAKE_BANKS[hash(topic) % MISTAKE_BANKS.length]; }

const FAQ_TAILS = {
  tools: [{ q:"Build, buy or bundle?", a:"Score integration and adoption cost honestly: an adequate suite the team actually uses usually beats three brilliant tools that never talk to each other." }],
  metrics: [{ q:"What corrupts this metric most often?", a:"Claiming baseline demand as incremental, mismatched time windows, and averaging across segments that behave nothing alike — fix all three before trusting it." }],
  strategy: [{ q:"How do I keep this strategy alive?", a:"Monthly metric reviews with kill criteria and real reallocation. A strategy nobody re-funds is a document, not a decision." }],
  research: [{ q:"How much research is enough?", a:"Enough to change a decision with confidence — one more interview round that wouldn't change the call is waste, however interesting." }],
  method: [{ q:"When should I NOT use this?", a:"When the inputs aren't available, the timeline is shorter than one honest cycle, or a simpler method answers the same question — say so explicitly." }],
  definition: [{ q:"What's the commonest misunderstanding?", a:"Confusing this concept with its noisiest neighbour — check the boundaries section above and use the precise definition in briefs." }],
  examples: [{ q:"Can I just copy the best example?", a:"Copy the mechanism, never the execution — adapt it to your audience, budget and timing, then test the smallest faithful version." }],
  general: [{ q:"What should I read next?", a:"Follow the related guides below inside this discipline first — they were sequenced to build on each other — then branch sideways." }]
};
export function faqsFor(topic, category){
  const tail = (FAQ_TAILS[topicType(topic)] || FAQ_TAILS.general)[0];
  const t = topic.toLowerCase();
  return [
    { q:`What is ${t} in simple terms?`, a:`It is the disciplined practice of connecting a real customer need to a measurable result — defined, executed and improved as a system rather than a one-off tactic.` },
    { q:`Why does ${t} matter for beginners?`, a:`Because it is vocabulary the rest of the discipline assumes. Learning it early makes every adjacent guide — strategy, execution, measurement — faster to absorb and harder to misuse.` },
    { q:`How long until it pays off?`, a:`Understanding takes an afternoon; competence takes a few applied cycles (typically 4–12 weeks of deliberate practice with feedback). Time-box your first cycle and measure against a baseline.` },
    tail
  ];
}

export function topicMeta(topic, category){
  const key = category.slug + "/" + slugify(topic);
  const tuned = {
    "seo/seo-tools": ["SEO Tools (2026): Compare, Choose & Stack Your Toolkit | MarketersGuide.org", "Compare the best SEO tools by job — research, audit, rank tracking, links. How to choose, what to pay, and the lean stack to start with."],
    "seo/seo-audit": ["SEO Audit (2026): The Priority-Order Checklist That Finds Revenue | MarketersGuide.org", "Run an SEO audit in priority order: indexation, crawl, speed, intent map, content, links. What to fix first, with owners and dates."],
    "email-marketing/email-marketing-software": ["Email Marketing Software (2026): Choose Without Regret | MarketersGuide.org", "Compare email platforms on deliverability, automation, segmentation and true cost. How to choose and migrate safely."],
    "digital-marketing/digital-marketing-tools": ["Digital Marketing Tools (2026): The Lean Stack That Covers Everything | MarketersGuide.org", "The essential digital marketing tools by job — analytics, SEO, social, email, CRO. What to buy, what to skip, what it costs."],
    "social-media-marketing/social-media-marketing-tools": ["Social Media Marketing Tools (2026): Scheduling, Listening & Proof | MarketersGuide.org", "Compare social tools for scheduling, listening, analytics and employee advocacy. Choose by workflow, not feature lists."],
    "marketing-analytics/customer-acquisition-cost": ["Customer Acquisition Cost (CAC): Define, Calculate & Reduce It | MarketersGuide.org", "CAC defined precisely: formula, payback, segmentation traps, and how to lower it without starving growth."],
    "martech-ai/ai-marketing-tools": ["AI Marketing Tools (2026): Where AI Earns Its Keep | MarketersGuide.org", "Where AI tools genuinely outperform rules and humans — content, SEO, prediction — plus verification workflows and what to skip."],
    "martech-ai/ai-seo-tools": ["AI SEO Tools (2026): Research, Briefs & Verification Workflows | MarketersGuide.org", "Use AI for keyword clustering, briefs and drafts — then verify everything. Workflows that keep quality and voice."],
    "marketing-strategy/marketing-audit": ["Marketing Audit (2026): Diagnose the Constraint Before You Spend | MarketersGuide.org", "Audit your marketing end to end: offer, funnel, channels, measurement. Find the constraint with evidence, then fix in order."],
    "sales-conversion/customer-lifetime-value": ["Customer Lifetime Value for Sales Teams | MarketersGuide.org", "CLV from the sales side: which customers to keep, expand and win back — and how retention rewrites acquisition cost."],
    "marketing-analytics/customer-lifetime-value": ["Customer Lifetime Value: Models & Formula | MarketersGuide.org", "CLV models that survive finance: historic, predictive and cohort curves, margin honesty, and feeding value back into bidding."],
    "ppc/conversion-tracking": ["Conversion Tracking for PPC (Google Ads) | MarketersGuide.org", "Track every click to revenue: tags, enhanced conversions, offline imports and the checks that keep bidding honest."],
    "marketing-analytics/conversion-tracking": ["Conversion Tracking & Attribution Setup | MarketersGuide.org", "Cross-channel tracking that survives privacy: events, identity, windows and reconciling platforms to one truth."],
    "social-media-marketing/social-media-analytics": ["Social Media Analytics: Native Insights | MarketersGuide.org", "Read each network's native analytics properly: reach, saves, shares and what actually predicts pipeline."],
    "marketing-analytics/social-media-analytics": ["Social Media Analytics: Dashboards & ROI | MarketersGuide.org", "Join social data to revenue: dashboards, attribution honesty and proving social's share without vanity metrics."],
    "marketing-fundamentals/7ps-of-marketing": ["7Ps of Marketing: Extended Mix Explained | MarketersGuide.org", "Product to physical evidence: what the 7Ps add to the 4Ps, with examples per element and when each matters."],
    "marketing-frameworks/7ps-of-marketing": ["7Ps Framework: Using the Extended Mix | MarketersGuide.org", "Apply the 7Ps as a diagnostic framework: score each P, find the constraint, and sequence fixes by impact."],
    "marketing-fundamentals/4cs-of-marketing": ["4Cs of Marketing: Customer-Centric Mix | MarketersGuide.org", "Customer, cost, convenience, communication: the buyer's-eye view of the mix and when it beats the 4Ps."],
    "marketing-frameworks/4cs-of-marketing": ["4Cs Framework: Applying the Model | MarketersGuide.org", "Use the 4Cs to audit customer-centricity: reframe each P as buyer value and find where the mix fails."],
    "sales-conversion/marketing-funnel": ["Marketing Funnel: Stages & Conversion | MarketersGuide.org", "Run the funnel as a conversion system: stage definitions, exit criteria, leak diagnosis and CRO per stage."],
    "marketing-frameworks/marketing-funnel": ["Marketing Funnel Framework & Alternatives | MarketersGuide.org", "The funnel plus its challengers: flywheels, loops and journeys — pick the model that matches how you sell."]
  };
  if (tuned[key]) return { title: tuned[key][0], description: tuned[key][1] };
  return {
    title: `${topic} | MarketersGuide.org`,
    description: `${topic} explained: definition, method, worked examples, mistakes and FAQs — part of the ${category.title} hub.`
  };
}

export function relatedTopics(topic, category, allCats, n=6){
  const sibs = category.topics.filter(t => t !== topic).map(t => ({category, topic:t}));
  const others = [];
  for (const c of allCats){ if (c.slug === category.slug) continue; for (const t of c.topics.slice(0,1)) others.push({category:c, topic:t}); if (others.length >= 3) break; }
  return [...sibs.slice(0, n-2), ...others].slice(0, n);
}

/* Honest provenance: this library was written in November 2026. There are no
   per-page historic publish dates to report, so none are invented. Flagship
   guides, cases and articles carry their real writing date; generated reference
   pages are labelled as the library edition they belong to. */
export const LIBRARY_EDITION = "November 2026";

/* Authoritative further reading per discipline: official documentation, standards
   bodies and research hubs — starting points for verification, not cited claims. */
const AUTHORITY = {
  "marketing-fundamentals": [{ label:"American Marketing Association", url:"https://www.ama.org/" }],
  "marketing-strategy": [{ label:"Harvard Business Review — Strategy", url:"https://hbr.org/topic/strategy" }],
  "market-research": [{ label:"ESOMAR — research standards", url:"https://www.esomar.org/" }],
  "digital-marketing": [{ label:"Think with Google", url:"https://www.thinkwithgoogle.com/" }],
  "seo": [{ label:"Google Search Central", url:"https://developers.google.com/search" }],
  "ppc": [{ label:"Google Ads Help", url:"https://support.google.com/google-ads" }],
  "content-marketing": [{ label:"Content Marketing Institute — what it is", url:"https://contentmarketinginstitute.com/what-is-content-marketing/" }],
  "social-media-marketing": [{ label:"Meta Business Help", url:"https://www.facebook.com/business/help" }],
  "email-marketing": [{ label:"Litmus — email research", url:"https://www.litmus.com/" }],
  "branding": [{ label:"Interbrand — brand rankings", url:"https://interbrand.com/" }],
  "advertising": [{ label:"Advertising Association", url:"https://www.adassoc.org.uk/" }],
  "sales-conversion": [{ label:"HubSpot Blog", url:"https://blog.hubspot.com/" }],
  "marketing-analytics": [{ label:"Google Analytics Help", url:"https://support.google.com/analytics" }],
  "martech-ai": [{ label:"Chief Martec — martech landscape", url:"https://chiefmartec.com/" }],
  "marketing-frameworks": [{ label:"MindTools — business frameworks", url:"https://www.mindtools.com/" }]
};
export function authorityLinks(catSlug){ return AUTHORITY[catSlug] || []; }

export { slugify };
