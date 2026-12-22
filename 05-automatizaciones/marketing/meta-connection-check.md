# Procedure — Meta Connection Check (operator authorization required)

Status: **connected, read-only enforced** (2026-12-21) · Option 1 (official Meta Ads MCP) tested from claude.ai and from Claude Code; results in §D. Update the results table after each check.

## A. Operator checklist (done by a human in Meta Business Suite)
| Item | Status | Notes (non-sensitive only) |
|---|---|---|
| Business portfolio exists and is owned by Forth | ✅ done | *Forth \| Tutoring & College Prep*, business ID `1699564795023088` (seen by the MCP 2026-12-21) |
| Facebook Page | ✅ done | *Forth Tutoring & College Prep*, available for ads (`ads_get_user_pages`). Not yet linked to the ad account because it has never run ads from it. |
| Instagram professional account linked | ✅ done | `@learnwithforth`, linked to the Forth Page and usable by the ad account (`ads_get_ig_accounts`) |
| Ad account (ID, currency, timezone — prefer America/Chicago; do not recreate an existing account to change it) | ✅ done, timezone open | *Forth ADS Account* `4065764970396785`, ACTIVE, USD, **America/Mexico_City** (not America/Chicago: see conflict 7 in `implementation-status.md`). Attribution default unavailable until a campaign exists. |
| User roles assigned; two-factor authentication on for all admins | unknown | Not checked by Claude (would list people); operator confirms in Business Suite |
| Ad billing method set by the operator | ❌ missing | `has_payment_method: false` (2026-12-21). Claude never touches billing |
| Pixel / dataset and website conversion tracking | ❌ missing | No dataset on the account (2026-12-21); separate task; needs the web team and a live landing |

Record only: ad account ID, business name, currency, timezone, attribution default. Never tokens, passwords or card data.

## B. Connector options (verify current official docs before choosing)
1. **Official Meta Ads connector / MCP** — check https://business-auth.facebook.com/business/tools/ads-mcp-server and Claude's connector directory. A previously proposed endpoint, `https://mcp.facebook.com/ads`, is *unverified*. Confirm: who publishes it, OAuth scopes, whether a read-only mode exists, cost (must be USD 0).
   - claude.ai: Settings → Connectors → add/enable, complete OAuth interactively, restrict to Forth's assets and read tools.
   - Claude Code local: see https://code.claude.com/docs/en/mcp. A web connector may not appear locally. Never put tokens in `.mcp.json` or in the repo.
2. **Custom Marketing API app** — only if (1) is unavailable and the operator approves. Needs app configuration, `ads_read` only, asset assignment, token lifecycle and possibly app review. Do not request `ads_management`, `leads_retrieval` or publishing permissions in V1. Document the blocker instead of silently creating an app.
3. **Fallback: manual aggregate export** — operator exports a campaign/ad-level report (no lead data) from Ads Manager as CSV/XLSX into `08-metricas/marketing/datos-agregados/` (raw files are git-ignored under `raw/`). Always available, zero cost.

**Rule:** if read-only cannot be enforced by real permissions (not just prompts), use option 3.

**Chosen 2026-12-21: option 1**, the official Meta Ads MCP as a claude.ai connector, which Claude Code inherits as `claude_ai_Facebook_MCP` (no `.mcp.json`, no token in the repo). The connector exposes write tools, so read-only is enforced in Claude Code by real permissions, not prompts: every write tool is in `deny` in `.claude/settings.json`, and the `PreToolUse` hook `.claude/hooks/meta-account-guard.py` blocks any call naming an ad account or business other than Forth's. These controls apply to Claude Code only; in claude.ai the same tools stay exposed, so Meta work should run from Claude Code.

## C. Connection test (read-only; never test safety with a write)
1. List accessible ad accounts → operator confirms the correct one.
2. Retrieve account currency and timezone.
3. List campaigns (empty list = success with no campaigns, not a failure).
4. Retrieve aggregate metrics for the last 7 complete days.
5. List the connector's tools and record which are read and which are write. If write tools are exposed, record it and decide with the operator whether the connector can be scoped down; otherwise fall back to option 3.

## D. Results
| Date | Option | Step | Result | Read tools working | Unavailable | Write tools exposed? | Notes |
|---|---|---|---|---|---|---|---|
| 2026-12-21 | 1 (claude.ai) | 1–5 | ✅ Pass | — | — | Yes | First check, run by the operator from claude.ai. Reference values below come from it. |
| 2026-12-21 | 1 (Claude Code) | 1. Ad accounts | ✅ Pass | `ads_get_ad_accounts` | — | — | 3 accounts: Forth ADS Account + 2 not owned by Forth (not queried). Forth account confirmed by name and business. |
| 2026-12-21 | 1 (Claude Code) | 2. Currency / timezone | ✅ Pass | `ads_get_ad_accounts`, `ads_get_ad_entities` (account level) | — | — | USD · America/Mexico_City · status ACTIVE · no payment method |
| 2026-12-21 | 1 (Claude Code) | 3. Campaigns | ✅ Pass (empty) | `ads_get_ad_entities` (campaign level, whole history) | — | — | No campaigns: success with no data, not a failure |
| 2026-12-21 | 1 (Claude Code) | 4. Last 7 complete days | ⚠️ Unavailable | `ads_get_ad_entities` (`last_7d` and 2026-12-14 to 2026-12-20) | `amount_spent` omitted by Meta | — | Recorded as unavailable, not 0 (no campaigns, no payment method) |
| 2026-12-21 | 1 (Claude Code) | Assets | ✅ Pass | `ads_get_user_pages`, `ads_get_ig_accounts`, `ads_get_datasets`, `ads_get_ad_account_pages` | — | — | Page and Instagram found; no dataset; `ads_get_ad_account_pages` empty until the Page runs ads |
| 2026-12-21 | 1 (Claude Code) | 5. Tool inventory | ✅ Recorded | — | — | **Yes: 54 write + 2 permission managers** | 124 tools: 66 read, 54 write (21 high-risk), 4 undetermined. All 56 write/permission tools denied in `.claude/settings.json`; account guard hook added and tested. Classified by name; descriptions checked only for the tools used. |

**Not offered by the connector** (by tool names, 2026-12-21): organic publishing or scheduling, reading or replying to messages and comments, lead download (only aggregate `lead` metrics). Use other channels for those; lead data stays out of V1.

**Verified read tools** (used successfully on the Forth account): `ads_get_ad_accounts`, `ads_get_ad_entities`, `ads_get_user_pages`, `ads_get_ig_accounts`, `ads_get_datasets`, `ads_get_ad_account_pages`. Tools are deferred in Claude Code: load them with ToolSearch first.
