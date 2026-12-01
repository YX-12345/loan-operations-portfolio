# Definitions and reporting boundaries

See data/processed/data_dictionary.csv for every exported field and its exact original column. Statement amounts are source-reported USD equivalents, including instruments committed in another currency. Treat blanks as unknown. Display rounding applies only to the interface.

| Measure | Calculation and scope |
|---|---|
| Financing records | Count distinct (institution, financing_id) within one report_date. All statuses included unless displayed filters narrow the scope. |
| Projects in statements | Distinct nonempty project_id across both statements; merging institution-level project counts would double count shared projects. |
| Original principal, cancellations, disbursed and undisbursed | Sum their published USD fields within one snapshot. Compare like instruments and retain institution/status filters. Currency valuation and product treatments can prevent simple arithmetic reconciliation. |
| Repaid to institution | Source cumulative Repaid to IBRD or Repaid to IDA; excludes amounts specifically identified as repaid to third parties. |
| Borrower obligation | Source obligation field from each statement. Use its published value and preserve the institution. Balances describe obligations, with no payment delinquency inference. |
| Instrument | Official identifier rules. IBRDB/IBRDG designate guarantees, other IBRD IDs loans. IDAB/IDAG designate guarantees, IDAD/IDAH/IDAE grants, other IDA IDs credits. |
| Annual commitments | Row sum of IBRD commitments and the four IDA commitment fields, null if any component is absent. Aggregate by financier and FY within the flows extract. Country/economy includes regional recipients and a World category. |
| Annual gross and net disbursements; principal repayments | Sum the corresponding reported DS00044 USD fields. Gross less principal is a check on reported net. Interest and fees remain separate. Latest FY is year to date. |
| Open status | Analytical selection: Approved, Signed, Effective, Disbursing and Disbursing&Repaying. Other statuses retained in snapshot. |
| Closing window | Open status, undisbursed USD greater than zero and 0 through N calendar days from statement date to most recent closing date, inclusive. N is 30, 90 or 180. |
| Past closing date | Same open status and positive balance, closing date earlier than report date. May reflect timing, permitted post-closing activity or a later update. Verify before interpretation. |
| Missing date or project reference | An open-status record lacks a closing date, or a financing's project ID fails an exact match to the project reference. A project may be missing from one export for coverage or vintage reasons. |
| Review check count | One row per financing and reason. Use a distinct financing key for workload counts. Dollar amounts repeat when a record triggers several rules. |

Thresholds are independent analytical assumptions. Arrears, designated account balances, processing owners, disbursement approvals and case response times require evidence beyond these public files.
