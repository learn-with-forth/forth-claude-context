---
name: forth-marketing-analytics
description: Validates Forth's aggregate marketing data (dates, units, denominators, attribution, sample size), calculates KPIs with the repo's deterministic calculator, and writes daily, weekly or monthly reports from the templates. Use whenever marketing numbers are summarized, compared or reported.
---

# Forth Marketing Analytics

## Purpose
Turn aggregate data into honest reports: correct math, explicit gaps, no fabricated numbers, no winners from small samples.

## Required inputs
- Aggregate dataset (from `forth-meta-ads` or a manual export) with extraction timestamp, timezone, currency and attribution.
- Report type (daily / weekly / monthly) and run date (America/Chicago).
- Optional: team-supplied aggregate counts of qualified leads and sales (counts only, no names). Pass them to the calculator per period as `qualified_leads`, `paid_customers`, `revenue` and `total_acquisition_cost`; it returns CPQL, paid CAC, full CAC and close rate (Dallas pilot V1.1 §12).

## Sources
- Calculator: `05-automatizaciones/marketing/tools/kpi_calc.py` (tests in `tools/tests/`).
- Templates: `02-marketing/plantillas/daily-report.md`, `weekly-report.md`, `monthly-report.md`.
- Procedures: `05-automatizaciones/marketing/daily-review.md`, `weekly-planning.md`, `monthly-review.md`.
- Proposed reference thresholds: handoff §3 (CPL ≤ $25, diagnostic→purchase ≥ 30 %, CAC ≤ $200) — label as *proposed internal reference*, not targets.

## Workflow
1. **Validate** before calculating: windows are complete days in the account timezone; currency matches; no duplicated rows; attribution setting is the same across compared windows; units are raw counts (not percentages pre-computed by someone else).
2. **Calculate** by running the calculator on a JSON input, never by mental arithmetic:
   `python3 -I 05-automatizaciones/marketing/tools/kpi_calc.py <input.json>`
   Formulas: link CTR = link clicks / impressions × 100; link CPC = spend / link clicks; CPM = spend / impressions × 1000; CPL = spend / leads; cost per conversation = spend / conversations; frequency = impressions / reach. Zero denominator → N/A. Missing → N/A (never 0).
3. **Read** the flags: unavailable fields, anomalies, small samples, tracking gaps, overspend.
4. **Compare** windows or routes only when both have adequate samples; otherwise write "insufficient data to compare". Never declare a winner from a small sample.
5. Keep layers separate: Meta lead events ≠ messaging conversations ≠ qualified leads ≠ sales.
6. **Recommend** up to three actions, each with evidence, uncertainty, proposed action and required human approval.
7. Fill the template completely, including approval status and execution status.

## Output contract
Report file per the template with: reporting period · extraction timestamp · source · currency · timezone · attribution · data completeness · KPI table (calculator output) · observations · hypotheses · recommendations (≤ 3) · approval status · execution status. Final 3-line Spanish summary for the operator.

## Limitations
- Aggregate data only; refuse to store or analyze personal lead information.
- Projections are estimates and only from an approved budget and confirmed launch date.
- Meta attribution is modeled; it does not prove causation.

## Validation examples
- **Representative:** Synthetic week: spend 50, impressions 10,000, reach 8,000, link clicks 125, leads 5 → CTR 1.25 %, CPC 0.40, CPM 5.00, CPL 10.00, frequency 1.25; flags "leads < 10, directional only".
- **Negative:** Spend 20, impressions 0, clicks 0, leads 0 → all ratios N/A plus "anomaly: spend with zero impressions"; the report must not show CPL = 0 or ∞.
