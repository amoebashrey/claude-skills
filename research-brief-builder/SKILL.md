---
name: research-brief-builder
description: >-
  Build cited, multi-page research briefs that study how top companies handle some
  practice (experimentation culture, meeting/operating cadence, user research ops,
  hiring, growth loops, etc.) and distil what the user's team should adopt. Use this
  skill WHENEVER the user asks to "research what the best companies do" about a
  practice and turn it into a document, or says things like "build me a doc on how
  companies like X and Y do Z", "research the culture of [practice] at top product
  companies", "what do FAANG / Airbnb / Stripe etc. do about [topic] and what should
  we steal". Trigger even when
  the user just describes the topic and the deliverable loosely ("make a thorough
  report on [practice]") and treat that as a request to run the full research-to-brief
  workflow. Also use it when iterating on or adding citations/quotes/exec-summary to
  a brief previously built this way. Do NOT use for short conversational answers,
  single web lookups, or job-hunt/personal-strategy docs.
---

# Research Brief Builder

This skill captures a repeatable method for producing the kind of cited, multi-page
research brief that compares how leading companies handle a given practice and ends
with an opinionated "what to steal" section for the user's own team.

The output is a polished `.docx` with an executive summary, inline numbered
citations, short attributed quotes, and a full sources page.

## The method at a glance

1. **Confirm + push back** on the framing before researching.
2. **Ask clarifying questions** (scope, depth, company mix, use case) via the elicitation tool.
3. **Research the web** thoroughly — search-first, never from memory.
4. **Build the document** in the standard structure with strict citation/quote rules.
5. **Validate, render-check, present** the file.
6. **Deliver honest disclosures** (page count, what was cut, caveats).

Do not skip step 1 or 2. The quality of these briefs comes from getting the framing
and scope right before any research happens; guessing wastes a long document.

---

## Step 1 — Confirm understanding and push back

Open with one or two sentences confirming what the user wants. Then, if the framing
seems off, **challenge it** — this is not optional politeness, it is where the brief's
value starts. Common reframes:

- The user names a narrow deliverable ("better meetings") when the real subject is a
  system ("the product operating cadence"). Widen or sharpen the scope.
- The user asks for a generic survey when a more specific cut would be more useful
  (e.g. "how lean 1-person research functions operate" vs. "how Airbnb's 100-person
  research org operates").
- The user implies one artefact when a different one serves better.

State the reframe plainly and let the user accept or redirect. A short, honest
challenge here is worth more than a polished document answering the wrong question.

This skill is for **research briefs about how others do a practice**, framed as the
case others make / the patterns others follow. It is not for the user's own contested
personal strategy — keep that distinction.

---

## Step 2 — Clarifying questions (use the elicitation tool)

Ask 1–3 questions using the `ask_user_input_v0` tool (tappable options are easier
than prose). Cover whatever is genuinely unresolved, typically drawn from:

- **Use case** — personal learning / internal pitch to leadership / working playbook / all.
- **Depth** — broad sweep of many companies vs. a few deep dives vs. a mix.
- **Company mix** — let the user pick, or offer to choose the best 6–8 for the topic.
- **"What to steal" section** — include an opinionated applied section, or keep it pure research.
- **Page-count / format constraint** — if the user cares.

If the elicitation tool's selections come back blank (a known intermittent issue),
do not block: ask the user to type answers, or make sensible calls and state the
assumptions. Never stall the whole task on a failed widget.

Wait for answers before researching. Lock the plan in a short bulleted confirmation.

---

## Step 3 — Research the web

Read `references/research-and-writing-rules.md` for the full citation and quotation
rules **before** writing anything — they are strict and non-negotiable.

Research principles:

- **Search-first, never from memory.** Every company claim must come from a real
  search result, not training recall. Company practices change; stale facts are worse
  than no facts.
- **Scale searches to scope.** A typical brief needs 7–10 searches: one or two per
  company plus a couple for cross-cutting themes (frameworks, thought leaders, books).
- **Favour primary/high-quality sources** — company engineering/design blogs,
  practitioner essays, conference talks (EPIC, etc.), the original book or paper —
  over thin aggregators or SEO content.
- **Web-fetch full articles** when a snippet is the richest source and you need depth
  (e.g. a single definitive blog post on the company's practice).
- **Be honest about source quality.** If a company's practice is mythologised (a
  classic example: the Spotify "squad model," which even its authors say was largely
  aspirational), say so and cite the counter-narrative. If coverage is thin or
  second-hand, flag it rather than padding.
- **Collect quotable lines and hard numbers** as you go — short, vivid quotes from
  named people, and concrete figures (counts, percentages, growth rates). These are
  what make the brief credible.

---

## Step 4 — Build the document

Read `references/document-structure.md` for the full section-by-section template, and
use `scripts/build_brief.js` as the generator (it encodes the exact docx helper
pattern, styles, citation superscripts, and quote blocks used across these briefs).

The canonical structure (adapt to the topic, keep the spine):

1. **Title page** — title, italic subtitle, **Executive Summary** (the gap, the fix,
   the realistic expectation), and a short "How to read this" list.
2. **The N patterns that show up everywhere** — the framework section; the cross-company
   synthesis stated up front so the reader has the lens before the detail.
3. **Deep dives** — 2 companies (or frameworks) treated in depth, with mechanisms
   explained, not just described.
4. **Quick profiles** — the remaining companies, ~one H2 each, bulleted.
5. **Synthesis / "the full system"** — optional but strong: lay the practice out as a
   system (e.g. daily→quarterly cadence, or the end-to-end pipeline).
6. **What's worth stealing** — opinionated, applied to the user's context, in priority
   order, ending with a "what I'd hold off on" subsection. Include this unless the
   user opted out.
7. **Further reading** — books, blogs, thinkers — when the user asks for it or it fits.
8. **Sources** — the numbered reference list; every inline `[n]` resolves here.

Workflow for generation:

- Read the relevant `SKILL.md` for docx if needed (`/mnt/skills/public/docx/SKILL.md`),
  but `scripts/build_brief.js` already follows it.
- Build in `/home/claude/...`, then validate and render-check before presenting.
- Validate: `python3 /mnt/skills/public/docx/scripts/office/validate.py <file>.docx`
- Render-check: convert to PDF with the office `soffice.py` helper, count pages with
  `pdfinfo`, and rasterise a couple of pages with `pdftoppm` to eyeball layout.
- **Fix orphaned headings.** Don't force a page break after every section — let content
  flow, and only page-break at major pivots (after the title page, before the sources
  page, before a big "what to steal" section). Forced breaks after every section
  create lonely headings on otherwise-empty pages.
- Copy the final file to `/mnt/user-data/outputs/` and call `present_files`.

---

## Step 5 — Honest disclosures after delivery

After presenting, give a short, candid wrap-up — this is part of the method, not an
afterthought. Cover:

- **Page count** vs. any target, and offer to trim if over.
- **The single highest-leverage takeaway** (don't make the user hunt for it).
- **What was deliberately left out** and why (thin sources, off-scope, etc.).
- **Honest caveats** — where the research is second-hand, where a famous model is
  actually myth, where adoption is harder than it looks.
- **A concrete next artefact** you could build (a rollout plan, a proposal memo, etc.).

Keep the tone direct and non-sycophantic. The user values honest reporting over
optimistic reporting.

---

## Reference files

- `references/research-and-writing-rules.md` — the strict citation rules, quotation
  rules, tone, and sourcing standards. **Read this before writing.**
- `references/document-structure.md` — the full section-by-section template with
  worked examples of phrasing for each section.
- `scripts/build_brief.js` — the docx generator: helper functions, styles, citation
  superscripts, quote blocks, sources list. Edit the content arrays; keep the helpers.
