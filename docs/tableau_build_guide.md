# Building the two Tableau dashboards

## Connect the published extracts

Unzip the dataset package. In Tableau Desktop or Tableau Public Edition choose Connect → Text File → loan_portfolio.csv. Use comma delimiter, UTF-8 and one header row. Keep financing_id, country_code and project_id as strings; report_date, approval_date, last_disbursement_date and closing_date are dates. Monetary fields are decimal numbers. Set fiscal_year and days_until_closing to whole numbers. Tableau may prettify field captions on import. Rename the fields to their CSV header names before pasting calculations below.

Use loan_portfolio as the snapshot logical table. Optional: drag project_reference beside it on the logical canvas and relate project_id to project_id, many financing records to one project, “some records match.” Use the statement's country and region for financing attribution. The reference labels reflect a later extract and may differ. Use project_name only for verified matches. Keep unmatched financing records visible.

Create **two separate data sources** using Data → New Data Source: annual_financial_flows and operational_review_flags. Never join annual flows to financing records by country or FY. The queue has one row per financing and reason. Summing balances across reasons duplicates financing amounts. Take all portfolio balance KPIs from loan_portfolio. Use the queue only for check counts, distinct IDs and drill-down.

## Calculations

In loan_portfolio create **Financing key** and **Financings**:
```tableau
[institution] + "|" + [financing_id]
```
```tableau
COUNTD([Financing key])
```

Create **Projects in statements**:
```tableau
COUNTD(IF LEN(TRIM([project_id])) > 0 THEN [project_id] END)
```

In operational_review_flags create **Window days**, integer parameter, list 30, 90, 180, default 90. Then create **Show check**:
```tableau
IF [review_flag] = "Closing window" THEN
    [days_until_closing] >= 0 AND [days_until_closing] <= [Window days]
ELSE TRUE
END
```
Create **Checked financings** in the queue:
```tableau
COUNTD([institution] + "|" + [financing_id])
```

## Financial Insights worksheets

Use a 1200 × 850 desktop dashboard, tiled containers. Place position KPIs across the top, composition at middle left, trend at middle right and detail below. Give the trend its own FY and financier controls. Apply snapshot filters only to worksheets using the snapshot source. Set report_date to a single value. Format total USD as millions with one decimal, show unscaled dollars in tooltips. Use a consistent institution color and label the selected period.

| Worksheet and business question | Source; Columns / Rows | Marks, detail and aggregation | Filters, order and tooltip |
|---|---|---|---|
| Position totals — how many financings and how much remains undisbursed? | Portfolio; Measure Names / empty | Text, Measure Values on Label. Keep Financings, Projects in statements and SUM(undisbursed_usd). | report_date, institution, instrument, region. Integer counts; USD millions for balance. Tooltip names the date and scope. |
| Composition — which instruments account for undisbursed balances? | Portfolio; SUM(undisbursed_usd) / instrument | Horizontal bars, institution on Color, stack on. Add SUM(original_usd) to Tooltip. | Same snapshot filters. Sort descending by undisbursed USD. Tooltip shows instrument, institution and both measures. |
| Flows by fiscal year — how do new commitments compare with funds disbursed? | Annual flows; fiscal_year as ordered discrete dimension / Measure Values | Line, Measure Names on Color. Keep SUM(commitments_usd), SUM(gross_usd), SUM(principal_usd) and SUM(net_usd). Fiscal year ascending. | Separate institution, region, country and FY filters. Tooltip shows FY, series, USD amount. Label latest FY as partial. Exclude partial FY when comparing completed years. |
| Financing detail — what underlies a selected balance? | Portfolio; Measure Names / institution, financing_id, country, status | Text, Measure Values on Label; SUM(original_usd), SUM(cancelled_usd), SUM(disbursed_usd), SUM(undisbursed_usd), SUM(obligation_usd). One financing per date. | Same snapshot filters, search financing_id. Sort IDs ascending; show source project ID, instrument, date and exact USD in tooltip. |

Add a Select filter action from Composition to Financing detail using institution and instrument; clearing selection shows all rows. Keep the trend independent of this action. An instrument's undisbursed balance describes remaining financing at the reporting date. Borrower obligation follows the statement definition; avoid interpreting it as arrears.

## Operations Insights worksheets

Use a 1200 × 900 dashboard, with parameter and filter controls on the left. Put status distribution and queue count above the reason chart and detail. Distinguish “all statement records” from “records with a review flag” in titles. Display the period next to the window control.

| Worksheet and business question | Source; Columns / Rows | Marks, detail and aggregation | Filters, order and tooltip |
|---|---|---|---|
| Status distribution — which statuses appear in the snapshot? | Portfolio; Financings / status | Bar, institution on Color. Label counts. | Single report_date, institution, optional monitoring_scope. Descending financing count. Tooltip shows status and count. |
| Records for review — how many distinct financings trigger selected checks? | Queue; empty / empty | Text, Checked financings on Label. COUNT(financing_id) on Tooltip for check rows. | Show check=True, institution, review_flag and region; format both counts as integers. |
| Review reasons — which checks recur across regions? | Queue; COUNT(financing_id) / review_flag | Bar, region on Color, Checked financings on Tooltip. | Same queue filters. Descending check count. Tooltip distinguishes check rows and distinct financings. |
| Review detail — what needs verifying for a selected financing? | Queue; empty / review_flag, institution, financing_id, project_id, country, status | Text table. Put ATTR(suggested_action) on Text; ATTR(closing_date), MIN(days_until_closing), MIN(undisbursed_usd) on Tooltip. Include them as discrete row fields for an expanded table. | Same queue filters. Sort by closing date ascending, then financing_id. ISO dates, whole days, USD with two decimals. Leave absent dates blank. |

Add a filter action from Review reasons to Review detail using review_flag and region, clear to show all. The open-status worksheet has a wider population than the queue; keep its source filters local. Inspect financing_id and project_id in tooltips. For a one-financing case, compare its published closing date with the statement date and inspect its undisbursed balance before deciding whether follow-up is appropriate.

## Acceptance checks and eventual embedding

1. At the supplied vintage, unfiltered snapshot counts should be 21,054 financings and 14,860 distinct statement project IDs. The two institutions contribute 9,545 and 11,509 records. A reference relationship must preserve those counts.
2. Filter queue to Closing window, both institutions. At 90 days expect 312 financings and at 180 expect 452. Across all reasons at 180 days expect 1,141 checks and 1,072 distinct financings. Record filters and report_date alongside validation screenshots.
3. Preview each dashboard using Device Preview. Add a phone layout stacking the KPI, filters, chart and detail. Use a scrollable table and readable axis labels.
4. Save a local workbook for review. Once the owner approves public sharing, use the application's Save to Tableau Public command. Review visibility and extract contents before publishing. Open each dashboard tab on Tableau Public, copy its canonical https://public.tableau.com/views/WorkbookName/SheetName URL and remove share tracking.
5. Enter both URLs in config/tableau.js. Serve the site and verify initial load, institution filters and the fallback workbook link with external scripts blocked. The site loads Tableau Embedding API v3 only for configured views. Real rendering requires published, embeddable views. [Tableau embedding documentation](https://help.tableau.com/current/api/embedding_api/en-us/docs/embedding_api_basic.html)
