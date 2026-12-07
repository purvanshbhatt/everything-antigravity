---
name: legal-document-summary
disable-model-invocation: true
description: >-
  Summarizes contracts, pleadings, filings, orders and judgments with a
  pinpoint reference for every statement: parties, key terms, obligations and
  deadlines tables, holdings and disposition, plus a list of what is missing,
  unclear or not reviewed. Use when the user asks to summarize, digest or brief
  a legal document, extract obligations or dates, or prepare a case brief. Not
  legal advice; a lawyer checks anything relied on.
---

# Legal Document Summary

Produce a neutral summary a reader can trust without rereading the document,
because every line points to the clause, paragraph or page it came from. The
summary reports what the document says, separates that from inference, and is
explicit about what is absent or was not reviewed.

**Ground rules.**

- **Not legal advice.** A summary describes a document; it does not say what the document means in law. Record the jurisdiction (governing law or court) and the document date, and ask for them when the document does not show them. A licensed lawyer checks anything that will be relied on.
- **Nothing invented.** Every statement comes from the text in front of you, with a pinpoint. Do not add cases, statutes, quotations or "usual" terms from memory. If the document cites an authority, report that it does; do not vouch for the authority unless it was read at a primary source.
- **Confidential by default.** Client documents may be privileged. Read and convert them locally; do not send them to external services, online OCR or converters without the user's consent.

## When to use

- "Summarize this agreement / complaint / order / judgment."
- Extracting obligations, payment terms, notice periods and deadlines into tables.
- Case briefs for study or for a research file.
- Digesting a set of filings so a lawyer can decide what to read in full.
- Checking whether a bundle is complete: missing exhibits, pages or signatures.

## When not to use

- Risk ratings, redlines and negotiation points on a contract: `contract-review`.
- Whether a judgment is still good law, or what the law is on a question: `legal-research-memo`.
- Coding thousands of documents for a case, or building a chronology: `litigation-support`.
- Field extraction at volume into JSON or a database: `structured-extraction`.
- Drafting the next document: `contract-drafting`.

## Workflow

1. **Intake.** Record who the summary is for, what they will do with it, the length wanted (one line, one page, full tables), which party's perspective matters if any, the jurisdiction and the as-of date.

   **Check:** A scope line exists: "Summary of <document> for <reader> to <purpose>, under <law or court>, as of <date>."

2. **Inventory the file.** List each document with its title, date, page count, version and signature status. Note scans, redactions, handwriting and anything referred to but not provided (schedules, exhibits, earlier orders, amendments).

   ```bash
   pdfinfo agreement.pdf                         # page count and metadata
   pdftotext -layout agreement.pdf agreement.txt # keeps columns and page breaks
   ```

   For scanned pages, OCR locally as described in `pdf-toolkit` and record that the text is OCR output; check every number and date against the page image.

   **Check:** The inventory shows pages received against pages expected, and which items are missing.

3. **Classify and pick the template.** Choose the extraction list for the document type from the table under Patterns. A bundle gets one summary per document plus a short overview.

   **Check:** Each document has a type and a template.

4. **Map the structure.** Record headings, clause or paragraph numbering and page ranges. For long documents work section by section from this map so nothing is skipped, and keep the map as the coverage ledger.

   **Check:** Every page falls inside a mapped section.

5. **Extract with pinpoints.** For each template item write what the document says, in plain words, followed by its reference: clause and page for contracts, paragraph for pleadings and judgments, page and line for transcripts. Say whether page numbers are the printed ones or PDF positions. Label each line `stated`, `inferred` (say from what) or `not addressed`. Quote only the operative words that matter, exactly.

   **Check:** No line lacks a pinpoint, and no `inferred` line is written as fact.

6. **Build the obligations and deadlines tables** in the formats below. Record each deadline as the document words it. Calculate a calendar date only when the anchor date is in the document, and show the arithmetic and the counting assumption. Do not calculate court, limitation or appeal deadlines: give the text and flag it for the lawyer, because counting rules, holidays and service methods change the result.

   **Check:** Every "shall", "must", "agrees to" and "within N days" in the text is either in a table or deliberately left out with a reason.

   ```bash
   grep -noiE '\b(shall|must|agrees? to|is required to|may not|no later than|within [0-9]+)\b' agreement.txt
   grep -noE '[0-9]{1,2} [A-Z][a-z]+ [0-9]{4}|[A-Z][a-z]+ [0-9]{1,2}, [0-9]{4}|[0-9]{4}-[0-9]{2}-[0-9]{2}' agreement.txt
   ```

   ```powershell
   Select-String -Path agreement.txt -Pattern '\b(shall|must|agrees? to|is required to|may not|no later than|within [0-9]+)\b' -AllMatches
   ```

7. **List what is missing or unclear.** Use the checklist under Patterns. Report gaps as facts ("no limitation of liability clause was found") without saying whether that is good or bad.

   **Check:** The section exists even when empty, and then says "nothing identified".

8. **Verify.** Re-open the source for every row of the tables and every figure, date and name in the summary. Compare the dates and amounts found by search with those in the summary. Walk the coverage ledger: each section is summarized or marked "no substantive content".

   **Check:** A verification note records rows checked, mismatches fixed and sections not reviewed.

9. **Deliver** in the output format, shortest layer first. Offer follow-ups (a review memo, a chronology, calendar reminders) but create nothing outside the workspace without the user's confirmation.

   **Check:** The summary opens with the not-legal-advice line, the document identity and version, and the list of anything not reviewed.

## Patterns

### What to extract by document type

| Type | Extract |
| :--- | :--- |
| Contract | Parties and roles, dates, term and renewal, price and payment, each side's main obligations, termination, liability and indemnities, IP, confidentiality, governing law and disputes, unusual terms, signature status |
| Claim, complaint, defence | Court and case number, parties, filing date, each claim or defence with the facts alleged for it, relief sought, counterclaims. Report these as allegations, not facts |
| Motion, application, brief | Who asks for what, the legal standard they assert, arguments in order, evidence relied on, hearing or response dates |
| Order or judgment | Court, judges, date, citation, procedural history, issues, holding on each issue, reasoning, disposition, what each party must do and by when, costs, separate opinions |
| Notice or regulatory filing | Sender, recipient, date, what is required or asserted, response deadline as worded, consequences stated |

For a judgment, keep the court's decision on each issue apart from remarks made
in passing, and summarize dissents separately. Whether the judgment was
appealed or later overruled is "not checked" unless verified at source.

### Obligations table

```markdown
| # | Who | Must do or must not do | Trigger or condition | When | Consequence stated | Ref |
| 1 | Supplier | Deliver monthly service report | Each calendar month | Within 5 Business Days after month end | Service credit (cl 7.4) | cl 7.2, p 9 |
```

### Deadlines table

```markdown
| # | Event | As worded | Anchor date | Calculated date and assumption | Ref |
| 1 | Non-renewal notice | "not less than 90 days before the end of the Initial Term" | Initial Term ends 2027-03-31 (cl 2.1) | 2026-12-31; calendar days, counted back from the end date; confirm counting rule | cl 2.3, p 3 |
```

### What is missing: checklist

- Signature blocks unsigned or undated; blanks or brackets left in the text.
- Page-number gaps; schedules, exhibits or amendments referred to but not provided.
- Capitalised terms used but never defined; cross-references to clauses that do not exist.
- Provisions that conflict with each other, with the clause numbers of both.
- Clauses a document of this type usually has that were not found.
- Illegible, redacted or OCR-doubtful passages, with page numbers.
- For court documents: later history, related orders and whether deadlines have passed are not known from the document itself.

### Output format

```markdown
# Summary: <document title>, <date or version>
Not legal advice. Describes the document only. Law or court: <...>. As of: <date>.
Not reviewed: <missing or unreadable items>

## In one line
## Key points            <5-8 bullets, each with a reference>
## Key terms or holdings <table from the type template>
## Obligations           <table>
## Deadlines             <table>
## Missing or unclear
## Verification note     <rows checked, coverage, OCR caveats>
```

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Summarize without references | Pinpoint every line | An unreferenced summary cannot be checked, so it cannot be relied on |
| Paraphrase operative words loosely ("must try to") | Quote the operative phrase exactly | Small wording differences change the obligation |
| Present a party's allegations as facts | Write "the claimant alleges" | Pleadings are assertions, not findings |
| Fill a silent point with the usual position | Write "not addressed" | Readers treat the summary as the document |
| Compute a court deadline and state it as the date | Give the text and flag it for the lawyer | Counting rules vary by court and a wrong date is costly |
| Summarize only the main body | Inventory and cover schedules, exhibits and amendments | Operative terms often sit outside the main body |
| Add opinions on fairness or enforceability | Keep the summary neutral; offer a review separately | A different task with different checks |
| Upload a scan to an online OCR service | OCR locally, or ask first | The document is confidential |

## Verification checklist

- [ ] Document identity, version, page count and signature status are recorded.
- [ ] Jurisdiction or court and the as-of date are stated.
- [ ] Every line has a pinpoint and is labelled stated, inferred or not addressed.
- [ ] Obligations and deadlines tables were checked row by row against the source.
- [ ] No court or limitation deadline was calculated as a firm date.
- [ ] Missing, conflicting and unreadable items are listed.
- [ ] Every section in the structure map is covered or marked as having no substantive content.
- [ ] No authority is vouched for unless read at a primary source.
- [ ] The summary states it is not legal advice, and nothing left the workspace without consent.

## Related

- Knowledge: `contract-review`, `contract-drafting`, `legal-research-memo`, `litigation-support`, `legal-citations`, `pdf-toolkit`, `structured-extraction`.
- Agents: `compliance-auditor` (checking a summary against a required-terms list).
