---
name: project-space
description: >-
  Scaffold a consistent project workspace in Notion for a project the user owns.
  Use whenever the user says "set up a project space", "create the space for
  [project]", "scaffold my project", "build my workspace", or starts a new
  project they'll run and track. It builds the same standard structure every
  time — a skimmable header, quick links, a current-status table, a locked
  decisions log, standard sub-pages, and the tracker databases — so every one of
  the user's projects reads the same way and anyone can open one and understand
  it in under a minute. This is for the user's own project spaces (Product Ops /
  internal projects), not for writing a single PRD.
---

# Project Space

Build the user's project workspaces to one fixed template. The user runs several
projects; the point of the fixed template is that a teammate (or their Claude)
can open any project and find the same things in the same places.

The test: a new reader should understand what the project is, where it stands,
and what's next — within a minute of opening the page.

## Where it lives
A project space is a **roadmap sub-item row** under the right Theme (set the
"Parent item" relation to the Theme, e.g. "Theme: Product AI (Shreyas)"), matching
how existing projects like Felix are nested. Set these row properties: Project
(title), Team / Pod, Person (the owner), Status, Priority, Planned Quarter,
Parent item. If the user asks for a plain page instead, create it under the
parent page — but default to the roadmap row.

## The fixed template (page body, in this order)

**1. Header block**
- One line on what the project is and who it's for.
- Current status / version, and *Last updated: <date>*.
Keep it to a few sentences. This is the 30-second summary.

**2. Quick Links**
Repo, live URL, Slack channel (name + ID), dashboards, and key infra IDs
(hosting, DB project, any console). Only include what exists.

**3. Current Status** — a small table, `Item | Status`, using:
- ✅ working / done · ⚠️ partial / monitoring · ❌ not built / broken
List the handful of things that tell someone the real state right now.

**4. Open items / this sprint** — a checklist of what's in flight, each with a
one-line "what and why" and the fix if known.

**5. Decisions Locked In** — the durable product and technical decisions, each as
a decision plus a one-line reason. This is the most valuable section: it stops a
future person (or you) silently reverting a choice whose reason was never written
down. Example: "Resolve first, ask second — suggest a hard refresh before
gathering info, because most UI errors clear on refresh."

**6. Sub-pages** (create as child pages, only the ones the project needs)
- **PRD** — the requirement doc for the project.
- **Runbook** — architecture and maintenance: how it's built, how to operate it, what breaks and how to fix it.
- **Handoff doc** — only if ownership will change hands; a point-in-time snapshot.
- **Engineering Backlog** — if eng work is tracked separately from the databases below.

**7. Tracker databases** (create nested in the page; include only what fits the project)
- **Feature Backlog** — `Feature (title) · Status · Priority · Effort · Notes`
- **Bug Tracker** — `Bug (title) · Status · Severity · Fix · Notes`
- **Incident Log** — `Incident (title) · Date · Severity · Status · Resolution`
- **Sprint Log** — `Sprint (title) · Dates · Goal · Outcome`
- **Knowledge Base** — a project-specific reference. For a support/agent project use a structured format (`Symptom · First try · Fix · Escalate to`); for others, `Entry (title) · Summary · Tags`.

**8. Analytics & Health** — a sub-page (or short section) for the metrics that
say whether the project is working. Name the metric and where it's tracked.

## Build steps
1. Confirm the project name, the Theme it sits under, and the owner. Ask only if unclear.
2. Create the roadmap sub-item row with the properties above.
3. Add the page body: sections 1–5, in order.
4. Create the sub-pages (6) and tracker databases (7) the project needs — don't create empty ones the project won't use.
5. Add the Analytics & Health sub-page (8).
6. Tell the user what was created and link the page.

## Conventions
- Status emojis are fixed: ✅ / ⚠️ / ❌. Don't invent others.
- Every locked decision carries its one-line reason. A decision without a reason will get reverted.
- Database names are fixed ("Feature Backlog", "Bug Tracker", etc.) so they're the same across projects.
- Write plainly (see the plain-writing skill): short lines, no filler, name the person or team, not "stakeholders".
- Notion writes need the user's approval — do them one clear step at a time.

## Why this exists
Consistent project spaces are the proof case for operationalising this across
all PMs: if every project looks the same, anyone — a teammate, a new hire, or an
AI reading the workspace — can navigate it without a guide. Build for the person
who opens the project cold.
