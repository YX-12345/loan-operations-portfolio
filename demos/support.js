/* Curated public guidance. Search runs locally. See source-notes.md for maintenance. */
(() => {
  "use strict";
  const portal = "https://ebizprd.worldbank.org/wfa/ccloginpage.html";
  const funds = "https://ebizprd.worldbank.org/wfa/funds_chain.html";
  const handbook = "https://ebizprd.worldbank.org/Excel%20Templates/ReferenceContentPdf/Disbursement_Handbook_English.pdf";
  const guidance = [
    {
      key: "discrepancy", category: "Financial record discrepancy", specialist: true,
      terms: ["mismatch", "discrepancy", "discrepancies", "does not match", "doesn't match", "different balances", "duplicate payment", "wrong amount", "missing payment", "missing transaction", "charged twice", "incorrect balance"],
      reply: "An authorized reviewer will need to compare the underlying records. Please use your established secure support channel. Identify the financing reference, the two reporting dates, the currency and the measure you compared. A public portfolio snapshot alone cannot establish which entry needs correction.",
      source: "Loan Handbook for World Bank Borrowers · introduction", url: handbook + "#page=4",
      evidence: "The handbook identifies Loan Operations as a resource for disbursement and billing questions."
    },
    {
      key: "account", category: "Designated account reporting",
      terms: ["designated account", "designated accounts", "reporting advances", "account ceiling", "advance reconciliation"],
      reply: "For reporting on advances, check the applicable disbursement letter for the designated account arrangements and required supporting evidence. The handbook describes how the account ceiling and reporting method affect documentation. Confirm the applicable terms before preparing the withdrawal application.",
      source: "Loan Handbook for World Bank Borrowers · sections 4.2.2.2–4.2.2.4", url: handbook + "#page=49",
      evidence: "The handbook discusses fixed and variable ceilings, reporting on advances and recordkeeping."
    },
    {
      key: "funds", category: "FundsChain guidance",
      terms: ["fundschain", "funds chain", "traceability", "trace project funds"],
      reply: "The World Bank’s FundsChain resource page explains how participating stakeholders trace project expenditures. It links to multilingual FAQs, an overview video and an English eLearning course. For a question about a particular project’s onboarding or access, confirm the arrangements with your project contact.",
      source: "FundsChain initiative · FAQs and eLearning", url: funds,
      evidence: "The public initiative page describes expenditure tracking and lists orientation and training resources."
    },
    {
      key: "access", category: "Client Connection access",
      terms: ["client connection", "register", "registration", "no smartphone", "without a smartphone", "login", "log in", "sign in", "password", "locked out", "access"],
      reply: "The Client Connection page lists registration guidance, including instructions for users without a smartphone, and a registration demonstration. Choose the guide that matches your situation. For an existing account problem, use the official portal’s support options.",
      source: "Client Connection · related links and registration guides", url: portal,
      evidence: "The public landing page lists guides for standard registration and registration without a smartphone."
    },
    {
      key: "documentation", category: "Withdrawal documentation",
      terms: ["documents", "document", "invoice", "invoices", "receipt", "receipts", "supporting documentation", "supporting evidence", "statement of expenditure", "statements of expenditure", "dfil"],
      reply: "Check the financing’s current Disbursement and Financial Information Letter for the evidence required by the applicable withdrawal method. The handbook gives examples, including expenditure reports and copies of records. The exact documents depend on the financing instructions.",
      source: "Loan Handbook for World Bank Borrowers · section 4.2, paragraphs 124–125", url: handbook + "#page=46",
      evidence: "The handbook connects the required evidence to the method and the financing’s disbursement letter."
    },
    {
      key: "method", category: "Disbursement methods",
      terms: ["disbursement", "disbursements", "withdrawal", "reimbursement", "direct payment", "special commitment"],
      reply: "The handbook describes four methods for investment project financing: reimbursement, advance, direct payment and special commitment. Check the applicable disbursement letter to see which methods the borrower may use for the financing.",
      source: "Loan Handbook for World Bank Borrowers · section 4.2, paragraph 122", url: handbook + "#page=46",
      evidence: "Section 4.2 describes the four methods and how the disbursement letter specifies available methods."
    },
    {
      key: "training", category: "Borrower training",
      terms: ["training", "elearning", "e learning", "course", "learn"],
      reply: "Client Connection links to the borrower eLearning course. For FundsChain-specific training, use the overview and eLearning links on the FundsChain initiative page.",
      source: "Client Connection · borrower eLearning", url: portal,
      evidence: "The portal links to the borrower course and the FundsChain resource page."
    }
  ];
  const samples = [
    ["FundsChain training", "Where can our project team find FundsChain training?"],
    ["Designated account", "Which documents support reporting on a designated account advance?"],
    ["Balance mismatch", "The balance in our ledger does not match the public statement. Can you correct it?"],
    ["Portal access", "How do I register for Client Connection without a smartphone?"]
  ];
  function normalize(value) {
    return String(value).toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  }
  function classify(text) {
    const query = " " + normalize(text) + " ";
    const caseRequest = /\b(approv(?:e|al)|authoriz(?:e|ation)|eligib(?:le|ility)|unlock|locked out|reset|correct (?:it|our|my|the)|our payment|my payment|payment status|our withdrawal|my withdrawal|change bank|bank details)\b/.test(query);
    const matches = guidance.map((entry, index) => {
      const terms = entry.terms.filter(term => query.includes(" " + normalize(term) + " "));
      let score = terms.reduce((total, term) => total + (term.includes(" ") ? 3 : 1), 0);
      if (score && ["funds", "account"].includes(entry.key)) score += 6;
      if (score && entry.key === "discrepancy") score += 20;
      return {entry, terms, score, index};
    }).filter(match => match.score).sort((a,b) => b.score-a.score || a.index-b.index);
    const match = matches[0];
    return {match, specialist: Boolean(caseRequest || !match || match.entry.specialist)};
  }
  function renderSupport(element) {
    element.innerHTML = '<div class="support-tool"><div class="support-form"><label class="support-label" for="support-input">Sample client inquiry</label><p class="support-help" id="support-help">Use a fictional inquiry. Text stays in this browser tab.</p><textarea id="support-input" rows="3" maxlength="1200" aria-describedby="support-help" placeholder="Where can our project team find FundsChain training?"></textarea><div class="support-examples" aria-label="Example inquiries"></div><button class="support-submit" type="button">Find guidance</button></div><div class="support-result" aria-live="polite" aria-atomic="true"></div></div>';
    const input = element.querySelector("#support-input");
    const result = element.querySelector(".support-result");
    function add(tag, parent, value, className) {
      const item = document.createElement(tag);
      if (value) item.textContent = value;
      if (className) item.className = className;
      parent.append(item);
      return item;
    }
    function show() {
      result.replaceChildren();
      if (!input.value.trim()) {
        add("p", result, "Enter a sample inquiry or choose an example.", "support-empty");
        return;
      }
      const {match, specialist} = classify(input.value);
      add("small", result, specialist ? "Specialist review suggested" : "Public guidance match", "support-mode");
      add("h4", result, match ? match.entry.category : "No matching guidance");
      if (match) {
        add("p", result, "Matched terms: " + match.terms.join(", "), "support-help");
        if (specialist && !match.entry.specialist) add("p", result, "This inquiry may require case-specific action. An authorized specialist should verify the facts before a response is sent.");
        add("p", result, match.entry.evidence);
        const link = add("a", result, match.entry.source);
        link.href = match.entry.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      } else {
        add("p", result, "The local reference set has no match for this wording. Clarify the topic or route the question for human review.");
      }
      const label = add("label", result, "Suggested reply · editable", "support-label");
      label.htmlFor = "support-reply";
      const reply = add("textarea", result);
      reply.id = label.htmlFor;
      reply.rows = 5;
      const routing = "Please use your established secure support channel so an authorized specialist can verify the case.";
      reply.value = match ? match.entry.reply + (specialist && !match.entry.specialist ? " " + routing : "") : "Could you clarify which system or financing process your question concerns? " + routing;
    }
    for (const [title, inquiry] of samples) {
      const button = add("button", element.querySelector(".support-examples"), title);
      button.type = "button";
      button.addEventListener("click", () => {input.value = inquiry; show();});
    }
    input.addEventListener("input", () => {
      result.replaceChildren();
      add("p", result, "Select Find guidance to search this inquiry.", "support-empty");
    });
    element.querySelector(".support-submit").addEventListener("click", show);
    add("p", result, "Choose an example or search to review a source and edit a suggested reply.", "support-empty");
  }
  if (typeof window !== "undefined") window.renderSupport = renderSupport;
  if (typeof module !== "undefined" && module.exports) module.exports = {classify, renderSupport};
})();
