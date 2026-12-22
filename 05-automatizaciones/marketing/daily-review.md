# Procedure — Daily Marketing Review

Status: **built, not validated** · Schedule: proposed 8:00 AM America/Chicago, daily · `schedule_enabled: false` · Run manually until the acceptance tests in `implementation-status.md` pass and the operator approves activation.

## Preconditions (stop and write an error report if any fails)
1. `config.local.json` exists (copy of `config.example.json`) with `ad_account_id`, `data_source` and, for pacing, `approved_budget_usd` and `launch_date`. Missing values → affected sections say "unavailable".
2. `data_source` is `meta_connector_read_only` (verified in `meta-connection-check.md`) or `manual_aggregate_export` (file placed by the operator in `08-metricas/marketing/datos-agregados/`, aggregate columns only).
3. No personal data in the input. If found: stop, do not copy, tell the operator.

## Steps
1. Read `CLAUDE.md`, `source-map.md`, `config.local.json` (or the example), the latest 3 daily reports and the latest approved learnings.
2. Compute the Dallas run date (`TZ=America/Chicago date +%F`). Windows, all in the account's reporting timezone (note any difference from America/Chicago):
   - Yesterday
   - Last 7 complete days (ending yesterday)
   - Preceding comparable 7 days, when available
   - Launch-to-date (and month-to-date if useful)
3. Invoke `/forth-meta-ads` to retrieve aggregate metrics for the confirmed account only: spend, impressions, reach, frequency, link clicks, leads, messaging conversations, attribution setting, extraction timestamp. Save to `08-metricas/marketing/datos-agregados/<run-date>-daily.json`.
4. Build the calculator input (shape in `tools/kpi_calc.py` docstring) and run:
   `python3 -I 05-automatizaciones/marketing/tools/kpi_calc.py <input.json>`
5. Use `forth-marketing-analytics` to read flags, compare routes only if the naming map supports it and samples allow, and draft ≤ 3 recommendations, each with evidence, uncertainty, proposed action and required approval.
6. Write `08-metricas/marketing/diario/<run-date>.md` from `02-marketing/plantillas/daily-report.md`.

## Idempotency
- If `<run-date>.md` exists with status `draft`: overwrite it and note "regenerated <timestamp>".
- If it exists with status `approved`: never overwrite; write `<run-date>-r2.md` (next free number).
- One report per run date; no duplicates.

## Failure handling
Write `<run-date>.md` with `Report status: error`, the failing step, the error message (no credentials, no tokens) and "No metrics reported." Never fill in estimated or remembered numbers.

## Git
- Local commit only when the operator has asked for it. Push / PR only with explicit authorization, on a review branch (`reports/daily-<run-date>`). Never merge, never force-push.
- If push is unavailable, leave the local file and report the blocker.

## Never
Change campaigns, budgets, audiences or approved strategy; retrieve lead-level data; message customers; store tokens.
