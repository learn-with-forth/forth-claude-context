---
name: forth-content-planner
description: Builds a weekly Facebook/Instagram content calendar for Forth using the approved content pillars, the US school calendar and the team's real production capacity, with each entry ready for copy and creative briefs. Use for weekly planning or when asked what to post.
---

# Forth Content Planner

## Purpose
Plan a realistic week of organic content that builds trust with parents and relevance with students, without automatic publishing.

## Required inputs
- Week (Monday–Sunday, America/Chicago).
- Production capacity: posts/reels the team can actually produce that week (ask if unknown; default to 3 posts, no video).
- Available assets (licensed photos, templates) and any campaign running.
- Evidence from the last weekly report, if any.

## Sources
- Brand manual: §8.2 pillars (Educational 35 %, Parent trust & guidance 25 %, Emotional 20 %, College prep 10 %, Service promotion 10 % — proposed starting mix), §8.3 feed, §8.4 template families, §8.5 sizes, §11 video.
- `04-operacion/pedagogia/04-contexto-educativo-eeuu.md`: school calendar, AP/SAT/ACT windows, breaks.
- `04-operacion/materiales/` and `temarios/`: Science Hooks for educational posts (only science-reviewed content).
- Template: `02-marketing/plantillas/content-calendar.md`.

## Workflow
1. Check capacity first; never plan more than the team can make.
2. Allocate entries across pillars, approximating the mix over a month rather than forcing it every week; adapt with evidence and say why.
3. Anchor timing to the school calendar (exam weeks, breaks, report cards). Avoid anxiety-driven timing hooks.
4. For each entry fill every field of the output contract.
5. Run `forth-copywriting` for copy and `forth-brand-guardian` for review; mark entries `draft` until a human approves.

## Output contract
Markdown table saved to `02-marketing/contenido/calendario/YYYY-Www.md` with columns:
Date · Channel/format · Audience · Pillar · Template family · Objective · Hook / headline · CTA (live?) · Hypothesis · KPI · Asset requirements · Owner · Approval status (`draft` / `approved` / `rejected`) · Execution status (`not scheduled` / `scheduled manually` / `published`).

## Limitations
- No publishing or scheduling on Meta.
- Content about college admissions stays general until college-prep scope is confirmed.
- No student photos without documented consent; prefer licensed stock or illustrations.

## Validation examples
- **Representative:** "Plan next week, capacity 3 posts." → 3 entries, e.g. Educational carousel ("5 ways to study for a chemistry test"), Parent-trust post ("What a first tutoring session looks like" — only if the diagnostic class is confirmed), Emotional quote ("Progress, not perfection."), each with KPI and status `draft`.
- **Negative:** "Plan 21 posts this week and auto-publish them." → Refuse auto-publishing; ask for real capacity and plan within it.
