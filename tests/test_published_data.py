import csv
import json
import unittest
from collections import Counter
from datetime import date
from decimal import Decimal
from itertools import chain
from pathlib import Path

DATA = Path(__file__).resolve().parents[1] / "data" / "processed"
REPORTING_DATE = date(2026, 10, 31)
OPEN = {"Approved", "Signed", "Effective", "Disbursing", "Disbursing&Repaying"}


def read_rows(name):
    with (DATA / name).open(encoding="utf-8-sig", newline="") as stream:
        return list(csv.DictReader(stream))


def financing_key(row):
    return row["institution"], row["financing_id"]


class PublishedDataTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with (DATA / "loan_portfolio.part1.csv").open(encoding="utf-8-sig", newline="") as first:
            with (DATA / "loan_portfolio.part2.csv").open(encoding="utf-8", newline="") as second:
                cls.portfolio = list(csv.DictReader(chain(first, second)))
        cls.flags = read_rows("operational_review_flags.csv")
        cls.projects = read_rows("project_reference.csv")
        cls.flows = read_rows("annual_financial_flows.csv")

    def test_financial_baseline(self):
        self.assertEqual({r["report_date"] for r in self.portfolio}, {REPORTING_DATE.isoformat()})
        self.assertEqual(len(self.portfolio), 21054)
        self.assertEqual(len({financing_key(r) for r in self.portfolio}), 21054)
        self.assertEqual(Counter(r["institution"] for r in self.portfolio), {"IBRD": 9545, "IDA": 11509})
        self.assertEqual(len({r["project_id"] for r in self.portfolio if r["project_id"]}), 14860)
        for column, expected in [("original_usd", "1639.8"), ("disbursed_usd", "1260.5"), ("undisbursed_usd", "217.3")]:
            total = sum(Decimal(r[column]) for r in self.portfolio if r[column])
            self.assertEqual(round(total / 10**9, 1), Decimal(expected), column)

    def test_exact_project_reference_relationship(self):
        project_ids = {r["project_id"] for r in self.projects}
        self.assertEqual(len(project_ids), len(self.projects))
        self.assertNotIn("", project_ids)
        matches = Counter()
        for row in self.portfolio:
            project_id = row["project_id"]
            status = "Matched" if project_id in project_ids else "Unmatched" if project_id else "Missing"
            self.assertEqual(row["project_match"], status)
            matches[status] += 1
        self.assertEqual(matches, {"Matched": 20890, "Unmatched": 164})
        self.assertEqual(round(100 * matches["Matched"] / len(self.portfolio), 2), 99.22)

    def test_review_flags_against_independent_rules(self):
        expected = set()
        for row in self.portfolio:
            key = financing_key(row)
            if row["project_match"] != "Matched":
                expected.add((*key, "Project reference"))
            open_status = row["status"] in OPEN
            self.assertEqual(row["monitoring_scope"], "Open status" if open_status else "Other status")
            if not row["closing_date"]:
                self.assertEqual(row["days_until_closing"], "")
                if open_status:
                    expected.add((*key, "Missing closing date"))
                continue
            days = (date.fromisoformat(row["closing_date"]) - REPORTING_DATE).days
            self.assertEqual(int(row["days_until_closing"]), days)
            if open_status and Decimal(row["undisbursed_usd"] or "0") > 0 and days <= 180:
                expected.add((*key, "Past closing date" if days < 0 else "Closing window"))
        actual = {(*financing_key(r), r["review_flag"]) for r in self.flags}
        self.assertEqual(len(actual), len(self.flags))
        self.assertEqual(actual, expected)
        self.assertEqual(Counter(r["review_flag"] for r in self.flags), {
            "Closing window": 452, "Past closing date": 525, "Project reference": 164
        })

    def test_windows_and_browser_preview(self):
        for days, expected in [(30, (716, 721, 32)), (90, (974, 1001, 312)), (180, (1072, 1141, 452))]:
            checks = [r for r in self.flags if r["review_flag"] != "Closing window" or int(r["days_until_closing"]) <= days]
            actual = (len({financing_key(r) for r in checks}), len(checks), sum(r["review_flag"] == "Closing window" for r in checks))
            self.assertEqual(actual, expected)
        preview = (DATA / "preview.js").read_text(encoding="utf-8")
        preview = json.loads(preview.strip().removeprefix("window.PORTFOLIO=").removesuffix(";"))
        self.assertEqual(preview["period"], REPORTING_DATE.isoformat())
        self.assertEqual(preview["count"], len(self.portfolio))
        self.assertEqual(preview["projects"], 14860)
        preview_keys = Counter((*financing_key(r), r["review_flag"], r["days_until_closing"]) for r in preview["queue"])
        flag_keys = Counter((*financing_key(r), r["review_flag"], int(r["days_until_closing"]) if r["days_until_closing"] else None) for r in self.flags)
        self.assertEqual(preview_keys, flag_keys)

    def test_flow_keys_and_reconciliation(self):
        keys = ("institution", "fiscal_year", "region", "country")
        components = ("ibrd_commitment_usd", "ida_grant_usd", "ida_nonconcessional_usd", "ida_concessional_usd", "ida_other_usd")
        self.assertEqual(len({tuple(r[k] for k in keys) for r in self.flows}), len(self.flows))
        for row in self.flows:
            gross, principal, net = (Decimal(row[k]) for k in ("gross_usd", "principal_usd", "net_usd"))
            self.assertLessEqual(abs(gross - principal - net), Decimal("1"))
            self.assertEqual(sum(Decimal(row[k]) for k in components), Decimal(row["commitments_usd"]))
