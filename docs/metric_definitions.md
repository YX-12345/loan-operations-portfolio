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

## Operational review

| Review condition | Calculation and scope |
|---|---|
| Open status | Selected analytical statuses are Approved, Signed, Effective, Disbursing, and Disbursing&Repaying. The portfolio snapshot includes other statuses. |
| Closing window | The financing has an open status and a positive undisbursed USD balance. The latest published closing date falls from 0 through N calendar days after the statement date, inclusive. N is 30, 90, or 180. |
| Past closing date | The financing has an open status and a positive undisbursed USD balance. The closing date is earlier than the statement date. Compare the latest available date, status, and remaining balance before interpreting the flag. |
| Missing closing date | The financing has an open status and no closing date. This separate check has no balance threshold. |
| Project reference | The financing's Project ID is missing or fails an exact match to the unique project reference keys. This separate check applies across statuses and balances. Verify identifier consistency and source coverage. |
| Review check count | Count one row per financing and reason. Count distinct institution/financing keys for the number of financings for review. Dollar amounts can repeat when a financing triggers several checks. |

Use the snapshot for balance totals. Use annual flow records for activity by fiscal year and financier. Use the review extract to count checks and identify records for follow-up. These independent screening criteria rely on the source records and statement date. Verifying arrears, account balances, eligibility, or a case outcome requires other evidence.
