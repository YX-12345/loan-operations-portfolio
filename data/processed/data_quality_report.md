# Data quality and validation

Processed 2026-12-01T21:50:07+00:00. Financing period 2026-10-31. World Bank Projects, data as of 12/01/2026 14:00:59 EST.

- ibrd_statement_of_loans_and_guarantees_latest_available_snapshot_12-01-2026.csv: 9,545 data rows, 35 fields, 0 exact duplicate rows.
- ida_statement_of_credits_grants_and_guarantees_latest_available_snapshot_12-01-2026.csv: 11,509 data rows, 32 fields, 0 exact duplicate rows.
- all.xlsx: 28,276 data rows, 25 fields, 0 exact duplicate rows.
- ibrd_and_ida_net_flows_commitments_12-01-2026.csv: 3,462 data rows, 14 fields, 0 exact duplicate rows.

21,054 unique institution/financing keys. Project matching: {'Matched': 20890, 'Unmatched': 164}. 4,111 project IDs have multiple financing records. A left many-to-one join preserved every financing row and original principal value. Unmatched records stay in the portfolio.

Flows cover FY2010–2027; latest FY is partial at this vintage. Gross less principal versus reported net: 0 rows differ by over USD 1; maximum absolute difference USD 1.0. Source precision is retained.

Review flags: {'Past closing date': 525, 'Closing window': 452, 'Project reference': 164}. One financing may trigger several rules. Missing values remain blank. Valid negative published amounts are retained. Strict parsing checks all selected USD and date fields. Source-by-source missing counts, date ranges, negative counts, workbook dimensions and input hashes are in profile.json.
