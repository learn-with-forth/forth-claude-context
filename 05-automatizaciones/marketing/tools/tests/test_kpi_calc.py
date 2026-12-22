"""Tests for kpi_calc.py. Run: python3 -I -m unittest discover -s 05-automatizaciones/marketing/tools/tests

All figures below are SYNTHETIC test data, not Forth results.
"""
import os
import sys
import unittest

sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
import kpi_calc as k  # noqa: E402


class FormulaTests(unittest.TestCase):
    def test_hand_checked_formulas(self):
        # spend 50, impressions 10,000, reach 8,000, clicks 125, leads 5, conversations 4
        r = k.derive({"label": "x", "spend": 50, "impressions": 10000, "reach": 8000,
                      "link_clicks": 125, "leads": 5, "conversations": 4})
        self.assertEqual(r["link_ctr_pct"], 1.25)      # 125 / 10000 * 100
        self.assertEqual(r["link_cpc"], 0.4)           # 50 / 125
        self.assertEqual(r["cpm"], 5.0)                # 50 / 10000 * 1000
        self.assertEqual(r["cpl"], 10.0)               # 50 / 5
        self.assertEqual(r["cost_per_conversation"], 12.5)  # 50 / 4
        self.assertEqual(r["frequency"], 1.25)         # 10000 / 8000

    def test_zero_denominators_are_na(self):
        r = k.derive({"label": "x", "spend": 20, "impressions": 0, "reach": 0,
                      "link_clicks": 0, "leads": 0, "conversations": 0})
        for key in ("link_ctr_pct", "link_cpc", "cpm", "cpl", "cost_per_conversation", "frequency"):
            self.assertEqual(r[key], k.NA, key)
        self.assertIn("anomaly: spend with zero impressions", r["flags"])

    def test_missing_is_not_zero(self):
        r = k.derive({"label": "x", "spend": 10, "impressions": 2000, "reach": None, "link_clicks": 40})
        self.assertEqual(r["reach"], k.NA)
        self.assertEqual(r["leads"], k.NA)
        self.assertEqual(r["cpl"], k.NA)
        self.assertTrue(any(f.startswith("unavailable:") for f in r["flags"]))
        self.assertTrue(any(f.startswith("tracking:") for f in r["flags"]))

    def test_anomalies(self):
        r = k.derive({"label": "x", "spend": 5, "impressions": 100, "reach": 150,
                      "link_clicks": 120, "leads": 0, "conversations": 0})
        self.assertIn("anomaly: reach exceeds impressions", r["flags"])
        self.assertIn("anomaly: link clicks exceed impressions", r["flags"])

    def test_non_numeric_rejected(self):
        with self.assertRaises(ValueError):
            k.derive({"label": "x", "spend": "12"})


class TeamKpiTests(unittest.TestCase):
    def test_team_kpis_hand_checked(self):
        # spend 85, 12 conversations, 6 qualified, 2 paid, total cost 120, revenue 200
        r = k.derive({"label": "x", "spend": 85, "impressions": 9000, "reach": 6000,
                      "link_clicks": 90, "leads": None, "conversations": 12,
                      "qualified_leads": 6, "paid_customers": 2, "revenue": 200,
                      "total_acquisition_cost": 120})
        self.assertEqual(r["cpql"], 14.1667)        # 85 / 6
        self.assertEqual(r["paid_cac"], 42.5)       # 85 / 2
        self.assertEqual(r["full_cac"], 60.0)       # 120 / 2
        self.assertEqual(r["close_rate_pct"], 33.3333)  # 2 / 6 * 100
        self.assertEqual(r["revenue"], 200)

    def test_team_data_absent_is_na_with_one_flag(self):
        r = k.derive({"label": "x", "spend": 10, "impressions": 2000, "reach": 1500,
                      "link_clicks": 40, "leads": 1, "conversations": 2})
        for key in ("qualified_leads", "paid_customers", "cpql", "paid_cac", "full_cac", "close_rate_pct"):
            self.assertEqual(r[key], k.NA, key)
        self.assertEqual(sum(f.startswith("team data not supplied") for f in r["flags"]), 1)

    def test_zero_sales_is_zero_not_na(self):
        r = k.derive({"label": "x", "spend": 30, "impressions": 3000, "reach": 2000,
                      "link_clicks": 30, "leads": None, "conversations": 5,
                      "qualified_leads": 3, "paid_customers": 0})
        self.assertEqual(r["paid_customers"], 0)
        self.assertEqual(r["paid_cac"], k.NA)       # zero denominator
        self.assertEqual(r["close_rate_pct"], 0.0)
        self.assertTrue(any(f.startswith("team data unavailable") for f in r["flags"]))

    def test_cohort_checks(self):
        r = k.derive({"label": "x", "spend": 30, "impressions": 3000, "reach": 2000,
                      "link_clicks": 30, "leads": None, "conversations": 2,
                      "qualified_leads": 4, "paid_customers": 5})
        self.assertTrue(any("qualified leads exceed" in f for f in r["flags"]))
        self.assertTrue(any("paid customers exceed" in f for f in r["flags"]))


class PacingTests(unittest.TestCase):
    def test_no_budget_no_projection(self):
        p = k.pacing({"approved_budget_usd": None, "launch_date": "2026-12-01", "run_date": "2026-12-11"}, 40)
        self.assertTrue(p["status"].startswith("not calculated"))

    def test_projection_and_overspend_alert(self):
        cfg = {"approved_budget_usd": 80, "launch_date": "2026-12-01",
               "run_date": "2026-12-11", "launch_duration_days": 10}
        p = k.pacing(cfg, 90)
        self.assertEqual(p["completed_days"], 10)
        self.assertEqual(p["budget_remaining"], -10)
        self.assertIn("OVERSPEND: launch-to-date spend exceeds approved budget", p["alerts"])

    def test_projection_estimate(self):
        cfg = {"approved_budget_usd": 80, "launch_date": "2026-12-01",
               "run_date": "2026-12-05", "launch_duration_days": 10}
        p = k.pacing(cfg, 40)  # 10/day over 4 completed days -> 100 projected
        self.assertEqual(p["avg_daily_spend"], 10.0)
        self.assertEqual(p["projected_total_spend_estimate"], 100.0)
        self.assertTrue(any("possible overspend" in a for a in p["alerts"]))


if __name__ == "__main__":
    unittest.main()
