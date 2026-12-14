/* Searcher intent — what the person behind each query actually wants.
   Funnel labels (informational/commercial/transactional) say what KIND of page
   to build. This module says what JOB the page must do: who is searching,
   what triggered them, what they want to walk away able to do, and the
   questions they are silently asking. Wants/questions are derived from the
   guide itself (steps + FAQs) so they stay topic-specific, with type-based
   fallbacks for pages without a flagship guide. */

import { topicType } from "./content.js";
import { slugify } from "./data.js";

const WHO_BY_CAT = {
  "marketing-fundamentals": ["a founder doing their own marketing", "a marketing student", "a new marketer filling gaps"],
  "marketing-strategy": ["a founder or CMO planning the quarter", "a marketing manager defending a budget"],
  "market-research": ["a strategist who needs evidence", "a founder validating an idea"],
  "digital-marketing": ["a small-business owner choosing channels", "a beginner mapping the territory"],
  "seo": ["a content marketer or SEO owning organic growth", "a founder seeking compounding traffic"],
  "ppc": ["a performance marketer spending real budget", "an ecommerce manager judged on ROAS"],
  "content-marketing": ["a content lead building authority", "a founder turning expertise into pipeline"],
  "social-media-marketing": ["a social manager running the calendar", "a small brand seeking demand"],
  "email-marketing": ["a lifecycle marketer owning revenue-per-send", "an ecommerce or newsletter operator"],
  "branding": ["a founder naming and positioning", "a brand manager keeping meaning coherent"],
  "advertising": ["a media planner buying attention", "a founder testing paid reach"],
  "sales-conversion": ["a growth or sales leader owning pipeline", "a B2B marketer measured on revenue"],
  "marketing-analytics": ["a marketing-ops owner or analyst", "a manager proving what worked"],
  "martech-ai": ["a marketing-ops owner choosing the stack", "a team lead deploying AI safely"],
  "marketing-frameworks": ["a student structuring an answer", "a strategist framing a decision"]
};
const DEFAULT_WHO = ["a marketer solving one job", "a founder doing it themselves", "a student learning the discipline"];

/* Topic-level overrides: category personas are too generic for pages where the
   searcher is unmistakable (B2B/B2C owners, pipeline roles, tool buyers). */
const WHO_BY_TOPIC = {
  "marketing-fundamentals/b2b-marketing": ["a B2B marketer owning pipeline", "a founder selling to organisations", "a sales leader who rejects bad MQLs"],
  "marketing-fundamentals/b2c-marketing": ["a consumer brand marketer", "a founder selling at volume", "an ecommerce manager"],
  "sales-conversion/account-based-marketing": ["a B2B marketer with few high-value accounts", "a sales leader naming target accounts"],
  "sales-conversion/demand-generation": ["a B2B marketer measured on pipeline", "a growth lead choosing demand vs ABM"],
  "sales-conversion/lead-generation": ["a marketer tasked with filling pipeline", "a founder needing first meetings"],
  "sales-conversion/customer-acquisition": ["a growth owner with a CAC target", "a founder scaling what works"],
  "sales-conversion/lead-nurturing": ["a lifecycle marketer working long cycles", "a B2B marketer with stalled deals"],
  "marketing-analytics/customer-acquisition-cost": ["a growth owner defending spend", "a founder checking payback"],
  "marketing-strategy/customer-acquisition-strategy": ["a growth owner with a CAC target", "a founder scaling what works"],
  "marketing-strategy/go-to-market-strategy": ["a founder launching to a new segment", "a product marketer owning launch"],
  "digital-marketing/digital-marketing-for-small-businesses": ["a small-business owner with no team", "a freelancer running client work"],
  "marketing-strategy/small-business-marketing-strategy": ["a small-business owner with no team", "a freelancer running client work"]
};
const TRIGGER_BY_TOPIC = {
  "marketing-fundamentals/b2b-marketing": "their pipeline depends on buying committees that decide slowly, and lead volume sales ignores has burned trust",
  "marketing-fundamentals/b2c-marketing": "they sell at volume and need memory, availability and repeat purchase working together",
  "sales-conversion/account-based-marketing": "a few accounts carry most of the value and spray-and-pray has stopped paying",
  "sales-conversion/demand-generation": "they must choose where pipeline comes from — demand scale, ABM focus, or both",
  "sales-conversion/lead-generation": "pipeline is thin and they need meetings that sales will actually work",
  "marketing-analytics/customer-acquisition-cost": "spend is under scrutiny and they must prove payback, not report vanity efficiency"
};

const TRIGGER_BY_TYPE = {
  definition: "they keep hearing the term in briefs, interviews or strategy docs and need a precise working meaning",
  tools: "they are about to spend money on software and want to avoid buying shelfware",
  metrics: "they must report, defend or improve a number and need the definition plus the traps",
  strategy: "they own a plan, budget or target and need a defensible way forward",
  research: "they face a decision they cannot make on opinion and need evidence fast",
  method: "they have a live problem and need the sequence that solves it",
  examples: "they want to copy the mechanism, not admire the case study",
  general: "they want the working version — definition, method and what to do this week"
};

const JOB_TMPL = {
  definition: t => `leave with a one-sentence definition of ${t.toLowerCase()} they can use in a brief, plus the boundaries that stop misuse`,
  tools: t => `shortlist ${t.toLowerCase()} by job, pilot on real work, and price total cost before committing`,
  metrics: t => `define ${t.toLowerCase()} precisely, baseline it, segment it, and tie it to a kill/scale/fix decision`,
  strategy: t => `turn ${t.toLowerCase()} into a one-page document with owners, budgets and a review date`,
  research: t => `run ${t.toLowerCase()} far enough to change a decision — then assign owners and dates`,
  method: t => `run ${t.toLowerCase()} end to end on one live problem with quality checks at each step`,
  examples: t => `lift one transferable mechanism from ${t.toLowerCase()} and test the smallest faithful version within two weeks`,
  general: t => `apply ${t.toLowerCase()} this week with a worksheet, an owner and a review date`
};

const DELIVER_TMPL = {
  definition: t => `precise definition, boundaries, commercial why, neighbour distinctions, and audit-yourself hallmarks for ${t.toLowerCase()}`,
  tools: t => `jobs-first categories, build-vs-buy scoring, total-cost pricing, pilot scorecard and kill rules for ${t.toLowerCase()}`,
  metrics: t => `numerator/denominator/window, baseline method, segmentation cuts, and decision rights for ${t.toLowerCase()}`,
  strategy: t => `diagnosis, explicit choices, sequenced moves with owners and budgets, and a reallocation review for ${t.toLowerCase()}`,
  research: t => `the decision it informs, method fit, sampling limits, and the 2–3 findings that change the call on ${t.toLowerCase()}`,
  method: t => `entry criteria, inputs, ordered steps with exit checks, and the handoff format for ${t.toLowerCase()}`,
  examples: t => `context per example, the mechanism in one sentence, limits, and the smallest faithful test of ${t.toLowerCase()}`,
  general: t => `definition, why it pays, components, step-by-step method and adaptable examples for ${t.toLowerCase()}`
};

const WANTS_FALLBACK = {
  definition: t => [`Pin down what ${t.toLowerCase()} actually means (and what it excludes)`, `See why it matters in money terms — revenue, cost, risk`, `Know what good looks like so they can audit themselves`],
  tools: t => [`Map tool categories to jobs before looking at brands`, `Compare shortlist options on total cost and integration`, `Pilot on live work and kill shelfware fast`],
  metrics: t => [`Get the exact formula — numerator, window, exclusions`, `Benchmark it and cut it by segment until it acts`, `Tie it to a decision: scale, fix or kill`],
  strategy: t => [`Diagnose the real constraint with evidence`, `Choose where to play and what to sacrifice`, `Sequence moves with owners, budgets and a review date`],
  research: t => [`Frame the decision the research must change`, `Pick a method that fits the question and budget`, `Turn findings into owned next steps within a week`],
  method: t => [`Check the method fits their problem and timeline`, `Follow the steps in order with quality checks`, `Hand over output the next owner can act on`],
  examples: t => [`Read each example for its mechanism, not its surface`, `Discard mismatches early by budget and timing`, `Adapt the best mechanism into a two-week test`],
  general: t => [`Grasp the idea in one sitting`, `Follow a method they can run this week`, `Avoid the mistakes that waste the budget`]
};

const QUESTIONS_FALLBACK = {
  definition: t => [`What is ${t.toLowerCase()} in simple terms?`, `What is the commonest misunderstanding?`, `How does it differ from its neighbours?`],
  tools: t => [`Which tool should I choose?`, `Build, buy or bundle?`, `What does it really cost?`],
  metrics: t => [`How is it calculated?`, `What corrupts this metric most often?`, `What decision should it drive?`],
  strategy: t => [`Where do I start?`, `How do I keep this strategy alive?`, `What should I stop doing?`],
  research: t => [`How much research is enough?`, `Which method fits my question?`, `Who should I ask?`],
  method: t => [`When should I NOT use this?`, `What inputs do I need?`, `How long does one cycle take?`],
  examples: t => [`Can I just copy the best example?`, `Will this work at my budget?`, `What is the smallest test?`],
  general: t => [`What is this in simple terms?`, `Why does it matter now?`, `What should I read next?`]
};

function short(s, n = 110) {
  s = String(s || "").replace(/\s+/g, " ").trim();
  return s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s;
}

export function searcherIntentFor(catSlug, topicTitle, guide, funnel = "informational") {
  const t = String(topicTitle || "");
  const type = topicType(t);
  const key = catSlug + "/" + slugify(t);
  const who = WHO_BY_TOPIC[key] || WHO_BY_CAT[catSlug] || DEFAULT_WHO;
  const trigger = TRIGGER_BY_TOPIC[key] || TRIGGER_BY_TYPE[type] || TRIGGER_BY_TYPE.general;
  let wants, questions, job, deliver;
  if (guide && (guide.steps || guide.faqs)) {
    const steps = (guide.steps || []).slice(0, 3).map(([k, v]) => `${k} — ${short(v, 90)}`);
    wants = steps.length >= 2 ? steps : WANTS_FALLBACK[type](t);
    if (guide.deep && guide.deep[0] && wants.length < 4) wants = [...wants, short(guide.deep[0].h, 110)];
    const faqs = [...(guide.faqs || []), ...(guide.faqs_extra || [])].slice(0, 6).map(f => f.q).filter((q, i, a) => a.findIndex(x => x.toLowerCase() === q.toLowerCase()) === i).slice(0, 4);
    questions = faqs.length >= 2 ? faqs : QUESTIONS_FALLBACK[type](t);
    const firstStep = (guide.steps && guide.steps[0]) ? guide.steps[0][0].toLowerCase() : null;
    job = firstStep
      ? `${short(guide.intro && guide.intro[0] ? guide.intro[0].split(".")[0] + "." : t + " explained for action.", 140)} First move: ${firstStep}.`
      : JOB_TMPL[type](t);
    deliver = DELIVER_TMPL[type](t);
  } else {
    wants = WANTS_FALLBACK[type](t);
    questions = QUESTIONS_FALLBACK[type](t);
    job = JOB_TMPL[type](t);
    deliver = DELIVER_TMPL[type](t);
  }
  return { who, trigger, wants: wants.slice(0, 4), questions: questions.slice(0, 4), job, deliver, funnel, type };
}

export function intentTooltip(keyword, funnel, intent) {
  const wants = (intent.wants || []).slice(0, 2).map(s => short(s, 70)).join("; ");
  const q = (intent.questions || []).slice(0, 2).join(" / ");
  return `${keyword} · ${funnel} — wants: ${wants || "understand and apply"}. Asks: ${short(q, 120) || "what, why, how"}.`;
}
