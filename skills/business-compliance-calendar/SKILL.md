---
name: business-compliance-calendar
disable-model-invocation: true
description: >-
  Builds a compliance calendar for a small business or startup: licences and
  permits, company filings, tax deadlines, renewals and insurance, each with
  its official source, an owner and reminders. Use when the user asks what
  filings or deadlines the business has, wants a compliance or renewal
  tracker, or missed a filing. Asks for the jurisdiction first, cites every
  date, and flags items for an accountant or lawyer. Not legal or tax advice.
---

# Business Compliance Calendar

Small companies miss deadlines because nobody wrote them down or everybody assumed someone else had them. This skill builds one register of recurring obligations in which every row has a rule quoted from an official source, a date worked out for this business, a named owner and reminders set early enough to do the work.

**Ground rules.**

- Jurisdiction first. Ask for the country, state or province, and city or county, plus the entity type. Without them, produce only the question list; do not guess which rules apply.
- Every date, fee, threshold and penalty comes from an official source (the authority's own site or notice, the policy document, the signed contract) and is cited with its URL and the date read. Never from memory, a blog or a vendor's summary. No official source found means the row is marked `UNVERIFIED` and carries no date.
- This is an organising tool, not legal or tax advice. Each row says which adviser should confirm it.
- Never invent figures, licence numbers or filing history.
- The agent prepares the calendar. The owner approves it; the owner or their adviser files and pays. The agent submits nothing, pays nothing and adds nothing to anyone's calendar without explicit approval.
- Keep tax identifiers, bank details and portal passwords out of the register. Record where they are stored, not their values.

## When to use

- "What do we have to file this year?", "build a compliance calendar", "track our licence and insurance renewals".
- A company was just formed, hired its first employee, started selling in a new place or took investment.
- A deadline was missed and the owner wants it never to happen again.
- Handing compliance from a founder to an operations hire or a bookkeeper.

## When not to use

- Preparing the return, the accounts or the filing itself: that is the accountant's or lawyer's work.
- Security and privacy frameworks: `soc2-compliance`, `hipaa-compliance`, `pci-dss`, `gdpr-privacy`.
- Reading a lease, policy or contract for its terms: `contract-review`, then bring the dates here.
- Board approvals and minutes: `board-meetings`.

## Workflow

1. **Collect the facts that decide which rules apply.** Ask the [intake questions](references/intake-triggers-calendar-file.md) in one batch. Read what the owner already has with `view_file`: formation documents, registration letters, licence certificates, insurance schedules, the lease, last year's filings.

   **Check:** Jurisdictions, entity type, formation date, financial year end and the adviser names are written down. Unknown answers are listed as questions, not assumed.

2. **List the obligations by category.** Walk the category table below and write one row for each obligation that may apply, using the authority's own name for it. Include obligations found in the owner's documents (a licence expiry, a policy renewal) and those the facts suggest. A row is a candidate at this stage, with no date.

   **Check:** Every category has been considered and is either populated or marked "none identified, confirm with adviser".

3. **Find the official source for each row.** Find the authority's own page, form instructions or published notice. For broad research, delegate to the `deep-researcher` subagent with the jurisdiction and the candidate list, asking for primary sources only. For private obligations the source is the document itself: the policy schedule, the lease clause, the registrar's renewal notice. Record the URL or document reference, the date read and the rule in the source's own words. Use secondary pages only as leads to the primary one.

   **Check:** Each row has an official source and a quoted rule, or is marked `UNVERIFIED` with the question for the adviser.

4. **Turn each rule into dates for this business.** Many rules are relative: to the financial year end, the formation anniversary, a period end, or the previous filing. Write the calculation beside the result, for example "rule: last day of the month of the registration anniversary; registered 14 March; due 31 March" (an illustration, not a real rule). Apply weekend and holiday adjustments only if the source states them. Note the cut-off time and time zone for online filing, and whether an extension to file also extends the time to pay; often it does not, so confirm in the source. Create dated entries for the next twelve to eighteen months, not an endless recurrence.

   **Check:** Every dated row shows rule, inputs and result, and a second person could reproduce the date from the row alone.

5. **Assign an owner, a preparer and reminders.** One named person owns each row and is answerable for it being done; the preparer does the work (often the accountant, payroll provider or broker). Set reminders from the lead-time table below, counted back from the due date, with the first one early enough to gather documents. For payments, add an internal due date that allows for bank processing.

   **Check:** No row is owned by "the team" or left blank, and every row has at least two reminders.

6. **Build the register and, if wanted, a calendar file.** The register is the source of truth: a Markdown table or CSV such as `compliance/calendar.csv`, using the columns below, written with `write_to_file`. Sort by due date. For calendar apps, generate an `.ics` file from the register using the [calendar-file snippet](references/intake-triggers-calendar-file.md#calendar-file). Then search the register with `grep_search` for `UNVERIFIED` and for empty owner or source cells.

   **Check:** Every dated row has source, date read, owner and reminders; the count of `UNVERIFIED` rows is stated at the top.

7. **Prepare the adviser review list and the trigger list.** Group the rows each adviser should confirm: accountant (taxes, payroll), lawyer (company filings, licences, employment, equity), broker (insurance). Add the [event triggers](references/intake-triggers-calendar-file.md#event-triggers) that could create new obligations, so the owner knows when to ask again.

   **Check:** Every `UNVERIFIED` row and every row with judgement in it appears on an adviser's list with a specific question.

8. **Get approval, hand over and set the upkeep.** Deliver the register as an Antigravity artifact, leading with unverified rows and the nearest deadlines. After approval, offer the `.ics` file for the owner to import. Agree the upkeep: after each filing, record the date filed, the confirmation reference and where the evidence is kept; review the whole register each quarter; re-read every source once a year and update "last verified".

   **Check:** The owner approved the register, knows which rows are unconfirmed, and a dated review entry exists in the register itself.

## Patterns

### Obligation categories

| Category | Look for | Source of the date | Confirm with |
| :--- | :--- | :--- | :--- |
| Company | Annual return or report, registered office or agent renewal, ownership or officer change filings | Company registrar | Lawyer |
| Income and business taxes | Annual return, instalment or estimated payments, local business taxes | Tax authority | Accountant |
| Sales taxes | VAT, GST or sales tax returns and payments; registration thresholds | Tax authority | Accountant |
| Payroll | Withholding deposits, periodic returns, year-end statements to staff and authority | Tax and labour authorities | Accountant or payroll provider |
| Employment | Mandatory insurance, pension or benefit filings, workplace notices, right-to-work records | Labour authority | Lawyer |
| Licences and permits | General business licence, professional, health, premises, signage, industry permits | Licensing body; the certificate | Lawyer |
| Insurance | Renewal dates, proof-of-cover requests from clients or landlord, declarations | Policy schedule | Broker |
| Contracts | Lease renewal and notice windows, auto-renewing subscriptions, loan covenants and reporting | The signed contract | Lawyer |
| Intellectual property | Trademark and domain renewals, maintenance filings | Registry notices | Lawyer |
| Data protection | Regulator registration or fee, where one exists | Data protection authority | Lawyer |
| Governance | Annual meetings, required approvals, investor reporting dates | Constitution, investor agreements | Lawyer |

### Register columns

```text
ID | Obligation | Category | Authority and jurisdiction | Rule (quoted) | Calculation |
Due date | Frequency | Source URL or document | Date read | Owner | Preparer |
Reminders | Adviser to confirm | Status | Filed on | Confirmation ref | Evidence location | Notes
```

Status values: `UNVERIFIED`, `Confirmed by adviser`, `Scheduled`, `In progress`, `Filed`, `Not applicable`.

### Reminder lead times

| Kind of item | First reminder | Then | Why |
| :--- | :--- | :--- | :--- |
| Return prepared by an adviser | 60 days | 30, 14 and 3 days | Records must reach the adviser first |
| Simple online filing or fee | 30 days | 7 days and 1 day | Portal access and payment method need checking |
| Payment only | 14 days | 3 days and internal due date | Funds and bank processing time |
| Insurance renewal | 90 days | 60 and 30 days | Time to review cover and get quotes |
| Contract with a notice window | 60 days before the window opens | At opening; 14 days before it closes | Missing the window renews the contract |
| Licence with inspection or training | 120 days | 60 and 30 days | Prerequisites take time to book |

These are planning defaults; lengthen them when the owner or adviser asks.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Fill in a deadline from general knowledge | Cite the authority's page, or mark `UNVERIFIED` | Dates vary by place, entity and year |
| Set a yearly recurrence forever | Dated entries plus an annual re-verification | Rules and dates move |
| Remind on the due date only | Count back from the work required | The reminder arrives too late to act |
| "Finance" or "the team" as owner | One named person per row | Shared ownership is no ownership |
| Store tax IDs and passwords in the sheet | Record where they are kept | The register gets shared widely |
| File, pay or send invites for the owner | Prepare; the owner approves and acts | Filings are legal acts by the business |

## Verification checklist

- [ ] Jurisdiction, entity type, formation date and year end were asked for and recorded.
- [ ] Every category was considered; adviser review lists and event triggers are included.
- [ ] Each dated row cites an official source with URL or document, date read and the quoted rule.
- [ ] Each date shows its calculation; rows without an official source are `UNVERIFIED` and undated.
- [ ] Every row has one named owner, a preparer and reminders with enough lead time.
- [ ] No fees, thresholds, penalties or history were invented; no identifiers or credentials are stored.
- [ ] The owner approved the register; nothing was filed, paid or sent by the agent.
- [ ] A quarterly review and an annual source re-check are scheduled.

## Related

- Knowledge: `board-meetings`, `quotes-and-proposals`, `contract-review`, `financial-modeling`, `business-plan`, `people-operations`, `intellectual-property`, `gdpr-privacy`, `policy-drafting`, `spreadsheet-modeling`.
- Agents: `deep-researcher` (primary-source research), `compliance-auditor` (security and privacy frameworks only).
