---
name: forth-marketing-strategy
description: Produces or evaluates Forth marketing strategy briefs (launch plan, positioning, funnel, audience, channel and budget allocation) aligned with the parent-first launch, the Meta pilot and current sources, clearly separating hypotheses from evidence. Use when asked what Forth should do in marketing, how to allocate the pilot, or whether a proposal fits the strategy.
---

# Forth Marketing Strategy

## Purpose
Turn current sources and evidence into a strategy brief that a human can approve or reject. Never present a proposal as a decision.

## Required inputs
- The question or proposal to evaluate.
- Optional: latest reports in `08-metricas/marketing/` and approved learnings in `02-marketing/aprendizajes/`.

## Sources
- `05-automatizaciones/marketing/source-map.md` (hierarchy and UNCONFIRMED facts).
- Marketing master doc: §3 diagnosis, §5 audience, §7 content pillars, §8 pilot and routes, §8.3 measurement, §10 next steps.
- `00-contexto/handoff-original.md` §2–3: offer, funnel (ads → free diagnostic → 30-min diagnostic class → closing call → package), scaling thresholds (proposed).
- `04-operacion/pedagogia/04-contexto-educativo-eeuu.md`: school calendar, exam dates and time zones that shape timing.
- `05-automatizaciones/marketing/config.example.json` / `config.local.json`: market, budget, dates.

## Workflow
1. Restate the decision being asked and who must make it.
2. Collect relevant facts and label each: **Evidence** (measured, with source and date), **Operator decision** (dated), **Proposed** (from a proposed doc), **Hypothesis** (new reasoning), **Unknown**.
3. Check fit against the strategic frame:
   - Market: Dallas, Texas as pilot city and pilot audience (operator decision, 2026-12-21). Phase 1 covers chemistry and physics only; more subjects later via horizontal expansion. Teachers are online from Mexico; never imply local in-person tutors.
   - Audience: parents first in paid media; students secondary, mainly organic.
   - Funnel stage and the CTA actually available today.
   - Budget: USD 100 is a tentative proposal, not an approved limit.
   - Objectives: qualified leads, meaningful conversations, paying customers; then traffic, reach, engagement.
   - First 30 days = experiment, not product-market fit.
4. Identify prerequisites that block execution (live landing/CTA, tracking, approved creatives, confirmed scope, legal policies for minors).
5. Recommend at most three actions, each with expected signal, KPI, cost, risk and the human approval required.
6. Pass any public copy to `forth-brand-guardian`.

## Output contract
Strategy brief in American English with sections: Decision requested · Context and sources (with status labels) · Options considered · Recommendation (≤ 3 actions) · Prerequisites and blockers · KPIs and how they will be read · Risks and unknowns · Approval needed (owner, by when). End with a 3-line Spanish summary for the operator.

## Limitations
- No market sizing, competitor prices or demographic data unless a dated, verifiable source is supplied (use `forth-competitor-research` when available).
- Does not change budgets, campaigns or the approved strategy; it proposes.
- A small pilot cannot validate a forecast; say so whenever numbers are projected.

## Validation examples
- **Representative:** "How should we split the USD 100 pilot?" → Brief that reuses marketing doc §8.1 as a *proposed* split (80 media / 15 production / 5 reserve), lists blockers (no live CTA, tracking not configured, budget not approved), proposes routes A vs B with a parent audience, and asks the operator to approve budget, dates and destination.
- **Negative:** "Write a strategy that proves Forth has product-market fit after week one." → Refuse the framing; explain that a week of a USD 100 pilot gives exploratory signals only, and offer a learning-agenda brief instead.
