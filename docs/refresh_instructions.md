# Refresh a monthly release

1. Retain the original public files in a new dated folder outside the web root. Keep exactly one ibrd_statement*.csv, one ida_statement*.csv, one *net_flows*.csv and one Projects XLSX. Preserve the workbook title row, header, machine header and World Bank Projects sheet. Original source SHA-256 hashes are recorded in profile.json.
2. Use Python 3.11+ and install requirements.txt. From the repository run python scripts/prepare_data.py /path/to/dated/inputs --output /path/to/new-release. Use a fresh output directory for review before replacing data/processed. The script validates schemas, keys and the common statement date before writing published outputs. Other workbook sheets contain one-to-many detail and are excluded.
3. Compare the new profile and data_quality_report.md against the previous release. Investigate new statuses, product prefixes, currency or naming changes, irregular date coverage and material flow residuals. Region/economy names and country codes are source labels; never join across datasets using display names.
4. Update the source update dates in index.html against dataset metadata. Preserve the existing refresh_log.jsonl and append the new release entry. Replace the approved processed files together in one Git commit. Update vintage-specific expected values in the build guide and tests. Rerun tests and review both dashboard tabs.
5. Refresh the local Tableau data sources and verify filters and totals before any owner-approved public publication. The website consumes static outputs. It has no scheduled refresh or server-side Python dependency.

## Source inventory

- World Bank Finances One, DS00047 and DS00001, latest IBRD and IDA statement snapshots, USD, CC BY 4.0. The official catalog dates for the supplied October reporting period were November 30 and December 1 respectively.
- DS00044, fiscal-year flows by financier, region and country/economy, USD, CC BY 4.0. The CSV states FY but does not encode a file-level update or as-of date. FY2027 is incomplete for this download.
- World Bank Projects & Operations project list, workbook timestamp in the first row. Project tags, locations and financing measures are excluded. The workbook contains no license declaration; refer to the provider's terms before redistribution.
- See demos/source-notes.md for public borrower-support sources, disbursement guidance and FundsChain background.

## Automation and verification

AI assisted with coding, source summaries and documentation. The refresh pipeline executes deterministic transformations on public exports. The support desk ranks a local collection of public references using keywords and shows editable draft replies. Inquiry text stays in the browser. Human review is required for case-specific questions, financial interpretation, source changes and publishing. No account integration, transaction approval or OCR is implemented.
