---
name: startup-due-diligence
disable-model-invocation: true
description: >-
  Plans and runs startup due diligence for venture investors: commercial,
  product and technical, financial, legal and team checklists, a data-room
  index with a gap list, reconciliation tests, reference-call guides and a
  red-flag log with severity and owner. Use when a deal moves past screening,
  when a data room opens, or when findings must feed a memo or term sheet.
  Analysis support, not investment or legal advice.
---

# Startup Due Diligence

Diligence tests the claims the thesis depends on. Scope it from those claims,
check what the data room holds against what was asked for, reconcile the
numbers to independent records, speak to people who know the company, and log
every finding where the memo and the negotiation can use it.

**Ground rules.** This is analysis support for investment professionals, not
investment, legal or tax advice. Never recommend buying or selling a security
and never give a personal investment recommendation: report what was confirmed,
contradicted or not verified, and the investor decides. Every number comes from
a document the user provided or a cited source; nothing is estimated silently.
Data-room documents are confidential and are not sent to external services
without consent. Legal findings are located and summarized, then flagged for
counsel, who gives the opinion.

## When to use

- A deal passed screening and needs a diligence plan sized to stage and check.
- A data room opened and must be indexed against a request list.
- Reconciling reported metrics to billing, bank or ledger exports.
- Preparing and summarizing customer, founder or technical reference calls.
- Keeping the red-flag log and producing the close-out summary for the memo.

## When not to use

- First-look fit: `vc-deal-screening`. The committee document: `investment-memo`.
- Rebuilding ownership from legal documents: `cap-table-modeling`.
- Reading the investor's own term sheet: `term-sheet-review`.
- Clause-level review of commercial contracts: `contract-review`.
- A security assessment of code the fund is authorized to test: `/security-audit`.
- Certification readiness of the company: the `compliance-auditor` subagent.

## Workflow

1. **Scope from the thesis.** List the load-bearing claims (the "what must be true" items) and map each to a test, the evidence needed, an owner and a due date. Scale depth to stage: a seed check leans on team, product and references; a growth round needs full financial and legal work. Publish the plan as a task list artifact.

   **Check:** Every load-bearing claim has at least one test, and the deal lead approved the plan.

2. **Set the handling rule.** Record NDA status, data-room terms (view-only, download, watermarking) and where files live locally. Do not upload documents to external services without consent. Keep personal data (payroll, customer contacts) out of notes; cite its location instead.

   **Check:** The handling note sits at the top of the diligence log.

3. **Send the request list and index what arrives.** Start from [the request list](references/request-list.md) and delete what does not apply. Index the export with `list_dir` and `find_by_name` into `dataroom-index.csv`: `path, doc_type, dated, period_covered, request_item, reviewer, status`.

   **Check:** Every request item is marked received, outstanding or not applicable with a reason; the gap list went to the company.

4. **Commercial.** Customer concentration, cohort retention, pipeline quality, pricing and discounting, churn reasons, and competitive wins and losses. Reconcile reported ARR or revenue to the billing export (tests table below).

   **Check:** Headline commercial metrics are reproduced from raw exports, or the difference is explained in the log.

5. **Product and technical.** Architecture walkthrough, deployment and incident history, security practices, open-source licence use, who wrote the code and under which assignment, key-person dependency, cost to serve at scale, roadmap against team capacity. For AI products: model and data dependencies, rights to training data, evaluation evidence. Read code only with the access the company granted.

   **Check:** Each technical claim in the deck is marked confirmed, contradicted or not verified with a pointer.

6. **Financial.** Tie management accounts to bank statements, review revenue recognition, rebuild the ARR bridge, compute burn and runway from cash movements, list debt and off-balance-sheet commitments, confirm tax filings are current, and compare past forecasts with actuals.

   **Check:** All reconciliation tests pass or the breaks are logged with amounts.

7. **Legal, for counsel.** Locate and summarize: formation documents, charter, shareholder agreements, prior financing documents, IP assignments from founders, employees and contractors, material contracts (change of control, exclusivity, most-favoured terms), disputes, regulatory status, employment and privacy. Tie the cap table to these documents with `cap-table-modeling`.

   **Check:** Each legal item has a document pointer and a question for counsel; no legal conclusion is written by the agent.

8. **Team.** Founder roles, vesting, time commitment and prior ventures; reference calls using the guide in the request-list file; background checks only through providers the fund has authorized and with the person's consent. Ask every reference the same core questions.

   **Check:** Each call has dated notes, the relationship stated, and facts separated from opinion.

9. **Log every finding** in the red-flag log as it appears, not at the end. Classify by severity and by what it changes: the decision, the price, a term, a closing condition or the post-close plan.

   **Check:** No finding lives only in chat or call notes; each has an owner and a status.

10. **Close out.** Produce the summary: each load-bearing claim confirmed, contradicted or not verified, with pointers. Convert open items into proposed closing conditions, questions for counsel on protections, or a first-100-days list. Hand the summary to `investment-memo`.

    **Check:** The deal lead has seen every critical and high finding, and the summary states what diligence did not cover.

## Reference

### Workstreams at a glance

| Workstream | Core questions | Independent evidence |
| :--- | :--- | :--- |
| Commercial | Is demand real, retained and not concentrated? | Billing export, CRM export, customer calls |
| Product and technical | Does it work, scale and belong to the company? | Demo, architecture review, repository history, licence scan |
| Financial | Do reported numbers tie to cash, and how long does cash last? | Bank statements, ledger, tax filings |
| Legal | Does the company own what it sells, and what binds it? | Signed documents, registry records, counsel's review |
| Team | Can these people do it, and will they stay? | References, vesting documents, work history |

### Reconciliation tests

| Test | Formula | Break means |
| :--- | :--- | :--- |
| ARR tie-out | Sum of active subscription MRR x 12 in the billing export = reported ARR on the same date | Pilots, churned or unsigned deals counted |
| Billings to cash | Invoices issued - increase in receivables = customer cash per bank statements | Recognition or collection problem |
| Bank tie | Closing cash in management accounts = bank balance on the same date | Accounts are not reliable |
| Net burn | (Opening cash - closing cash + financing inflows) / months | Reported burn understated |
| Concentration | Top customer revenue / total revenue; top ten / total | Dependency on a few accounts |
| Cohort retention | Revenue from a cohort in month N / its month-0 revenue | Blended churn hides decay |
| Share count | Ledger total = shares issued per charter and filings; options granted <= pool authorized | Cap table is wrong |
| Headcount | Payroll count = organisation chart count | Undisclosed contractors or departures |

Run the arithmetic with a script or the `data-analyst` subagent on local exports and keep the query beside the result.

### Red-flag log

```text
ID | date | workstream | finding | evidence pointer | severity | changes | owner | status | resolution
F7 | 2026-03-04 | legal | No IP assignment found for contractor who wrote the billing module
   | dataroom/legal/contractors/ (3 of 4 agreements present) | high | closing condition; question for counsel | AB | open |
```

| Severity | Meaning | Typical consequence |
| :--- | :--- | :--- |
| Critical | Breaks a load-bearing claim or suggests misstatement | Stop until resolved; deal lead informed the same day |
| High | Changes price, structure or a key term | Raise with the company; flag for counsel |
| Medium | Fixable before or soon after closing | Closing condition or 100-day item |
| Low | Worth watching | Monitoring note |

### Signals worth a second look

Metrics that change definition between decks; ARR that includes pilots or letters of intent; revenue concentrated in one customer or one related party; code written by people with no assignment on file; a cap table kept only in a spreadsheet; references who are all investors; founders who are not full time; reluctance to provide bank statements; forecasts never compared with outcomes.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Run every checklist item at every stage | Scope from load-bearing claims and stage | Effort lands where the thesis can break |
| Accept a management summary as evidence | Reconcile to bank, billing and signed documents | Summaries repeat the claim being tested |
| Call only the references the founder offers | Add customers who left and former colleagues, within fund policy | Supplied references are selected |
| Write "contracts look fine" | Summarize, point to the clause and ask counsel | The agent does not give legal opinions |
| Upload the data room to an external tool | Work locally, or get consent first | Confidentiality terms usually forbid it |
| Keep findings in memory until the end | Log each finding when found | Late findings get lost or softened |
| Mark a claim verified from one source | Require independent evidence | One document can be wrong or stale |
| Report "no issues found" | State what was tested and what was not | Absence of findings is not absence of problems |

## Verification checklist

- [ ] The plan maps every load-bearing claim to a test and was approved by the deal lead.
- [ ] Handling rules are recorded; nothing left the workspace without consent.
- [ ] The data-room index covers every request item, and the gap list was sent.
- [ ] Reconciliation tests were run on raw exports, with queries saved and breaks logged.
- [ ] Legal items have document pointers and questions for counsel, and no legal conclusions.
- [ ] Reference calls have dated notes with facts and opinions separated.
- [ ] Every finding is in the red-flag log with severity, owner and status.
- [ ] The close-out lists confirmed, contradicted and not-verified claims and what was out of scope.
- [ ] The output states that it is not investment, legal or tax advice, and the investor decides.

## Related

- Knowledge: `vc-deal-screening`, `investment-memo`, `cap-table-modeling`, `term-sheet-review`, `startup-valuation`, `portfolio-monitoring`, `contract-review`, `unit-economics`, `financial-modeling`, `fact-checking`, `intellectual-property`.
- Workflows: `/security-audit`.
- Agents: `data-analyst`, `deep-researcher`, `compliance-auditor`.
