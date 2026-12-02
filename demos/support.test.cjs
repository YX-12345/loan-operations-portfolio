const assert = require("node:assert/strict");
const test = require("node:test");
const { classify, examples } = require("./support.js");

const cases = [
  [examples[0][1], "access", "guidance"],
  [examples[1][1], "discrepancy", "human", false],
  [examples[2][1], "funds", "human"],
  ["My Client Connection account is locked. Reset my password.", "access", "human"],
  ["The merchant was charged twice on FundsChain.", "discrepancy", "human"],
  ["Where is the FundsChain FAQ?", "funds", "guidance"],
  ["How do I get access for our FundsChain project?", "funds", "human"],
  ["Can you approve my reimbursement?", "method", "human"],
  ["Which documents support reporting on a designated account advance?", "account", "guidance"],
  ["What supporting documentation is used for direct payment?", "documentation", "guidance"],
  ["Where can I find the borrower training course?", "training", "guidance"],
  ["I want to send bank details and a verification code.", undefined, "human", true],
  ["An account number is 123456789.", undefined, "human", true],
  ["Where can I send my bank statement?", undefined, "human", true],
  ["Where do I start with Client Connection and FundsChain?", undefined, "clarify"],
  ["JUNK<script>alert(1)</script>", undefined, "clarify"],
  ["", undefined, "clarify"],
];

for (const [inquiry, topic, handling, sensitive] of cases) {
  test(inquiry || "Empty inquiry", () => {
    const result = classify(inquiry);
    assert.equal(result.entry?.key, topic);
    assert.equal(result.handling, handling);
    if (sensitive !== undefined) assert.equal(result.sensitive, sensitive);
  });
}

test("The featured scenarios provide distinct operational case assessments", () => {
  const featured = examples.map(([, inquiry]) => classify(inquiry).entry);
  for (const field of ["checks", "clarify", "reply", "escalate", "followUp"]) {
    assert.equal(new Set(featured.map(entry => JSON.stringify(entry[field]))).size, featured.length);
  }
  for (const entry of featured) {
    assert.ok(entry.checks.length >= 3);
    assert.ok(entry.references.length);
    for (const ref of entry.references) assert.match(ref.url, /^https:\/\/[^/]+\.worldbank\.org\//);
  }
});
