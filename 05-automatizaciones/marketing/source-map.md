# Source Map — Forth Marketing Automation V1

Last verified: 2026-12-21 (Phase 0 audit, branch `feature/marketing-automation-v1`).

Every skill and procedure reads its facts from the files below. When two sources disagree, follow the **source hierarchy** and flag the conflict in the output; never resolve it silently.

## Source hierarchy

1. Explicit, dated operator decisions recorded in `implementation-status.md` → *Operator decisions* (e.g. phase 1 scope = chemistry and physics; pilot market = Dallas, Texas).
2. Approved documents (status **Approved** below). *As of 2026-12-21, none of the marketing sources is formally approved.*
3. Proposed documents (status **Proposed**): usable as working hypotheses; outputs must say "based on proposed source".
4. Historical documents: context only; never cite as current.
5. The implementation brief (outside the repo, see below): governs *how* the automation works, not business facts.

## Business and brand sources

| Topic | Path | Language | Status | Notes |
|---|---|---|---|---|
| Project rules, IDs, folder map | `CLAUDE.md` | es / en | In force | Rules there override everything in this folder. |
| Original business handoff | `00-contexto/handoff-original.md` | es | Historical (Newton & Co. era) | Offer, prices, funnel, scaling thresholds, Airtable/Webflow IDs. Prices "to validate with pilot clients". |
| Master document v0.2 | `00-contexto/documento-maestro-2026-12-07.md` | es | Proposed | Academic planning + brand manual V1.0 (Part II). "Not a formal approval." |
| Marketing master document V1 | `02-marketing/estrategia/documento-maestro-marketing-v1-2026-12-07.md` | es | Proposed | Diagnosis, audience, naming, content pillars, USD 100 pilot, routes A/B, KPIs. Annex A = brand manual V1.0. |
| Dallas pilot campaign V1.1 | `02-marketing/estrategia/dallas-pilot-campaign-v1.1-2026-12.md` | en | Proposed — "not approved for launch" | 15-day pilot, routes A Aspirational / B Parental, Meta config, KPIs (CPQL, CAC), readiness checklist. Newer than the master doc §8; conflicts listed in `implementation-status.md`. Its route letters are the ones used in `campaign_route_mapping`. |
| Brand manual V1.0 (conceptual) | Annex A of the marketing master document; PDF original (not in repo) | es / en copy | Proposed — "subject to approval" | Voice, palette, type, allowed/forbidden language (§7.4), CTAs (§9.3), routes A–D (§9.2), formats (§8.5). |
| Design tokens | `02-marketing/marca/design-tokens.css` | CSS | Proposed | Forest #254538, Ivory #EDF0E7, Clay #BB8055, Sage #B9C4AD, Manrope / Inter. |
| Logos and icons | `02-marketing/marca/` (SVG/PNG) | — | Proposed | Vectorization and approval pending per brand roadmap. |
| Pedagogical approach | `04-operacion/pedagogia/03-enfoque-pedagogico.md` | es | Proposed | Session cycle, diagnostic class, A/B differentiation. Useful for educational content. |
| US education context | `04-operacion/pedagogia/04-contexto-educativo-eeuu.md` | es | Proposed | AP/SAT/ACT formats (verified 2026-12-17), time zones, school calendar, priority states still open. |
| Course syllabi | `04-operacion/pedagogia/temarios/` | es / en | Proposed (draft v1.0) | Confirms service scope: Chemistry, AP Chemistry, Physics, AP Physics 1/2/C (+ math toolkit). |
| Teaching materials | `04-operacion/materiales/` | en | Draft | Science Hooks are reusable for educational content once science review passes. |

## Facts the automation must treat as UNCONFIRMED

| Fact | Where it appears | Consequence |
|---|---|---|
| "College prep" scope (SAT/ACT, admissions, essays) | Marketing doc §3.2, §8.2 route B; Dallas pilot V1.1 routes A and B | Do not advertise any specific college-prep service. Copy must stay at the "get ready for what's next" level or be held. |
| Service breadth beyond chemistry/physics | Brief §1 ("high school tutoring") | **Resolved 2026-12-21:** phase 1 = chemistry and physics only (incl. AP); horizontal expansion to more subjects comes later. Public copy may only name chemistry and physics. |
| Prices, packages, guarantee | Handoff §2 | Never in public copy until confirmed; guarantee also needs legal review. |
| Landing page / CTA availability | Handoff §5 (Webflow landing unpublished, old brand) | Only CTAs backed by a live, working destination are allowed. As of 2026-12-21: landing in progress; the operator will announce when it is live. |
| Domain `learnwithforth.com` | Marketing doc §6 | Availability not verified. (Instagram `@learnwithforth` exists and is linked to the Forth Page: verified via the Meta MCP 2026-12-21.) |
| Testimonials | — | None exist. Never fabricate. |
| Pilot budget USD 100 | Marketing doc §8.1 | Tentative proposal, not an approved spending limit. |
| Scaling thresholds (CPL ≤ $25, close ≥ 30 %, CAC ≤ $200) | Handoff §3 | Internal estimate; marketing doc §8.3 says not to fix a CPL target without margin data. Use as *reference*, labeled proposed. |

## External references (verify before each use)

The implementation brief lives outside the repo: `Docs/Docs Contexto/Forth_Marketing_Automation_V1_Implementation.md` in the operator's local drive. Its reference links (Claude Code docs, Meta Ads MCP, GitHub Actions billing) are pointers only. The Meta Ads MCP was tested on 2026-12-21 (see `meta-connection-check.md` §D); the other links have not been tested.
