# Client support reference set

The prototype helps a reviewer move from inquiry classification to investigation, public guidance, a draft response, a handling decision, and follow-up. Local keywords and case-specific rules select references and editable templates. AI assisted with development and drafting. The published prototype runs deterministic rules in the visitor's browser. It stores no cases and sends no inquiry content to a server. Copy controls copy only the edited draft or a summary drawn from the displayed template.

| Public reference | How the prototype uses it |
| --- | --- |
| [Client Connection](https://ebizprd.worldbank.org/wfa/ccloginpage.html) | Links to standard and non-smartphone registration guidance, a demonstration, and borrower eLearning. The prototype treats lockouts, resets, and access verification as case-specific. |
| [IBRD statement](https://financesone.worldbank.org/d/DS00047) and [IDA statement](https://financesone.worldbank.org/d/DS00001) | Point reviewers to the public dataset column definitions when comparing financing records and balances. |
| [Loan Handbook for World Bank Borrowers](https://ebizprd.worldbank.org/Excel%20Templates/ReferenceContentPdf/Disbursement_Handbook_English.pdf#page=4) | The introduction describes disbursement and billing support. Section 4.2 describes methods and documentation, including designated account advances. Use the current financing-specific instructions for a real case. |
| [FundsChain public guidance](https://ebizprd.worldbank.org/wfa/funds_chain.html) and [FundsChain FAQ](https://ebizprd.worldbank.org/assets/docs/FundsChain-FAQs-External.pdf#page=8) | Point users to the public overview, FAQs, and course listing. The FAQ addresses access for authorized users. Project-specific participation and permissions require confirmation. |

Checked against the public sources in December 2026. The links are publicly accessible. Platform access, account verification, and course enrollment are handled by the relevant provider.

## Assessment boundaries

The prototype ranks whole words and phrases in English. It favors specific topics over general terms and flags wording that may involve credentials, account data, approvals, or case-specific action. Ambiguous and unsupported inquiries get a clarification request or a referral. A matching reference is a starting point for a reviewer. A reviewer should check the evidence and choose an authorized channel before sharing advice about an individual case.

Use fictional inquiries. The pattern rules can miss paraphrases and sensitive requests that use unfamiliar wording. The example on recurring balance questions shows how a team could improve an FAQ. It does not represent measured volumes or outcomes.

Run `node --test demos/support.test.cjs` to check classifications and handling decisions.
