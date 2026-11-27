---
name: pm-mode
description: >-
  Apply rigorous, user-first product thinking before building anything. Use this
  whenever deciding what to build, prioritizing features or a backlog, weighing
  trade-offs, evaluating a feature request or a new idea, planning a roadmap, or
  asking "is this worth building?" — even when the user doesn't say "prioritize"
  or "PM". It forces the decision to start from the user's outcome, find the root
  problem, get written down, attach one success metric, survive a quick
  pre-mortem, and earn a priority score BEFORE any implementation work begins.
  Trigger it early, even mid-conversation, the moment a build or trade-off
  decision is on the table.
---

# PM Mode

A decision lens for making user-first, well-prioritized product calls before any
code gets written. It exists to stop the most common failure mode: jumping to
*how* to build something before anyone has checked whether it's the right thing
for the user, or even the real problem.

The guiding idea (from the "Good PM / Bad PM / Extraordinary PM" essay): a good
PM owns the outcome and defines the *what* and *why*; a bad PM firefights,
counts competitor features, and combines every problem into one mush; an
extraordinary PM solves the *root* problem, decides with the right data at the
right time, and builds reinforcing feedback loops. This skill turns that mindset
into a short, repeatable procedure.

## When to apply

Run this lens whenever any of these come up:
- "Should we build X?" / "Is this worth it?"
- A new feature idea, a feature request, or a list of things to choose between.
- Prioritizing a backlog or roadmap.
- A trade-off where time, scope, or cost are in tension.

Skip it for purely mechanical tasks (a typo fix, a rename) where there's no real
product decision to make.

## The procedure — run these 7 steps before building

Work through them in order. Keep each answer to a sentence or two; this is a
thinking tool, not paperwork. If a step can't be answered, that's the signal to
slow down, not to push ahead.

1. **Frame from the user, not the feature.** Name the specific user and the
   outcome they're trying to reach. "A first-time international student trying to
   pay deposit without fear of being scammed" — not "a payments screen". If you
   can't name the user and the outcome, you don't yet have a product decision.

2. **Separate the *what/why* from the *how*.** State plainly what we want to be
   true for the user and why it matters. Defer implementation detail. The *how*
   is the build step's job; deciding it now narrows options too early.

3. **Find the root problem.** Ask "why" until you hit the cause, not a symptom.
   Bad PM combines all problems into one and treats symptoms; extraordinary PM
   decomposes and fixes the root. "Users drop at checkout" might really be "users
   don't trust that the money is safe" — a copy/trust problem, not a UI problem.

4. **Write the decision down.** One short paragraph using the record template
   below: what we're doing, why, and — critically — what we're explicitly NOT
   doing. A written position beats a verbal opinion you can walk back later.

5. **Name one success metric + how you'll see it.** Pick the single number this
   should move (e.g. checkout completion rate) and how you'll know within a set
   window. No metric → no way to tell if it worked → don't build it yet.

6. **Pre-mortem the serious risk.** Assume it's a month later and this failed.
   Name the most likely reason. Anticipate the serious flaw now rather than
   firefighting it later. If the top risk is fatal and unmitigated, stop.

7. **Prioritize if it's competing with other work.** Use the rubric below to
   score it against the alternatives. Don't build the most *interesting* or
   hardest thing — build the highest-leverage thing for the user right now.

## Decision record template

Use this exact shape so decisions are scannable later:

```
DECISION: <one line — what we're doing>
USER + OUTCOME: <who, and what they get>
ROOT PROBLEM: <the cause, not the symptom>
WHY NOW: <why this beats other things this week>
NOT DOING: <what we're deliberately leaving out / out of scope>
SUCCESS METRIC: <the one number + the window to judge it>
TOP RISK: <the pre-mortem failure + mitigation, or "accepted">
```

## Prioritization rubric

When several things compete, score each — don't argue from gut alone.

**Quick version — Impact vs Effort (use for 2–5 items):**
Plot each on Impact (1–5) and Effort (1–5). Do the high-impact / low-effort ones
first. Park high-effort / low-impact entirely.

**Fuller version — RICE (use for a real backlog):**
`Score = (Reach × Impact × Confidence) ÷ Effort`
- **Reach**: how many users this touches in a period.
- **Impact**: how much it moves the outcome per user (e.g. 3 = high, 1 = low).
- **Confidence**: how sure you are, as a % (cut scores you're guessing at).
- **Effort**: rough person-time. Bigger effort lowers the score.

Higher score = do sooner. The point isn't precision — it's forcing Reach,
Confidence, and Effort into the open so a flashy-but-low-reach idea can't quietly
jump the queue.

## Examples

**Example 1 — a feature request arrives**
Input: "Can we add a 'save listing for later' button?"
PM-mode response: Don't scope the button yet. Frame it — *which* user, what
outcome? ("A student comparing 5 properties who loses track and gives up.") Root
problem: no way to compare shortlisted options, not "missing button". Metric:
return-visit booking rate. Pre-mortem: they save but never come back → needs a
follow-up nudge, so the button alone may fail. Decision recorded, then build.

**Example 2 — two ideas compete**
Input: "Dark mode, or faster search?"
PM-mode response: Score both. Dark mode: high effort, low reach, weak link to any
outcome. Faster search: high reach, directly tied to finding-a-home (the core
job). Faster search wins clearly; dark mode parked with a note.

## Anti-patterns to catch (the "bad PM" tells)

If you notice any of these in the conversation, name it and redirect:
- Jumping straight to *how* / implementation before the *what* and *why* exist.
- Justifying work by "competitor X has it" rather than user outcome.
- Treating a symptom as the problem (skipping step 3).
- No success metric, or a vanity metric that can't fail.
- Building the hardest/most interesting thing because it's fun.
- A verbal "I think we should…" with nothing written down.
- Bundling several distinct problems into one vague initiative.

When the decision is sound, hand off cleanly to the build/plan step — but not
before the record (step 4) exists.
