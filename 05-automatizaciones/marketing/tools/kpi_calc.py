#!/usr/bin/env python3
"""Deterministic KPI calculator for Forth marketing reports.

Reads aggregate (never lead-level) metrics as JSON and prints derived KPIs,
data-quality flags and, when an approved budget exists, pacing estimates.

Rules implemented (see 05-automatizaciones/marketing/daily-review.md):
- Missing input (null / absent) stays unavailable ("N/A"); it is never zero.
- A zero denominator yields "N/A", not 0 or infinity.
- Budget pacing is computed only from an approved budget AND a confirmed
  launch date, using completed days only, and is labeled as an estimate.
- Small samples are flagged; the tool never declares a winner.

Usage:
    python3 -I kpi_calc.py input.json            # markdown output
    python3 -I kpi_calc.py input.json --json     # JSON output

Input shape:
{
  "currency": "USD",
  "timezone": "America/Chicago",
  "approved_budget_usd": null,
  "launch_date": null,            # YYYY-MM-DD
  # Pacing uses the period whose label starts with "Launch" (e.g. "Launch-to-date").
  "run_date": "2026-12-21",       # YYYY-MM-DD, Dallas date of the run
  "launch_duration_days": 30,
  "periods": [
    {"label": "Yesterday", "start": "2026-12-20", "end": "2026-12-20",
     "spend": 9.5, "impressions": 1200, "reach": 900, "link_clicks": 14,
     "leads": 1, "conversations": null,
     # Optional team-supplied aggregates (from the restricted lead tracker,
     # never lead-level rows). Absent = not supplied, shown as N/A.
     "qualified_leads": null, "paid_customers": null, "revenue": null,
     "total_acquisition_cost": null}
  ]
}

Team-supplied KPIs (campaign doc V1.1 §12):
- CPQL = spend / qualified_leads
- Paid CAC = spend / paid_customers
- Full CAC = total_acquisition_cost / paid_customers
- Close rate (%) = paid_customers / qualified_leads * 100 (same cohort)
"""
from __future__ import annotations

import json
import sys
from datetime import date

NA = "N/A"

# Heuristic thresholds for "too small to compare". They are conservative
# rules of thumb, not statistical tests.
MIN_IMPRESSIONS_FOR_CTR = 1000
MIN_CLICKS_FOR_CPC = 30
MIN_EVENTS_FOR_COST_PER = 10

BASE_FIELDS = ("spend", "impressions", "reach", "link_clicks", "leads", "conversations")
# Supplied by the team as aggregates, not by Meta.
TEAM_FIELDS = ("qualified_leads", "paid_customers", "revenue", "total_acquisition_cost")


def _num(value):
    if value is None:
        return None
    if isinstance(value, bool) or not isinstance(value, (int, float)):
        raise ValueError(f"non-numeric metric value: {value!r}")
    return value


def ratio(numerator, denominator, scale=1.0):
    if numerator is None or denominator is None:
        return NA
    if denominator == 0:
        return NA
    return round(numerator / denominator * scale, 4)


def derive(period: dict) -> dict:
    p = {k: _num(period.get(k)) for k in BASE_FIELDS}
    t = {k: _num(period.get(k)) for k in TEAM_FIELDS}
    out = {
        "label": period.get("label"),
        "start": period.get("start"),
        "end": period.get("end"),
        **{k: (NA if v is None else v) for k, v in p.items()},
        "frequency": ratio(p["impressions"], p["reach"]),
        "link_ctr_pct": ratio(p["link_clicks"], p["impressions"], 100),
        "link_cpc": ratio(p["spend"], p["link_clicks"]),
        "cpm": ratio(p["spend"], p["impressions"], 1000),
        "cpl": ratio(p["spend"], p["leads"]),
        "cost_per_conversation": ratio(p["spend"], p["conversations"]),
        **{k: (NA if v is None else v) for k, v in t.items()},
        "cpql": ratio(p["spend"], t["qualified_leads"]),
        "paid_cac": ratio(p["spend"], t["paid_customers"]),
        "full_cac": ratio(t["total_acquisition_cost"], t["paid_customers"]),
        "close_rate_pct": ratio(t["paid_customers"], t["qualified_leads"], 100),
    }
    out["flags"] = quality_flags(p) + team_flags(p, t)
    return out


def team_flags(p: dict, t: dict) -> list[str]:
    flags = []
    if all(v is None for v in t.values()):
        return ["team data not supplied: qualified leads, paid customers, revenue; CPQL and CAC unavailable"]
    missing = [k for k, v in t.items() if v is None]
    if missing:
        flags.append("team data unavailable: " + ", ".join(missing))
    for k, v in t.items():
        if v is not None and v < 0:
            flags.append(f"anomaly: negative {k}")
    q, paid = t["qualified_leads"], t["paid_customers"]
    contacts = [v for v in (p["leads"], p["conversations"]) if v is not None]
    if q is not None and contacts and q > sum(contacts):
        flags.append("check: qualified leads exceed Meta leads + conversations (other channels or cohort mismatch?)")
    if q is not None and paid is not None and paid > q:
        flags.append("check: paid customers exceed qualified leads (cohort mismatch?)")
    if q is not None and q < MIN_EVENTS_FOR_COST_PER:
        flags.append(f"small sample: qualified leads < {MIN_EVENTS_FOR_COST_PER}; CPQL and close rate are directional only")
    if paid is not None and paid < MIN_EVENTS_FOR_COST_PER:
        flags.append(f"small sample: paid customers < {MIN_EVENTS_FOR_COST_PER}; CAC is directional only")
    return flags


def quality_flags(p: dict) -> list[str]:
    flags = []
    missing = [k for k, v in p.items() if v is None]
    if missing:
        flags.append("unavailable: " + ", ".join(missing))
    for k, v in p.items():
        if v is not None and v < 0:
            flags.append(f"anomaly: negative {k}")
    imp, reach, clicks = p["impressions"], p["reach"], p["link_clicks"]
    if imp is not None and reach is not None and reach > imp:
        flags.append("anomaly: reach exceeds impressions")
    if imp is not None and clicks is not None and clicks > imp:
        flags.append("anomaly: link clicks exceed impressions")
    if p["spend"] and imp == 0:
        flags.append("anomaly: spend with zero impressions")
    if p["spend"] and p["leads"] is None and p["conversations"] is None:
        flags.append("tracking: spend recorded but no lead or conversation metric available")
    if imp is not None and imp < MIN_IMPRESSIONS_FOR_CTR:
        flags.append(f"small sample: impressions < {MIN_IMPRESSIONS_FOR_CTR}; CTR/CPM are directional only")
    if clicks is not None and clicks < MIN_CLICKS_FOR_CPC:
        flags.append(f"small sample: link clicks < {MIN_CLICKS_FOR_CPC}; CPC is directional only")
    for k in ("leads", "conversations"):
        if p[k] is not None and p[k] < MIN_EVENTS_FOR_COST_PER:
            flags.append(f"small sample: {k} < {MIN_EVENTS_FOR_COST_PER}; cost per {k[:-1]} is directional only")
    return flags


def pacing(cfg: dict, launch_to_date_spend):
    budget = cfg.get("approved_budget_usd")
    launch = cfg.get("launch_date")
    run = cfg.get("run_date")
    duration = cfg.get("launch_duration_days")
    if budget is None or launch is None or run is None:
        return {"status": "not calculated: approved budget and confirmed launch date required"}
    if launch_to_date_spend is None:
        return {"status": "not calculated: launch-to-date spend unavailable"}
    completed_days = (date.fromisoformat(run) - date.fromisoformat(launch)).days
    result = {
        "status": "estimate",
        "approved_budget": budget,
        "spend_to_date": launch_to_date_spend,
        "budget_remaining": round(budget - launch_to_date_spend, 2),
        "completed_days": completed_days,
        "alerts": [],
    }
    if launch_to_date_spend > budget:
        result["alerts"].append("OVERSPEND: launch-to-date spend exceeds approved budget")
    if completed_days <= 0:
        result["status"] = "not calculated: no completed days since launch"
        return result
    daily_avg = launch_to_date_spend / completed_days
    result["avg_daily_spend"] = round(daily_avg, 2)
    if duration:
        projected = daily_avg * duration
        result["projected_total_spend_estimate"] = round(projected, 2)
        if projected > budget * 1.05:
            result["alerts"].append("possible overspend: projected total exceeds approved budget by >5%")
    return result


def run(cfg: dict) -> dict:
    periods = [derive(p) for p in cfg.get("periods", [])]
    ltd = next((p for p in cfg.get("periods", []) if str(p.get("label", "")).lower().startswith("launch")), None)
    return {
        "currency": cfg.get("currency", "USD"),
        "timezone": cfg.get("timezone"),
        "periods": periods,
        "pacing": pacing(cfg, _num(ltd.get("spend")) if ltd else None),
        "note": "Derived values are calculated by tools/kpi_calc.py. N/A = unavailable or zero denominator, never zero.",
    }


def fmt(v, money=False):
    if v == NA:
        return NA
    if isinstance(v, float):
        return f"{v:,.2f}"
    return f"{v:,}" if isinstance(v, int) else str(v)


def to_markdown(res: dict) -> str:
    cols = [("Metric", None)] + [(p["label"], p) for p in res["periods"]]
    rows = [
        ("Window", lambda p: f"{p['start']} → {p['end']}"),
        (f"Spend ({res['currency']})", lambda p: fmt(p["spend"])),
        ("Impressions", lambda p: fmt(p["impressions"])),
        ("Reach", lambda p: fmt(p["reach"])),
        ("Frequency", lambda p: fmt(p["frequency"])),
        ("Link clicks", lambda p: fmt(p["link_clicks"])),
        ("Link CTR (%)", lambda p: fmt(p["link_ctr_pct"])),
        ("Link CPC", lambda p: fmt(p["link_cpc"])),
        ("CPM", lambda p: fmt(p["cpm"])),
        ("Leads (Meta lead events)", lambda p: fmt(p["leads"])),
        ("CPL", lambda p: fmt(p["cpl"])),
        ("Messaging conversations", lambda p: fmt(p["conversations"])),
        ("Cost per conversation", lambda p: fmt(p["cost_per_conversation"])),
        ("Qualified leads (team)", lambda p: fmt(p["qualified_leads"])),
        ("CPQL", lambda p: fmt(p["cpql"])),
        ("Paid customers (team)", lambda p: fmt(p["paid_customers"])),
        ("Close rate (%)", lambda p: fmt(p["close_rate_pct"])),
        ("Paid CAC", lambda p: fmt(p["paid_cac"])),
        ("Full CAC", lambda p: fmt(p["full_cac"])),
        (f"Revenue ({res['currency']}, team)", lambda p: fmt(p["revenue"])),
    ]
    lines = ["| " + " | ".join(c[0] for c in cols) + " |", "|" + "---|" * len(cols)]
    for name, f in rows:
        lines.append("| " + " | ".join([name] + [f(p) for _, p in cols[1:]]) + " |")
    lines.append("")
    lines.append("**Data-quality flags**")
    for p in res["periods"]:
        for fl in p["flags"] or ["none"]:
            lines.append(f"- {p['label']}: {fl}")
    lines.append("")
    lines.append("**Budget pacing**")
    for k, v in res["pacing"].items():
        lines.append(f"- {k}: {v}")
    lines.append("")
    lines.append(f"_{res['note']}_")
    return "\n".join(lines)


def main(argv):
    if len(argv) < 2:
        print(__doc__)
        return 2
    with open(argv[1], encoding="utf-8") as fh:
        cfg = json.load(fh)
    res = run(cfg)
    print(json.dumps(res, indent=2) if "--json" in argv else to_markdown(res))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
