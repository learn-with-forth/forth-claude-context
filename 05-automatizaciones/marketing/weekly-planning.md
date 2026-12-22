# Procedure — Weekly Marketing Planning

Status: **prepared, disabled** (`weekly_schedule_enabled: false`). Enable only after the daily review is validated and the operator approves. Proposed schedule: Monday 9:00 AM America/Chicago.

## Inputs
- Daily reports and aggregate datasets for the prior complete week (Mon–Sun).
- Team-supplied aggregate counts: qualified leads, diagnostic classes held, sales (counts only; ask the operator if missing — mark "unavailable", never zero).
- Production capacity for next week.
- Approved learnings in `02-marketing/aprendizajes/`.

## Steps
1. Run the calculator for prior week vs the week before (same attribution setting).
2. Use `forth-marketing-analytics` to fill `02-marketing/plantillas/weekly-report.md` → `08-metricas/marketing/semanal/YYYY-Www.md`, keeping funnel layers separate.
3. List data gaps explicitly.
4. Use `forth-marketing-strategy` to propose up to 3 tests, each with hypothesis, KPI, minimum sample, cost and approval owner.
5. Use `forth-content-planner` to write `02-marketing/contenido/calendario/YYYY-Www.md`, starting from the proposed pillars and adapting only with evidence.
6. Use `forth-copywriting` and `forth-brand-guardian` for copy; write creative briefs in `02-marketing/briefs-creativos/` when production is needed.
7. Everything is `draft` until the operator approves. No automatic publishing.
