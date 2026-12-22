# Forth Marketing Automation V1

A read-only, zero-extra-cost marketing operating system that runs inside this repository with Claude Code on the existing Claude Pro subscription. It reads aggregate Meta (Facebook/Instagram) results, writes honest reports, and drafts strategy, copy and content for human approval. It never publishes, spends, edits campaigns or touches personal data.

Status and progress: [`implementation-status.md`](implementation-status.md).

## Layout (mapped onto the existing repo, nothing duplicated)

| Brief's logical path | Actual path in this repo |
|---|---|
| `automations/` | `05-automatizaciones/marketing/` (this folder) |
| `automations/source-map.md` | [`source-map.md`](source-map.md) |
| `automations/config.example.json` | [`config.example.json`](config.example.json) → copy to `config.local.json` (git-ignored) |
| `automations/daily-review.md` | [`daily-review.md`](daily-review.md) |
| `automations/weekly-planning.md` | [`weekly-planning.md`](weekly-planning.md) |
| `automations/monthly-review.md` | [`monthly-review.md`](monthly-review.md) |
| `automations/meta-connection-check.md` | [`meta-connection-check.md`](meta-connection-check.md) |
| — (added) | [`tools/kpi_calc.py`](tools/kpi_calc.py): deterministic KPI calculator + tests |
| `marketing/campaigns/` | `02-marketing/anuncios/` |
| `marketing/content-calendar/` | `02-marketing/contenido/calendario/` |
| `marketing/creative-briefs/` | `02-marketing/briefs-creativos/` |
| `marketing/learnings/` | `02-marketing/aprendizajes/` |
| `marketing/templates/` | `02-marketing/plantillas/` |
| `marketing/reports/{daily,weekly,monthly}/` | `08-metricas/marketing/{diario,semanal,mensual}/` |
| `marketing/data/aggregate/` | `08-metricas/marketing/datos-agregados/` |
| Brand, audience, strategy sources | See [`source-map.md`](source-map.md) |
| `.claude/skills/forth-*` | `.claude/skills/forth-*` (project-level only, per `CLAUDE.md`) |

## Skills

| Skill | Invocation | Status |
|---|---|---|
| `forth-marketing-strategy` | auto or `/forth-marketing-strategy` | built, desk-tested |
| `forth-brand-guardian` | auto or `/forth-brand-guardian` | built, desk-tested |
| `forth-copywriting` | auto or `/forth-copywriting` | built, desk-tested |
| `forth-meta-ads` | explicit only: `/forth-meta-ads` | built; connector verified read-only 2026-12-21 (no campaigns yet, so no metrics pulled) |
| `forth-content-planner` | auto or `/forth-content-planner` | built, desk-tested |
| `forth-marketing-analytics` | auto or `/forth-marketing-analytics` | built; calculator unit-tested |
| `forth-creative-brief`, `forth-competitor-research`, `forth-lead-conversion` | — | planned after core validation |

## How to run the daily review manually

1. `cp 05-automatizaciones/marketing/config.example.json 05-automatizaciones/marketing/config.local.json` and fill in non-sensitive values.
2. Either use the verified read-only Meta connector (`claude_ai_Facebook_MCP`, Forth account only; see `meta-connection-check.md`) or place an aggregate Ads Manager export in `08-metricas/marketing/datos-agregados/raw/`.
3. In Claude Code at the repo root: *"Run the daily marketing review following 05-automatizaciones/marketing/daily-review.md."*
4. Review the report in `08-metricas/marketing/diario/` and mark it approved or not.

Run the calculator tests any time:
`python3 -I -m unittest discover -s 05-automatizaciones/marketing/tools/tests`

## Guardrails (summary)
- Meta: read-only through real permissions; otherwise manual aggregate exports.
- No paid services (no API credits, n8n Cloud, Zapier, Make, paid MCP, paid hosting) in V1.
- No tokens, credentials, personal lead data or student records in the repo, reports or logs.
- Missing data is "unavailable", never zero; no winners from small samples.
- Every public text passes `forth-brand-guardian`; every action needs human approval.
- Schedules stay disabled until the operator approves activation.
