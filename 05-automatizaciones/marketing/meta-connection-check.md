# Procedure — Meta Connection Check (operator authorization required)

Status: **not started** · Nothing in this file has been tested. Update the results table after each check.

## A. Operator checklist (done by a human in Meta Business Suite)
| Item | Status | Notes (non-sensitive only) |
|---|---|---|
| Business portfolio exists and is owned by Forth | unknown | |
| Facebook Page | unknown | |
| Instagram professional account linked | unknown | handle availability not verified |
| Ad account (ID, currency, timezone — prefer America/Chicago; do not recreate an existing account to change it) | unknown | |
| User roles assigned; two-factor authentication on for all admins | unknown | |
| Ad billing method set by the operator | unknown | Claude never touches billing |
| Pixel / dataset and website conversion tracking | unknown | separate task; needs the web team and a live landing |

Record only: ad account ID, business name, currency, timezone, attribution default. Never tokens, passwords or card data.

## B. Connector options (verify current official docs before choosing)
1. **Official Meta Ads connector / MCP** — check https://business-auth.facebook.com/business/tools/ads-mcp-server and Claude's connector directory. A previously proposed endpoint, `https://mcp.facebook.com/ads`, is *unverified*. Confirm: who publishes it, OAuth scopes, whether a read-only mode exists, cost (must be USD 0).
   - claude.ai: Settings → Connectors → add/enable, complete OAuth interactively, restrict to Forth's assets and read tools.
   - Claude Code local: see https://code.claude.com/docs/en/mcp. A web connector may not appear locally. Never put tokens in `.mcp.json` or in the repo.
2. **Custom Marketing API app** — only if (1) is unavailable and the operator approves. Needs app configuration, `ads_read` only, asset assignment, token lifecycle and possibly app review. Do not request `ads_management`, `leads_retrieval` or publishing permissions in V1. Document the blocker instead of silently creating an app.
3. **Fallback: manual aggregate export** — operator exports a campaign/ad-level report (no lead data) from Ads Manager as CSV/XLSX into `08-metricas/marketing/datos-agregados/` (raw files are git-ignored under `raw/`). Always available, zero cost.

**Rule:** if read-only cannot be enforced by real permissions (not just prompts), use option 3.

## C. Connection test (read-only; never test safety with a write)
1. List accessible ad accounts → operator confirms the correct one.
2. Retrieve account currency and timezone.
3. List campaigns (empty list = success with no campaigns, not a failure).
4. Retrieve aggregate metrics for the last 7 complete days.
5. List the connector's tools and record which are read and which are write. If write tools are exposed, record it and decide with the operator whether the connector can be scoped down; otherwise fall back to option 3.

## D. Results
| Date | Option | Step | Result | Read tools working | Unavailable | Write tools exposed? | Notes |
|---|---|---|---|---|---|---|---|
