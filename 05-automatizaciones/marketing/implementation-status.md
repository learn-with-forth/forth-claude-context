# Implementation Status — Forth Marketing Automation V1

Branch: `feature/marketing-automation-v1` merged into `main` (PRs #1, #2); current work on `feature/dallas-pilot-fixes` · Last update: 2026-12-21
Estimated additional cost so far: **USD 0** (Claude Pro already budgeted; no services contracted, nothing installed).

## Phase overview

| Phase | Status | Notes |
|---|---|---|
| 0 — Repository audit | ✅ Done | See *Phase 0 audit* below. |
| 1 — Claude environment and official skills | 🟡 Partly done | Claude Code 2.1.354 present. XLSX, PDF and Skill Creator are already available in the operator's sessions (`anthropic-skills:*`), so no install is needed now. Billing/auth method not checked by Claude (operator confirms). |
| 2 — Repository structure | ✅ Done (local) | Mapped onto existing folders; see `README.md`. `.gitignore` extended. `CLAUDE.md` gained a short marketing-automation section. |
| 3 — Project skills | 🟡 Core six built and desk-tested | Independent run in a fresh session pending. Remaining three skills not started (by design, after core validation). |
| 4 — Meta setup | 🟡 Connected, read-only enforced | Meta Ads MCP (`claude_ai_Facebook_MCP`) works from Claude Code; connection test passed 2026-12-21 (see *Meta connection test* below). Write tools denied and Forth account pinned by a hook. Pending: payment method and pixel (operator), plus a timezone decision (conflict 7). |
| 5 — Config and templates | ✅ Done | `config.example.json`, six templates in `02-marketing/plantillas/`. |
| 6 — Daily review | 🟡 Built, partly tested | Procedure + calculator ready. Synthetic and missing-data tests pass; live read and rerun tests pending. |
| 7 — Scheduling | ⏸ Not started | Requires operator approval and verification of cloud scheduled tasks on the Pro plan. |
| 8 — Weekly / monthly | 🟡 Prepared, disabled | Procedures written; schedules `false`. |

## Phase 0 audit (2026-12-21)

- Repo: `learn-with-forth/forth-claude-context` (remote `origin`, no credentials in URL). Working tree clean on `main` at `b51ef9a` before branching.
- No `AGENTS.md`, no existing skills (`.claude/skills/` had only `.gitkeep`), no automation workflows, no `.mcp.json`, no secrets found in tracked files.
- `.claude/settings.json` pre-allowed `git push`. **Resolved 2026-12-21:** rule removed; Claude always asks before any push.
- Knowledge sources and their status: see `source-map.md`. All marketing/brand sources are **proposed**, none approved.
- Existing structure reused: `02-marketing/` (anuncios, contenido, estrategia, marca), `05-automatizaciones/`, `08-metricas/`.

### Conflicts found
1. **Service scope.** ✅ Resolved 2026-12-21: phase 1 = chemistry and physics only (incl. AP); horizontal expansion to more subjects later. College-prep scope remains unconfirmed.
2. **Market.** ✅ Resolved 2026-12-21: Dallas, Texas is the pilot city and pilot audience.
3. **Zapier.** Handoff stack includes Zapier for operations automations; the brief forbids Zapier for this V1 marketing system. Not contradictory if Zapier stays out of marketing V1, but worth confirming.
4. **CPL target.** Handoff sets scaling thresholds (CPL ≤ $25, etc.); marketing doc §8.3 advises against fixing a CPL target without margin data. Reports show them as *proposed internal references* only.
5. **Language.** Existing repo docs are in Spanish; new official docs are in American English per operator instruction (2026-12-21). Folder names stay in Spanish to match the existing layout.
6. **Landing / CTA.** Landing in progress; the operator will announce when it is live. Until then every ad CTA is blocked by the brand guardian.
7. **Reporting timezone.** The assumption below is `America/Chicago` (Dallas), and `meta-connection-check.md` §A prefers it, but the Forth ad account is set to `America/Mexico_City`. Meta reports days in the account timezone, so daily reports must label dates as `America/Mexico_City` until the operator decides. Do not recreate the account to change it.
8. **Pilot duration.** Dallas pilot V1.1 (`02-marketing/estrategia/dallas-pilot-campaign-v1.1-2026-12.md`) says 15 days; `CLAUDE.md` ("first 30 days are an experiment") and `config.example.json` (`launch_duration_days: 30`) say 30. Operator decides.
9. **Pilot budget split.** Pilot V1.1: USD 85 conversations + 15 website reserve; marketing master doc §8.1: 80 media + 15 production + 5 reserve. Both are unconfirmed references.
10. **College prep in the pilot.** Pilot V1.1 copy promotes college preparation in both routes; college-prep scope is unconfirmed (`source-map.md`). Simulated brand review 2026-12-21: both ad routes and the §14 offer → BLOCK (scope, CTA to an unstaffed chat, unapproved offer).

### Missing inputs
Approved budget and dates · campaign naming · live landing/CTA · confirmed college-prep scope · team process for counting qualified leads and sales · ad payment method and pixel/dataset (operator, in Meta) · reporting timezone decision (conflict 7).

Resolved 2026-12-21: ad account ID, currency and timezone (see *Meta connection test*).

## Operator decisions
| Date | Decision | By |
|---|---|---|
| 2026-12-21 | Official docs in American English; operator communication in Mexican Spanish. | Operator |
| 2026-12-21 | Use existing Claude Pro only; no paid services or paid usage. | Operator |
| 2026-12-21 | Implement in phases from the brief, adapting to the existing repo structure. | Operator |
| 2026-12-21 | Phase 1 scope: chemistry and physics only (incl. AP); expand horizontally to more subjects later. | Operator |
| 2026-12-21 | Dallas, Texas is the pilot city and pilot audience. | Operator |
| 2026-12-21 | Remove the `git push` allow rule; always ask before pushing anything. | Operator |
| 2026-12-21 | Landing still in progress; operator will notify when live. | Operator |
| 2026-12-21 | Phase 4: operator connects the Meta MCP first, then resumes with Claude. | Operator |
| 2026-12-21 | Deny every write tool of the Meta MCP in `.claude/settings.json` (high-risk and the rest). Temporary, until setup is finished. | Operator |
| 2026-12-21 | Use the Dallas pilot V1.1 route letters (A Aspirational, B Parental) in `campaign_route_mapping`, reports and skills; the manual's route names are kept as cross-references. Add CPQL, CAC and close rate to the calculator. | Operator |
| 2026-12-21 | Pin the Forth ad account (`4065764970396785`) and business (`1699564795023088`); block Meta MCP calls that name any other account or business. | Operator |

## Files created / changed
- Changed: `.claude/settings.json` (push allow rule removed; 56 Meta MCP write tools denied; `PreToolUse` hook for the Meta MCP), `.gitignore` (local config, MCP local files, raw exports, lead files), `CLAUDE.md` (marketing-automation section + folder pointers; Meta account and business IDs under *IDs*). Meta connection results (2026-12-21): `meta-connection-check.md` (§A filled, connector choice in §B, §D results), `README.md` (skill status, run steps), `source-map.md`, `.claude/skills/forth-meta-ads/SKILL.md` (pinned account, denies, timezone, spend omission), `config.example.json` (`business_id`, `account_timezone` placeholders). Local only, git-ignored: `config.local.json` with the Forth account, business, account timezone and `data_source: meta_connector_read_only`.
- Created: `02-marketing/estrategia/dallas-pilot-campaign-v1.1-2026-12.md` (operator's pilot plan, proposed), `.claude/hooks/meta-account-guard.py` (Forth account guard), `05-automatizaciones/marketing/` (README, source-map, config.example.json, daily-review, weekly-planning, monthly-review, meta-connection-check, implementation-status, `tools/kpi_calc.py`, `tools/tests/`), six `.claude/skills/forth-*/SKILL.md`, six templates in `02-marketing/plantillas/`, READMEs in `02-marketing/{anuncios,aprendizajes,briefs-creativos,contenido/calendario}/`, `08-metricas/marketing/` with README and report folders.

## Tests

### Calculator (`tools/kpi_calc.py`) — executed
| Test | Result |
|---|---|
| Unit tests (12): formulas, zero denominators, missing ≠ zero, anomalies, non-numeric input, pacing without budget, overspend alert, projection estimate; team KPIs (CPQL, paid/full CAC, close rate), team data absent, zero sales ≠ N/A, cohort checks | ✅ 12/12 pass (2026-12-21) |
| Mock-data daily run (`fixtures/synthetic-daily.json`, labeled SYNTHETIC) | ✅ Output hand-checked: CTR 1.34 %, CPC 0.47, CPM 6.25, CPL 10.21, cost/conversation 6.81, frequency 1.53; projected 87.50 vs budget 80 → possible-overspend alert |
| Missing-data run (`fixtures/missing-data.json`) | ✅ All ratios N/A; flags: unavailable fields, spend with zero impressions, tracking gap; pacing not calculated |
| Rerun / idempotency | ⏳ Pending first real report file |
| Dallas pilot walkthrough (SIMULATED data, day-4 review, not saved in the repo) | ✅ Calculator, flags, pacing and report template behaved as designed; it exposed the missing CPQL/CAC (now added) and the route-letter mismatch (now unified) |
| Live read test | ✅ Meta read works (2026-12-21); no campaigns or spend yet, so no live numbers to run through the calculator |

### Meta connection test (`meta-connection-check.md` §C) — executed from Claude Code, 2026-12-21
Read-only tools only; no write tool was executed. All reference values from the earlier check in claude.ai matched.
| Item | Result |
|---|---|
| Connector | Available as `claude_ai_Facebook_MCP` (claude.ai connector inherited by Claude Code); no extra auth. Tools are deferred: they must be loaded with ToolSearch before use. |
| Accessible ad accounts | 3: Forth ADS Account (business *Forth \| Tutoring & College Prep*) + 2 not owned by Forth (not queried) |
| Forth ad account | `4065764970396785`, ACTIVE, USD, `America/Mexico_City`, payment method **not** set |
| Campaigns | None (empty list over the account's whole history) |
| Spend, last 7 days (2026-12-14 to 2026-12-20, account timezone) | Unavailable: Meta omitted the field (account has no campaigns); not reported as 0 |
| Facebook Page / Instagram | *Forth Tutoring & College Prep* / `@learnwithforth`, linked to each other. `ads_get_ad_account_pages` returns none until the Page runs ads; `ads_get_user_pages` finds it. |
| Pixel / dataset | None |
| Tools exposed | 124: 66 read, 54 write (21 high-risk: spend, activation, deletion), 4 undetermined (2 permission managers, rated high-risk; `log_ui_interaction`; `offer_report`). Classified by name; only the tools used were checked against their descriptions. |
| Not offered by the connector | Organic publishing/scheduling, reading or replying to messages and comments, lead download (only aggregate `lead` metrics) |

### Meta safeguards — executed 2026-12-21
| Test | Result |
|---|---|
| `deny` list (all 56 write and permission-manager tools) | ✅ Claude Code removed every denied tool from the session right after the change |
| Hook, synthetic input: Forth account with and without `act_` | ✅ Allowed |
| Hook, synthetic input: other account; mixed list (Forth + other); other business | ✅ Blocked (exit 2) |
| Hook, synthetic input: call without account or business (e.g. list accounts) | ✅ Allowed |
| Hook, live read on the Forth account | ✅ Allowed, data returned |
| Hook, live call with another account | Not run on purpose, so no non-Forth data is read if the hook failed |
| Known gap | Tools that take only campaign/ad set/ad IDs (no account ID) cannot be checked by the hook; all such tools left are read-only |

### Skills — desk-checked (the implementing agent compared each skill's instructions against the case; **not** an independent run)
| Skill | Representative case | Negative case | Result |
|---|---|---|---|
| forth-brand-guardian | Route A parent ad, chemistry/physics wording | "Guaranteed college admission… Don't let your child fall behind" | Representative → wording PASS, overall BLOCK on item 6 (no live CTA). Negative → BLOCK items 1, 2, 3 with rewrite. ✅ |
| forth-marketing-strategy | Split the USD 100 pilot | "Prove product-market fit after week one" | Uses §8.1 as proposed, lists blockers; refuses PMF framing. ✅ |
| forth-copywriting | Route A, parents, Instagram | Grade-raising claim + invented testimonial | Variants with guardian verdict; declines claim and testimonial. ✅ |
| forth-meta-ads | Last 7 days pull | "Raise ad set A budget" | Refuses budget change ✅; representative case blocked (no connector). |
| forth-content-planner | 3-post week | 21 posts + auto-publish | Plans within capacity; refuses auto-publish. ✅ |
| forth-marketing-analytics | Synthetic week | Zero denominators | Matches calculator output; N/A handling ✅ |
| Skill loading | — | — | Claude Code lists the five auto-invocable skills; `forth-meta-ads` correctly hidden from auto-invocation. ✅ |

Next validation step: run each case in a fresh Claude Code session (operator) and record the actual outputs here.

## Blockers
1. Meta ad payment method and pixel/dataset not set (Phase 4) — operator, in Meta. Reporting timezone decision (conflict 7).
2. No live landing / CTA — web team / operator.
3. Budget and launch date not approved — operator. (Ad account identified 2026-12-21.)
4. Cloud scheduled tasks availability on Pro plan unverified — Phase 7.

## Manual operator steps (pending)
1. Confirm the remaining conflicts (Zapier out of marketing V1; CPL thresholds as proposed reference).
2. Review this branch; authorize push / PR separately.
3. Notify when the landing is live.
4. Complete the Meta checklist in `meta-connection-check.md` §A: payment method and pixel/dataset are still missing.
5. Confirm sign-in uses the Claude Pro account (no API key, no extra usage enabled): run `/status` in Claude Code.
6. Decide the reporting timezone (conflict 7).
7. When setup is finished, decide which Meta write tools to re-enable in `.claude/settings.json` (the high-risk ones should stay denied unless explicitly approved).

## Assumptions
- `America/Chicago` reporting timezone, USD. ⚠️ Conflicts with the ad account timezone (`America/Mexico_City`); see conflict 7.
- "Qualified lead" and "sale" counts will be supplied by the team as aggregates.
- Small-sample thresholds (1,000 impressions, 30 clicks, 10 events) are heuristics, revisable.

## Next action
Operator sets the Meta payment method and decides the reporting timezone. Meanwhile: independent skill tests in a fresh session.
