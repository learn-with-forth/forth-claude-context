# Procedure — Monthly Marketing Intelligence

Status: **prepared, disabled** (`monthly_schedule_enabled: false`). First run only after the first 30 launch days and with operator approval.

## Inputs
- All daily/weekly reports and aggregate datasets of the period.
- Team-supplied aggregate counts of qualified leads and sales (and revenue if the operator shares it, aggregate only).

## Steps
1. Compute spend, Meta leads, conversations, qualified leads, sales, cost per qualified lead and customer acquisition cost with the calculator (extend the input with team counts; division rules are the same: zero or missing → N/A).
2. Label every metric as Meta-attributed or actual.
3. Summarize experiments with sample adequacy and confidence. Do not extrapolate the pilot into a forecast.
4. Compare with the proposed internal references (handoff §3: CPL ≤ $25, diagnostic→purchase ≥ 30 %, CAC ≤ $200) labeled as proposed, not as targets.
5. Write proposed learnings with `02-marketing/plantillas/learning.md` (status `proposed`). Only the operator moves a learning to `approved`.
6. Fill `02-marketing/plantillas/monthly-report.md` → `08-metricas/marketing/mensual/YYYY-MM.md` with ≤ 3 next-month proposals.
