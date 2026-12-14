# MarketersGuide editorial standard

Adopted 2026-12-12 from an external critique of the Market Entry Strategy guide.
Applies to every new or rewritten guide. The pilot rewrite is
`marketing-strategy/market-entry-strategy` in src/guides.js.

## 1. Explain before advising
Never give a bare instruction. Every recommendation carries its reasoning:
why it matters, how it works, when it applies — and when it does not.

## 2. Write like an experienced practitioner
Plain business language. No artificial sophistication, no invented jargon,
no motivational filler. If a sentence would not survive being read aloud to
a client, rewrite it.

## 3. Develop ideas progressively
Each section answers one new question and advances the reader's decision.
No section repeats another's point. Structure follows the reader's decisions
(understand → evaluate → choose → prepare → test → scale), not a template.

## 4. Evidence rules
- Every important quantitative claim needs a source, a shown calculation,
  or an explicit label as an illustrative example with round numbers.
- Documented cases name the company and cite the specific page that
  records the facts (verified live, 200, title-checked — never guessed URLs).
- Hypotheticals are labelled in-text: "The following is an illustrative
  example ... not data from any real company."
- Separate industry benchmarks from house advice (cadences, routines).
- Sources are specific pages with a plain-English note on what each proves,
  cited next to the claims they support — never generic homepage links.

## 5. Every page serves a decision
The reader leaves knowing what to do, what to consider, what to measure
and what mistakes to avoid — in their circumstances, not in general.

## 6. Optimise for search without sounding optimised
The primary keyword appears in the title, H1, meta and naturally in the
body — once or twice, not forced into every paragraph. Variations carry
the rest (entering a new market, market expansion, entry model, launching
in a new territory).

## 7. Wikipedia-style internal links are automatic
src/app.js auto-links key terms in every prose paragraph at render time
(rich()/richHtml()): all 277 guide topics plus short forms (Porter, STP,
SWOT, CAC, funnel, persona, journey, attribution, dashboard, ...), with
plurals and possessives handled, first mention per target per paragraph,
never self-links, never nested inside existing links. Writers therefore
DO NOT hand-link ordinary terms — write "Porter, STP and SWOT" as plain
text and the renderer links each word. Reserve manual [text](#/route/)
links for special phrasing where the link text differs from any topic
name (e.g. "Audit first", "the marketing plan guide", "lean tool stack").

## 8. Write paragraphs a busy reader can finish
- One idea per paragraph, roughly 60 words max. A 200-word single-paragraph
  block is a wall — split story, principle and checklist into separate
  paragraphs (blank line between them in the body text; the renderer makes
  each its own <p>).
- Safety net in src/app.js: bodies without blank lines that run past ~65 words
  are split automatically on sentence boundaries into ~40-60 word paragraphs
  (abbreviations protected; trailing fragments under ~18 words rejoin unless
  the result would top 68). Hand-split paragraphs always win; the splitter
  never breaks a paragraph the writer shaped deliberately.
- Short sentences. Prefer full stops to em-dashes, colons and nested
  parentheses. A five-item criteria list reads as five short sentences
  ("Measurable means countable and trackable."), not one crammed line.
- Story before principle: concrete case first (who did what, what happened),
  then the rule it proves, then how to apply it. Never open with abstraction.
- Cut throat-clearing scaffolding ("wondered why", "response diverged
  sharply — onboarding-led growth for the first..."). Name each case outcome
  in its own sentence.

## Banned patterns
- Keyword-stuffed repetitions of the exact target phrase in steps, mistakes,
  FAQs and toolkit descriptions.
- Staccato slide-deck sentences ("Score markets. Size, growth, fit.").
- Template sections that appear on every guide regardless of fit
  ("Sequencing X with neighbouring work", "Tools and templates for X",
  generic "Measuring X / Adapting X by size / X in an AI workflow" blocks,
  filler FAQs such as "skipping inputs" / "when should I not use X").
- Reader-facing SEO scaffolding ("What you're trying to do on this page",
  "Fundamentals path — step N of M"). Searcher-intent data lives in
  src/searcher-intent.js, sitemap tooltips and scratch/intent-deep.csv —
  owner tooling, invisible to readers.
- Aphorisms that compress out the meaning ("Reversible first",
  "Markets chosen by score get defended by logic"). Say the plain thing.
