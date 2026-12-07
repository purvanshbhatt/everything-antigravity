# Litigation support templates

Column sets for each working paper. The court's rules, the ESI or disclosure
protocol and the supervising lawyer's preferences override these: read them
first and adapt the columns. Keep each table as CSV or a spreadsheet so it can
be sorted and filtered; the Markdown below shows the columns only.

## Document index

```markdown
| Control no. | Family ID | File name | SHA-256 | Date | Author | Recipients (to, cc, bcc) | Custodian | Type | Pages | Source set |
| CTRL-000001 | FAM-0001 | 2024-03-02 price list.msg | <hash> | 2024-03-02 | <name> | <names> | <name> | Email | 2 | Client production 1 |
| CTRL-000002 | FAM-0001 | pricelist_v3.xlsx | <hash> | 2024-03-01 | <name> | - | <name> | Spreadsheet | 4 | Client production 1 |
```

## Coding protocol (one page)

1. Matter, date, version and the lawyer who approved it.
2. Fields and allowed values (copy the fields table from the skill).
3. Definitions with one included and one excluded example per value.
4. The issue list: code, short name, one-sentence description.
5. Rules: families (code the family together and note differences), duplicates (same coding), drafts, foreign-language documents, unreadable files.
6. Escalation: what goes to the lawyer, how, and how fast.
7. Quality check: sample size, who re-reviews, how disagreements are settled.

## Coding sheet

```markdown
| Control no. | Responsiveness | Privilege | Basis | Confidentiality | Issues | Significance | Reason | Coder | Date | Status |
| CTRL-000001 | Responsive (Request 4) | None | - | Confidential | PRICE, NOTICE | Key | First notice of the price change | agent | 2026-03-02 | proposed |
```

`Status` moves from `proposed` to `confirmed` only when the lawyer signs off.

## Privilege log

```markdown
| Entry | Control no. | Date | Type | Author (role) | Recipients (role) | Privilege claimed | Description | Withheld or redacted |
| 1 | CTRL-000147 | 2024-05-11 | Email | <name> (in-house counsel*) | <name> (CFO) | <basis in the court's terms> | Email giving legal advice on a supply contract dispute | Withheld |
| 2 | CTRL-000148 | 2024-05-10 | Draft letter | <name> (outside counsel*) | - | <basis> | Draft letter prepared by counsel, attached to entry 1 | Withheld |
```

- Mark lawyers with an asterisk and keep a separate list of names, roles and employers.
- Give every recipient, including copied and blind-copied ones.
- One entry per document; attachments get their own entry.
- For redacted documents, state which part is redacted.
- Some courts allow categorical or metadata-only logs; use them only when the rules or an agreement say so.

Review flags to raise with the lawyer before the log goes out:

| Flag | Why it matters |
| :--- | :--- |
| No lawyer among author or recipients | The basis may be missing or may rest on another doctrine |
| Third party outside the client and its lawyers received it | Possible waiver |
| Lawyer copied on a business discussion | Purpose may not be legal advice |
| Document forwarded on later | Later disclosure may affect the claim |
| Date before the dispute was anticipated | Affects protection for litigation materials |

## Chronology

```markdown
| Date | Precision | Time (zone) | Event (neutral) | People | Source (control no., page) | Issues | Status | Significance (separate from fact) |
| 2024-03-02 | exact | 14:10 (UTC+1) | A emailed B a revised price list effective 1 April | A, B | CTRL-000001, p 1 | PRICE | undisputed | First written notice of the change |
| 2024-03 | approx | - | B says she objected by telephone | A, B | Witness statement of B, para 12 | NOTICE | disputed by defendant | No written record found |
```

Undated documents:

```markdown
| Control no. | Description | Evidence of date | Likely range |
```

## Examination outline

```markdown
Witness: <name, role>   Type: deposition | cross-examination | interview
Purpose: <what this examination must achieve, in two lines>
Exhibits for this session: <exhibit numbers>

### Topic 1: <topic>  (issue: <code>)
| # | Fact to establish | Document (control no., pinpoint) | Question line | Supported answer and source | If the answer differs |
| 1 | B received the price list on 2 March | CTRL-000001, p 1 | Show the email; ask when it was received | Received 2 March (CTRL-000001 header) | Show the read receipt, CTRL-000009 |

Housekeeping: background, documents reviewed before testifying, earlier statements.
Open points for the lawyer: <strategy, order, what not to ask>
```

A preparation outline for the team's own witness lists topics and the
documents to re-read. It contains no suggested answers.

## Exhibit list

```markdown
| Exhibit | Description (neutral) | Control or Bates range | Date | Sponsoring witness | Purpose or issue | Confidentiality | Objection | Ruling |
| P-1 | Email from A to B attaching revised price list | CTRL-000001 to CTRL-000002 | 2024-03-02 | A | PRICE | Confidential | | |
```

Reconciliation before handover:

| Check | Method |
| :--- | :--- |
| Every exhibit cited in outlines and briefs is listed | Compare the exhibit numbers in each document with the list |
| Every listed exhibit exists and is complete | Open each file; compare the page count with the index |
| No listed exhibit is coded privileged | Join the list to the coding sheet on control number |
| Numbering follows the court's scheme and has no gaps or repeats | Sort and scan |
| Designations and redactions are applied to the copies in the bundle | Open each copy |

## Handover note

```markdown
Matter / court / case number · As of <date> · Prepared for <supervising lawyer>
Covers: index v<n>, <count> documents, sets <...>
Products: index, coding sheet (proposed), QC note, privilege log (draft), chronology, outlines, exhibit list
Not reviewed: <sets, unreadable files, foreign-language documents>
Questions for the lawyer: <privilege escalations, conflicts between sources, missing documents>
Nothing has been produced, served, filed or sent.
```
