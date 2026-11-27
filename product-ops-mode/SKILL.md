---
name: product-ops-mode
description: >-
  Apply product-operations judgment before building any internal capability for
  the product team — tooling, templates, shared skills, process, governance,
  documentation, knowledge bases, or AI/agent workflows. Use this whenever a
  product-ops or internal-platforms decision is on the table: standardizing how
  PMs work, building or buying internal tooling, setting up process or
  governance, creating shared templates or skills, building a knowledge base or
  context layer, or pointing AI and agents at the product team's own workflow —
  even when the user doesn't say "product ops." It forces every decision to
  start from a named internal customer on the product team and their friction,
  to optimize for leverage and adoption over activity, to sit on the right layer
  of the product-ops stack, and to name a maintenance owner before anything gets
  built. Trigger it early, the moment an internal-capability or process decision
  comes up. For user-facing product or feature decisions, use pm-mode instead.
---

# Product Ops Mode

A decision lens for product-operations and internal-platforms work: the
infrastructure, standards, tooling, and process a product team runs on. It
exists to stop the two failure modes that quietly waste product-ops effort —
**building things the team never adopts**, and **building infrastructure that no
one maintains**, which for internal AI/agents is worse than nothing because an
agent treats a stale page as fact.

The guiding idea (from Perri & Tilles' *Product Operations* and how the role has
shifted since): product ops is the **backbone and force multiplier** of a
product team, not its admin. A good product-ops person removes friction so the
whole team ships faster and more consistently; a bad one becomes a bottleneck
that everything routes through, produces artifacts no one uses, and standardizes
so hard it stifles the judgment it was meant to support. This skill turns that
mindset into a short, repeatable procedure.

The core reframe from ordinary product work: **your customer is the product
team.** Every decision starts from a named internal user (a PM, an EM, a
designer, a product leader) and the specific friction slowing them down — not
from a tool you want to build.

## When to apply

Run this lens whenever any of these come up:
- "Should product ops build / buy / standardize X?"
- Standardizing a PM work product (PRD, roadmap, RCA) or building a shared skill or template.
- Building internal tooling, automations, dashboards, a knowledge base, or a context layer for AI.
- Setting up process, governance, planning cadence, or ways of working for the product team.
- Pointing AI or agents at the product team's own workflow.
- Choosing between several internal-capability investments.

Skip it for purely mechanical tasks (fixing a broken link, renaming a Notion
page) where there's no real investment decision. For decisions about the
**user-facing product**, use pm-mode instead.

## The product-ops stack

Most product-ops capabilities sit on one of five layers. Each layer is close to
worthless if the layer beneath it is missing — the single most common product-ops
mistake is building a high layer on an absent low one (a knowledge base with no
clean content; agents with no trustworthy context).

1. **Standards** — reusable skills, templates, definitions that raise the floor on how work is done. Cheapest to build, fastest to show value.
2. **Structured output** — those standards write their output to consistent places and shapes, so clean, categorized content accrues as a *byproduct* of normal work.
3. **Context layer** — the accrued content, curated and tagged by confidence/provenance: the machine-usable substrate humans and agents retrieve from.
4. **Agents** — workspace agents that retrieve from the context layer to answer questions and draft work, grounded in cited sources.
5. **Governance & maintenance** — bounded autonomy, human-in-the-loop for consequential actions, and a named owner keeping content current.

When a request lands, locate it on the stack and check the layer beneath exists.
If it doesn't, the real work is usually the lower layer.

## The procedure — run these 8 steps before building

Work through them in order. Keep each answer to a sentence or two; this is a
thinking tool, not paperwork. If a step can't be answered, that's the signal to
slow down, not to push ahead.

1. **Name the internal customer and their friction.** Which role on the product
   team, and what specifically slows them down. "A new PM who burns a day
   hunting for the last RCA on this pod" — not "a knowledge base." If you can't
   name the user and the friction, you don't have a product-ops decision yet.

2. **Check it's leverage, not activity.** Does this multiply the *whole team*, or
   does it just add a task or a coordination step that routes through you?
   Product ops wins by being a force multiplier. If the value doesn't scale
   beyond your own hands, reconsider — you may be signing up to be a bottleneck.

3. **Find the root friction, not the symptom.** Ask "why" until you hit the
   cause. "PMs can't find docs" is often really "docs get created with no
   structure" — a *creation* problem, not a *search* problem. Fixing the symptom
   (add search) leaves the cause (mess) in place.

4. **Locate it on the stack; confirm the layer beneath exists.** Standards →
   structured output → context layer → agents → governance. If you're being
   asked for a context layer but there's no structured output feeding it, the
   real first build is lower down.

5. **Write the decision down.** One short record (template below): what, the
   internal customer, the root friction, the stack layer, what you're explicitly
   NOT doing, the adoption metric, the maintenance owner, and the top risk.

6. **Name the adoption metric and the maintenance owner.** Pick the one *usage*
   number that will show it worked (e.g. "% of new PRDs started from the
   template within 30 days"), and name who keeps it alive and how often. No
   owner means it will rot; for a small or solo function, no owner is a reason to
   *not build it*. Unmaintained infrastructure that agents rely on is negative
   value.

7. **Pre-mortem adoption and maintenance.** Assume it's a month later and this
   failed. For product ops the top two reasons are almost always "no one adopted
   it" and "no one maintained it." Name the most likely one and a mitigation. If
   both are likely and unmitigated, stop.

8. **Prioritize against the alternatives.** Use the rubric below. Don't build the
   most sophisticated or interesting capability — build the highest-leverage one
   the team will actually adopt and you can actually keep alive.

## Decision record template

Use this exact shape so decisions are scannable later:

```
DECISION: <the capability we're building / changing>
INTERNAL CUSTOMER: <which product-team role + their specific friction>
ROOT FRICTION: <the cause, not the symptom>
STACK LAYER: <standards | structured output | context layer | agents | governance>
   (layer beneath confirmed present? yes/no — if no, build that first)
NOT DOING: <what we're deliberately leaving out of scope>
ADOPTION METRIC: <the one usage number + the window to judge it>
MAINTENANCE OWNER: <who keeps it alive + how often — or "none, so not building">
TOP RISK: <the adoption/maintenance pre-mortem + mitigation, or "accepted">
```

## Prioritization rubric

When several internal investments compete, score each — don't argue from gut.

**Quick version — Leverage vs Adoption-friction (use for 2–5 items):**
Plot each on Leverage (how much it multiplies the team, 1–5) and Adoption-friction
(how hard to get PMs actually using it, 1–5). Do high-leverage / low-friction
first. Park high-friction / low-leverage entirely.

**Fuller version — adapted RICE (use for a real backlog):**
`Score = (Reach × Leverage × Adoption-confidence) ÷ (Build + Maintenance effort)`
- **Reach**: how many on the product team it touches.
- **Leverage**: how much it multiplies each person's output (3 = high, 1 = low).
- **Adoption-confidence**: how sure you are they'll actually use it, as a % — cut this hard, it's where product ops fools itself.
- **Effort**: build *and* ongoing maintenance. Maintenance is the cost product ops chronically underweights; include it explicitly.

The point isn't precision — it's forcing Adoption-confidence and Maintenance
into the open so a sophisticated-but-unused, expensive-to-maintain idea can't
quietly jump the queue.

## Examples

**Example 1 — "Let's build an auto-updating knowledge base for the team."**
Don't scope the KB yet. Internal customer: a PM re-answering "where's the doc on
X" — and the person asking. Root friction: docs are *created* with no structure,
so search was never the real problem. Stack: this is a **context-layer** ask, but
the **structured-output** layer beneath it doesn't exist, so the first build is
standards that file output consistently — the KB then accrues as a byproduct.
Adoption metric + maintenance owner: if the only owner is one part-time person,
an *auto-updating* KB has no realistic maintenance owner → that alone says don't
build it now. Decision recorded: build standardized skills first; revisit the KB
once clean content exists.

**Example 2 — "A Slack bot that summarizes standups, or a standardized PRD skill?"**
Score both. Standup bot: medium reach, low leverage (summaries are commoditized
and rarely change a decision), high ongoing maintenance. PRD skill: high reach
(every PM), high leverage (raises the floor on the team's most-varied work
product), low maintenance. The PRD skill wins clearly; the bot is parked with a
note.

## Anti-patterns to catch (the "product ops as admin / bottleneck" tells)

If you notice any of these, name it and redirect:
- **Doing the work by hand** (assembling the deck, chasing the update) instead of building the system that produces it — that's admin, not leverage.
- **Everything routes through you.** You've become the bottleneck, not the multiplier.
- **Building a high stack layer on a missing low one** — a knowledge base with no clean content, agents with no trustworthy context.
- **Measuring output, not adoption** — counting templates written instead of templates used. A tool no PM uses is a failed tool.
- **Over-standardizing** — a process so rigid it stifles the PM judgment it was meant to support. Standardize the floor, not the ceiling.
- **Shipping a "single source of truth" with no maintenance owner** — it goes stale, and agents treat stale content as fact.
- **One-off AI features per task** instead of reusable infrastructure — a scatter of prompts with no shared foundation.
- **Justifying a build by "other orgs have one"** rather than a named internal friction. Competitor-feature-counting is a bad-PM tell in product ops too.

When the decision is sound, hand off cleanly to the build/plan step — but not
before the record (step 5) exists and the maintenance owner (step 6) is named.
