/* Local reference set and assessment rules. See source-notes.md. */
(() => {
  const portal = "https://ebizprd.worldbank.org/wfa/ccloginpage.html";
  const handbook = "https://ebizprd.worldbank.org/Excel%20Templates/ReferenceContentPdf/Disbursement_Handbook_English.pdf";
  const funds = "https://ebizprd.worldbank.org/wfa/funds_chain.html";

  const guidance = [
    {
      key: "access", category: "Registration or account access", area: "Client Connection",
      terms: ["client connection", "register", "registration", "smartphone", "login", "log in", "logging in", "sign in", "password", "locked out", "account locked", "activation code", "access"],
      checks: [
        "Identify whether the user is registering for the first time or trying to regain access to an existing account.",
        "For registration, check whether the standard or non-smartphone guide fits the user's setup.",
        "For an access error, establish the step that failed and a non-sensitive description of the error."
      ],
      clarify: "Confirm the registration or sign-in stage and whether the user can use a smartphone.",
      references: [{
        label: "Client Connection registration resources", url: portal,
        note: "The public page lists standard registration, non-smartphone registration, and a video demonstration."
      }],
      reply: "The Client Connection page lists registration guides, including an option for users without a smartphone. Please confirm whether you are registering or trying to access an existing account. For a lockout or reset, use your authorized support channel and describe where the process stopped. Keep passwords and verification codes private.",
      escalate: "Refer lockouts, resets, and identity or permission checks to authorized account support. Those steps require account verification.",
      followUp: "Record the stage, guidance shared, and whether the user can proceed. If referred, keep the authorized support reference."
    },
    {
      key: "discrepancy", category: "Financing balance discrepancy", area: "Loan operations and financing records",
      terms: ["mismatch", "discrepancy", "discrepancies", "does not match", "doesnt match", "different balances", "balance is different", "balance difference", "dont match", "does not agree", "doesnt agree", "duplicate payment", "charged twice", "wrong amount", "incorrect balance", "missing payment", "missing transaction"],
      checks: [
        "Confirm both records refer to the same institution and financing identifier.",
        "Compare the source and reporting date of each figure. Check currency, USD conversion basis, and the measure being compared.",
        "Ask what statements or supporting records were compared. Use an authorized channel for any underlying records."
      ],
      clarify: "Confirm the financing identifier, both reporting dates and sources, currency, measure definition, and available supporting records.",
      references: [
        { label: "Finances One IBRD and IDA statement definitions", url: "https://financesone.worldbank.org/d/DS00047", note: "Use the institution's published column definitions to compare balances on a consistent basis.", related: { label: "IDA statement", url: "https://financesone.worldbank.org/d/DS00001" } },
        { label: "Loan Handbook for World Bank Borrowers, introduction", url: handbook + "#page=4", note: "The handbook describes the role of Loan Operations in disbursement and billing support." }
      ],
      reply: "Thanks for flagging the difference. First, let's confirm that the two figures refer to the same financing, reporting date, currency basis, and measure. Those differences can explain why balances appear inconsistent. If the comparison still differs or needs a correction, please raise it through your authorized support channel so a specialist can verify the underlying records.",
      escalate: "Refer any unresolved difference, requested correction, or financial determination to authorized Loan Operations support. Review of underlying records is needed before attributing the difference to an error.",
      followUp: "Document the sources, dates, measure and comparison result. Record the referral reference and confirm who will follow up."
    },
    {
      key: "funds", category: "FundsChain training or onboarding", area: "FundsChain",
      terms: ["fundschain", "funds chain", "traceability", "trace project funds"],
      checks: [
        "Clarify the learner's role and whether they need a general introduction, structured training, or project-specific setup.",
        "Match the request to the public overview, FAQ, or eLearning listing.",
        "For project access or participation, ask the established project contact to verify the applicable arrangements."
      ],
      clarify: "Confirm the learner's role, preferred language, and whether the question concerns training or access for a particular project.",
      references: [
        { label: "FundsChain public orientation and learning resources", url: funds, note: "The resource page lists an overview, multilingual FAQs, and an English eLearning course. The course is listed on the Online Learning Campus." },
        { label: "FundsChain FAQ, platform access", url: "https://ebizprd.worldbank.org/assets/docs/FundsChain-FAQs-External.pdf#page=8", note: "The FAQ describes access-controlled platform use and guidance for authorized users." }
      ],
      reply: "For a general introduction, start with the FundsChain overview or FAQ. The official resource page also links to an English eLearning course. Please let us know the team's role and preferred language so we can point you to a suitable resource. For participation, setup, or access for a specific project, check with your established project contact.",
      escalate: "Refer project-specific onboarding, participation, permissions, or access to the established project contact. The public resources describe the platform and training options.",
      followUp: "Record the audience, learning need, and resource shared. Confirm whether training met the need or project-level assistance is still pending."
    },
    {
      key: "account", category: "Designated account reporting", area: "Disbursement and advances",
      terms: ["designated account", "designated accounts", "reporting advances", "account ceiling", "advance reconciliation"],
      checks: ["Identify whether the question concerns an advance, its reconciliation, or reporting on its use.", "Locate the current financing-specific disbursement instructions and compare the reporting method and supporting evidence."],
      clarify: "Confirm the withdrawal method and which designated account reporting step needs clarification.",
      references: [{ label: "Borrower handbook, advance method and designated accounts", url: handbook + "#page=47", note: "See section 4.2.2 for general arrangements for advances, account ceilings, and reporting." }],
      reply: "The borrower handbook describes common ways to document and report advances. Please check the current financing-specific disbursement instructions for the reporting method and supporting evidence that apply to your financing.",
      escalate: "Refer eligibility, an account-specific reconciliation, or a requested change to authorized support for review of the financing terms and records.",
      followUp: "Record which reporting step was discussed, the guidance provided, and any question that still needs review."
    },
    {
      key: "documentation", category: "Withdrawal documentation", area: "Disbursement",
      terms: ["documents", "document", "invoice", "invoices", "receipt", "receipts", "supporting documentation", "supporting evidence", "statement of expenditure", "statements of expenditure", "dfil"],
      checks: ["Confirm the withdrawal method and locate the current disbursement instructions.", "Compare the public examples with the evidence listed for the particular financing."],
      clarify: "Ask which withdrawal method applies and which type of supporting evidence the user needs to verify.",
      references: [{ label: "Borrower handbook, methods and supporting documentation", url: handbook + "#page=46", note: "Section 4.2 describes the link between the withdrawal method and supporting evidence." }],
      reply: "The borrower handbook gives examples of supporting evidence for different withdrawal methods. Please check the current instructions for your financing for the applicable documentation.",
      escalate: "Refer a request to approve documents, grant an exception, or determine eligibility to authorized disbursement support.",
      followUp: "Record the method, reference, and any outstanding documentation question."
    },
    {
      key: "method", category: "Disbursement methods", area: "Disbursement",
      terms: ["disbursement", "disbursements", "withdrawal", "reimbursement", "direct payment", "special commitment"],
      checks: ["Identify the financing and the method the user is asking about.", "Check the financing-specific instructions for permitted methods and conditions."],
      clarify: "Confirm whether the question is about the available methods or an individual application.",
      references: [{ label: "Borrower handbook, investment project financing disbursement methods", url: handbook + "#page=46", note: "Section 4.2 lists reimbursement, advance, direct payment, and special commitment." }],
      reply: "The borrower handbook describes four methods for investment project financing. Please refer to the current disbursement instructions for the methods available under your financing.",
      escalate: "Refer an individual application, approval, eligibility decision, or payment status to authorized disbursement support.",
      followUp: "Record the method discussed and check whether an individual application question remains open."
    },
    {
      key: "training", category: "General borrower training", area: "Borrower learning resources",
      terms: ["training", "elearning", "e learning", "course", "learn"],
      checks: ["Identify which borrower process or system the user wants to learn.", "Check whether the public borrower course covers the topic."],
      clarify: "Confirm the topic and preferred learning format.",
      references: [{ label: "Client Connection borrower eLearning listing", url: portal, note: "The public page lists an eLearning course for borrowers." }],
      reply: "Client Connection lists a borrower eLearning course. Please let us know the process you want to learn so we can point you to the most relevant public guidance.",
      escalate: "Refer a course enrollment, permission, or account issue to authorized support if general orientation is insufficient.",
      followUp: "Record the resource shared and confirm whether the learner still needs help."
    }
  ];

  const examples = [
    ["Client Connection access", "How do I register for Client Connection without a smartphone?"],
    ["Financing balance discrepancy", "The undisbursed balance in our records doesn't match the World Bank statement. How should we investigate?"],
    ["FundsChain training and onboarding", "Where can our project team find FundsChain training, and who can confirm onboarding for our project?"]
  ];
  const clarification = {
    category: "Needs clarification", area: "To be confirmed",
    checks: ["Confirm the system or process, the step at issue, and the outcome the user is seeking.", "Separate a general guidance request from any account, transaction, or project-specific action."],
    clarify: "Ask for the topic and a brief, non-sensitive description of what the user needs.",
    references: [],
    reply: "Could you clarify the system or financing process and the step you need help with? If this concerns an individual account, transaction, or project, please use your authorized support channel for case details.",
    escalate: "Use authorized human review if the request needs a case decision or involves sensitive information. The topic needs clarification before a public reference can be recommended.",
    followUp: "Record the clarification requested and reassess the inquiry after the user responds."
  };

  function normalize(text) {
    return text.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  }

  function classify(text) {
    const query = " " + normalize(text) + " ";
    const sensitive = /\b(password|verification code|activation code|bank details|bank account number|routing number|account number|confidential|personal financial|bank statement|payment instructions|social security|ssn)\b/.test(query)
      || /\b\d{8,}\b/.test(query);
    const accountIssue = /\b(reset|locked out|account locked|unlock|(?:cant|cannot) (?:log in|sign in|access)|(?:my|our) account|account specific|permission\w*)\b/.test(query);
    const financialAction = /\b(approv\w*|eligib\w*|(?:authorize|correct|update|change) (?:it|our|my|the)|(?:our|my) (?:payment|withdrawal|disbursement)|payment status)\b/.test(query);
    const projectIssue = /\b(onboard\w*|access (?:to|for) (?:our|my|a specific) (?:fundschain |funds chain )?project)\b/.test(query);
    const getMatches = entry => entry.terms.filter(term => query.includes(" " + term + " "));
    const candidates = guidance.map(entry => {
      const matches = getMatches(entry);
      let score = matches.reduce((sum, term) => sum + (term.includes(" ") ? 3 : 1), 0);
      if (matches.length && ["funds", "account"].includes(entry.key)) score += 6;
      if (matches.length && entry.key === "discrepancy") score += 20;
      if (entry.key === "documentation" && matches.some(term => term.startsWith("supporting "))) score += 2;
      return { entry, score };
    }).filter(candidate => candidate.score).sort((a, b) => b.score - a.score);

    const [best, runnerUp] = candidates;
    const ambiguous = best && (runnerUp?.score === best.score
      || (query.includes(" client connection ") && /\b(fundschain|funds chain)\b/.test(query) && best.entry.key !== "discrepancy"));
    const entry = best && !ambiguous ? best.entry : null;
    const requiresReview = sensitive || accountIssue || financialAction || projectIssue || entry?.key === "discrepancy";
    return {
      entry,
      handling: requiresReview ? "human" : entry ? "guidance" : "clarify",
      sensitive
    };
  }

  function add(parent, tag, content, className) {
    const element = document.createElement(tag);
    if (content) element.textContent = content;
    if (className) element.className = className;
    parent.append(element);
    return element;
  }

  function sourceLink(parent, label, url) {
    const link = add(parent, "a", label);
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }

  async function copy(value, status, label) {
    try {
      await navigator.clipboard.writeText(value);
      status.textContent = label + " copied.";
    } catch {
      status.textContent = "Clipboard access is unavailable. Select and copy the text manually.";
    }
  }

  function renderAssessment(result, assessment) {
    const { handling, sensitive } = assessment;
    const entry = assessment.entry || clarification;
    const route = { guidance: "Provide public guidance", human: "Refer for authorized review", clarify: "Clarify before responding" }[handling];
    const draft = entry.reply + (sensitive
      ? " Please keep confidential or identifying information within the authorized support channel."
      : handling === "human" && !["discrepancy", "access", "funds"].includes(entry.key) && entry !== clarification
        ? " Please have authorized support verify the details of the case." : "");
    result.replaceChildren();
    const heading = add(result, "h4", entry.category);
    heading.tabIndex = -1;
    add(result, "p", entry.area, "support-help");
    add(result, "p", route, "support-mode");

    add(result, "h5", "Investigation");
    const checklist = add(result, "ul");
    entry.checks.forEach(check => add(checklist, "li", check));
    add(result, "p", "Clarify with the client. " + entry.clarify, "support-clarify");

    add(result, "h5", "Public guidance");
    if (entry.references.length) {
      const list = add(result, "ul", null, "support-sources");
      for (const { label, url, note, related } of entry.references) {
        const row = add(list, "li");
        sourceLink(row, label, url);
        if (related) {
          row.append(" · ");
          sourceLink(row, related.label, related.url);
        }
        add(row, "p", note, "support-help");
      }
    } else {
      add(result, "p", "Ask for clarification before sharing a reference.");
    }

    const replyLabel = add(result, "label", "Draft response", "support-label");
    replyLabel.htmlFor = "support-reply";
    const reply = add(result, "textarea");
    reply.id = replyLabel.htmlFor;
    reply.rows = 5;
    reply.value = draft;
    const copyReply = add(result, "button", "Copy response");
    copyReply.type = "button";
    const replyStatus = add(result, "p", null, "support-status");
    replyStatus.setAttribute("role", "status");
    copyReply.addEventListener("click", () => copy(reply.value, replyStatus, "Response"));

    add(result, "h5", "Handling and escalation");
    add(result, "p", (sensitive ? "The wording may involve sensitive information. Use an authorized channel to verify case details. " : "") + entry.escalate);

    add(result, "h5", "Follow-up and documentation");
    add(result, "p", entry.followUp);
    const copyFollowUp = add(result, "button", "Copy follow-up summary");
    copyFollowUp.type = "button";
    const followUpStatus = add(result, "p", null, "support-status");
    followUpStatus.setAttribute("role", "status");
    copyFollowUp.addEventListener("click", () => {
      const summary = [entry.category, route, entry.clarify, entry.followUp].join("\n");
      copy(summary, followUpStatus, "Follow-up summary");
    });
    heading.focus({ preventScroll: true });
    if (heading.getBoundingClientRect().bottom > window.innerHeight || heading.getBoundingClientRect().top < 0) {
      heading.scrollIntoView({ block: "nearest" });
    }
  }

  function renderSupport(element) {
    const tool = add(element, "div", null, "support-tool");
    const form = add(tool, "form", null, "support-form");
    add(form, "p", "Try an example", "support-label");
    const buttons = add(form, "div", null, "support-examples");
    const label = add(form, "label", "Fictional client inquiry", "support-label");
    label.htmlFor = "support-input";
    const hint = add(form, "p", "Use fictional details. Keep passwords, account numbers, confidential records, and personal financial information out of this demo. Your inquiry stays in this tab.", "support-help");
    hint.id = "support-help";
    const input = add(form, "textarea");
    input.id = label.htmlFor;
    input.rows = 4;
    input.maxLength = 1200;
    input.required = true;
    input.setAttribute("aria-describedby", hint.id);
    const submit = add(form, "button", "Assess inquiry", "support-submit");
    submit.type = "submit";
    const result = add(tool, "div", null, "support-result");
    const prompt = "Choose an example or assess an inquiry to see what to verify, which guidance to share, and when to escalate.";
    add(result, "p", prompt, "support-help");

    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!input.value.trim()) {
        input.setCustomValidity("Enter a fictional inquiry.");
        input.reportValidity();
        return;
      }
      renderAssessment(result, classify(input.value));
    });
    input.addEventListener("input", () => {
      input.setCustomValidity("");
      result.replaceChildren();
      add(result, "p", "Assess the updated inquiry to refresh the guidance and draft.", "support-help");
    });
    for (const [title, inquiry] of examples) {
      const button = add(buttons, "button", title);
      button.type = "button";
      button.addEventListener("click", () => {
        input.setCustomValidity("");
        input.value = inquiry;
        renderAssessment(result, classify(inquiry));
      });
    }
  }

  if (typeof module !== "undefined") module.exports = { classify, examples };
  if (typeof window !== "undefined") window.renderSupport = renderSupport;
})();
