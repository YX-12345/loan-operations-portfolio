# Client support reference set

This independent demonstration searches seven short guidance records maintained in `support.js`. Each record includes issue terms, an editorial summary, an editable suggested reply, and its public reference. The search runs entirely in the browser, without a model, external API, account lookup, message transmission or persistent inquiry storage. Use fictional inquiries. AI assistance was used in developing the code, drafting the reference summaries and preparing tests. The operator should check the cited reference and applicable financing instructions before reusing any wording.

| Reference | Material used | Source date |
| --- | --- | --- |
| [Client Connection](https://ebizprd.worldbank.org/wfa/ccloginpage.html) | Registration resources, available formats and borrower eLearning. | Live portal, reviewed December 1, 2026. |
| [FundsChain initiative](https://ebizprd.worldbank.org/wfa/funds_chain.html) | Fund traceability, restricted platform access and public orientation, FAQs and course links. Project participation and enrollment require separate confirmation. | Live resource, reviewed December 1, 2026. |
| [Loan Handbook for World Bank Borrowers](https://ebizprd.worldbank.org/Excel%20Templates/ReferenceContentPdf/Disbursement_Handbook_English.pdf#page=4) | Introduction on loan operations support. Section 4.2, paragraphs 122–125, addresses disbursement methods and documentation. Sections 4.2.2.2–4.2.2.4 address designated accounts and evidence. The financing-specific current letter governs the applicable instructions. | Public PDF, introduction bears June 2016 copyright. Reviewed December 1, 2026. |
| [WBG Controller biography](https://www.worldbank.org/en/about/people/z/zinga-venner) | Background on controllership oversight of portfolio servicing, accounting, administration and reporting. | Reviewed December 1, 2026. |

## Retrieval and human review

Search normalizes punctuation, case and whitespace, then scores exact whole words and phrases. Multiword terms receive greater weight. Explicit mentions of FundsChain or designated accounts receive a topic preference. Financial discrepancy phrases receive priority over routine guidance. Case-specific terms such as approval and payment status add a specialist-review recommendation. Unrecognized questions produce a clarification draft. The user can edit the suggested response locally. The workflow neither transmits the reply nor changes a transaction.

The rules and suggested review route are design choices for this portfolio. English keywords can miss paraphrases, spelling mistakes, other languages, conflicting intent and sensitive requests. A guidance match does not establish that an inquiry is routine. For real use, a subject-matter reviewer would own the references and routinely recheck them. Recheck the linked documents and update the summaries and tests when guidance changes.

## Verification

Run `node --test demos/support.test.cjs` from the repository root. The 13 cases cover all four sample inquiries, documentation, project-specific approval, correction or reset requests, mixed topics, unrecognized text, markup-like input and blank inquiries. The component has a single-column CSS breakpoint at 760 pixels. Browser rendering verification is recorded separately in the implementation report. External portal functionality behind sign-in was outside this demonstration.
