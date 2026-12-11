---
name: startup-data-room
disable-model-invocation: true
description: >-
  Builds and maintains a startup data room for investor diligence: a numbered
  folder structure, the document list by stage from pre-seed to Series A,
  redaction of personal and customer data, staged per-recipient access, an
  access log and a refresh routine. Use when a founder is preparing for
  diligence, has been asked for a data room, or is auditing an existing one.
  Not legal, tax or financial advice.
---

# Startup Data Room

A data room is the set of documents an investor reads to confirm what the pitch
claimed. A good one is small, current, consistent with the deck and opened in
stages. This skill produces the index, the gap list, the redaction plan and the
access log. The founder chooses the storage tool and grants every access.

**Ground rules.** This is not legal, tax or financial advice. What must be
disclosed, what may be shared under customer and employee confidentiality, and
how personal data is handled differ by jurisdiction; ask for it and flag those
items for a lawyer or accountant. Never create, backdate or "tidy up" a
document to fill a gap: report it as missing. Numbers come from the founder's
own records. Read files locally; do not upload or paste confidential documents
into any external service without the founder's consent.

## When to use

- "An investor asked for our data room", "what goes in a data room at seed?".
- Preparing for diligence before or during a round.
- Auditing an existing folder for gaps, stale files and oversharing.
- Deciding what to redact and who gets which level of access.

## When not to use

- Writing the deck: `pitch-deck`.
- Building the financial model that goes into the room: `financial-modeling`.
- Running the round and the investor pipeline: `fundraising-process`.
- Fixing missing company documents (IP assignments, share records): `startup-incorporation-checklist`, then a lawyer.
- Reviewing a contract's terms: `contract-review`.
- Security questionnaires and audit evidence: `soc2-compliance`.

## Workflow

1. **Scope the room.** Ask for the stage and round, the jurisdiction, who will read it (angels, a lead fund, their lawyers), the storage tool the founder has chosen, and the local folder that holds the source documents.

   **Check:** The founder has named the tool, the audience and one owner who keeps the room current.

2. **Inventory what exists.** Use `list_dir` and `find_by_name` on the folder the founder points to; open files with `view_file` only where the founder agrees. Build an index with one row per document: path, title, date, signed or draft, owner, status (present, missing, stale, needs redaction).

   **Check:** Every file in the source folder appears in the index, and no file was opened outside the agreed folder.

3. **Lay out the folders.** Use the numbered structure below so every recipient sees the same order. Name files `<date>_<document>_<version>` with ISO dates, and keep one index file at the top.

   **Check:** A reader can find the cap table and the latest financials in two clicks.

4. **Fill by stage.** Use the stage table to mark each item required, useful or not yet. Do not pad the room: at pre-seed a dozen documents is normal. List every required item that is missing, with an owner and a date.

   **Check:** The gap list exists, and each gap is either assigned or explicitly accepted by the founder as "not available, will say so".

5. **Classify and redact.** Put every document in one access tier (table below). Then redact: personal data, bank and identity numbers, named salaries, and customer names where the contract has a confidentiality clause. Redact by removing the content and exporting a flattened copy, not by drawing a box over text. Strip comments, tracked changes, hidden sheets and file metadata. Keep the unredacted original outside the room.

   **Check:** In the redacted copy, select-all and copy-paste reveals nothing hidden, and a search for the redacted names returns no hits.

6. **Check consistency.** Compare the deck, the model, the metrics sheet and the room. The same metric must have the same value, definition and date everywhere. The cap table must sum to 100 percent fully diluted and match the signed share and option documents.

   **Check:** A written list of every mismatch exists, and each one is fixed at the source or explained in a note.

7. **Set access.** Grant access per named person, never by a public or "anyone with the link" share. Prefer view-only, downloads off and watermarking where the tool supports them, and set an expiry. Record every grant in the access log before it is made. Many early-stage investors will not sign a confidentiality agreement, so decide with counsel what stays in the Restricted tier instead.

   **Check:** The tool's sharing list matches the access log line for line.

8. **Open in stages.** Tier 1 after a serious first meeting, Tier 2 when an investor is in active diligence, Tier 3 only on specific request and after counsel agrees. Each step up is confirmed by the founder.

   **Check:** No recipient has a tier higher than their pipeline stage justifies.

9. **Keep it current.** While a round is live, refresh financials and metrics monthly and note every change in a changelog. Revoke access when an investor passes and when the round closes. At closing, archive a dated, read-only snapshot of exactly what investors saw; counsel may need it later.

   **Check:** The changelog's latest entry is under a month old during a round, and the access log has a revoke date for every pass.

## Reference

### Folder structure

| Folder | Contents |
| :--- | :--- |
| `00 Index` | Index, changelog, contact for questions |
| `01 Company` | Formation documents, articles or bylaws, board and shareholder approvals, organisation chart |
| `02 Cap table and equity` | Cap table, share and option records, convertible instruments, option plan |
| `03 Financials` | Historical accounts, management accounts, model, bank summary, debt |
| `04 Metrics` | KPI sheet with definitions, cohorts, pipeline summary |
| `05 Product and technology` | Product overview, architecture summary, roadmap, security summary |
| `06 Customers and commercial` | Customer list (possibly anonymised), key contracts, pricing, partner agreements |
| `07 Team` | Founder and key-hire bios, employment and contractor agreement templates, headcount plan |
| `08 Intellectual property` | IP assignment agreements, trademarks, patents, domain list, open-source inventory |
| `09 Legal and compliance` | Material contracts, licences, disputes, privacy and regulatory documents, insurance |
| `10 Round` | Deck, use of funds, term sheet and round documents when they exist |

Source code, credentials, raw customer data and production exports never go in the room. If technical diligence asks for a code review, arrange a supervised session instead.

### Documents by stage

| Item | Pre-seed | Seed | Series A |
| :--- | :--- | :--- | :--- |
| Deck and one-page summary | Required | Required | Required |
| Formation documents and cap table | Required | Required | Required |
| Founder IP assignments and vesting | Required | Required | Required |
| Convertible instruments already signed | If any | Required | Required |
| Financial model and use of funds | Simple | Required | Required, with scenarios |
| Historical accounts and bank summary | If any | Required | Required, accountant-prepared |
| KPI sheet with definitions | If any data | Required | Required, with cohorts |
| Customer list and key contracts | Letters of intent or pilots | Top customers | Full list, key contracts, churned accounts |
| Employment and contractor agreements | Templates | Templates and key hires | All, plus option grants |
| Security, privacy and compliance | Not yet | Summary | Policies, audits, data processing terms |
| Board minutes and approvals | Formation only | Since formation | Complete |
| Disputes, debts, related-party dealings | Disclose if any | Disclose if any | Disclose if any |

Treat this as a starting list; the lead investor's request list and counsel's advice override it.

### Access tiers

| Tier | Opened when | Typical contents |
| :--- | :--- | :--- |
| 1 Overview | After a serious first meeting | Deck, summary, product overview, KPI summary, team bios |
| 2 Diligence | Active diligence or a term sheet | Model, accounts, cap table, anonymised customer data, IP and formation documents |
| 3 Restricted | Specific request, counsel agrees | Unredacted contracts, named customers, employee records, detailed security material |

### Access log columns

Recipient name, firm, email, tier, folders granted, permission (view or download), granted on, granted by, expiry, revoked on, notes. Keep the log outside the room itself.

### Redaction quick list

| Material | Action |
| :--- | :--- |
| Employee identity numbers, home addresses, health or family details | Remove |
| Salaries by name | Replace with role and band until Tier 3 |
| Customer names under confidentiality | Replace with "Customer A" and a sector, or ask the customer |
| Bank account numbers, signatures on spare pages | Remove |
| API keys, passwords, tokens anywhere in a document | Remove and rotate the secret |
| Personal data of end users | Never include; give aggregates |

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Share one "anyone with the link" folder | Named, per-person access with a log | Links get forwarded and cannot be traced or revoked |
| Dump every file the company has | Curate by stage and tier | Noise hides gaps and overshares confidential data |
| Cover text with a black rectangle | Remove the content and flatten the export | Text under shapes can be copied out |
| Recreate or backdate a missing document | List the gap and tell counsel | Fabricated records are misrepresentation |
| Let the deck and the room disagree | Reconcile numbers before opening | Mismatches found in diligence cost trust and time |
| Put customer contracts in Tier 1 | Summaries first; originals in Tier 3 with counsel's approval | Many contracts forbid disclosure |
| Leave access open after a pass | Revoke and log the date | Former prospects may back a competitor later |
| Upload files to a new tool for convenience | Use the tool the founder chose, with consent | Each extra copy is another place to leak |

## Verification checklist

- [ ] Jurisdiction was asked; disclosure, confidentiality and personal-data questions are flagged for a lawyer.
- [ ] The index lists every document with date, status and owner; missing items are reported, not invented.
- [ ] Every document has an access tier; redactions are real removals and metadata is stripped.
- [ ] The same metric has the same value, definition and date in the deck, model and room.
- [ ] The cap table sums to 100 percent and matches signed documents.
- [ ] Access is per named person; the tool's sharing list matches the access log.
- [ ] No secrets, source code or raw personal data are in the room.
- [ ] Each grant and each tier increase was confirmed by the founder.
- [ ] A refresh date, a changelog and a revoke routine exist.

## Related

- Knowledge: `fundraising-process`, `pitch-deck`, `startup-incorporation-checklist`, `founder-equity-and-vesting`, `runway-and-burn-planning`, `financial-modeling`, `contract-review`, `gdpr-privacy`, `soc2-compliance`, `investor-updates`.
- Agents: `compliance-auditor`, `security-guard`.
