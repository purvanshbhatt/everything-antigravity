---
name: litigation-support
disable-model-invocation: true
description: >-
  Supports litigation teams with case chronologies, document review coding
  protocols, privilege logs, deposition and witness outlines and exhibit
  lists, each tied to document control numbers and pinpoint sources. Use when
  organizing a case file, preparing for disclosure or discovery, a deposition,
  hearing or trial, or checking a privilege log or exhibit list for gaps.
  Work product for a supervising lawyer; not legal advice.
---

# Litigation Support

Build the working papers a litigation team runs on: an index of the documents,
consistent review coding, a privilege log, a sourced chronology, examination
outlines and an exhibit list. Each product points back to a document control
number and a page, so the supervising lawyer can check any line in seconds.

**Ground rules.**

- **Not legal advice.** These are drafts for a supervising lawyer, who makes every privilege, relevance and strategy decision. Procedure differs by court and changes over time: ask for the jurisdiction, the court or tribunal, the stage of the case and the as-of date, and read the orders that govern the case before starting.
- **Never invent facts or authority.** Every chronology entry, log line and outline point cites a document in the file. No case, rule, statute or quotation is added from memory; a rule is cited only after it was read at the court's or legislature's official source, otherwise it is marked `unverified`.
- **Confidential and privileged.** Case files hold privileged and protected material, and disclosure outside the team can waive privilege or breach a court order. Keep everything local; do not send documents, extracts or names to external services without the user's consent.

## When to use

- Indexing and hashing a new document set before review.
- Drafting a coding protocol and applying first-pass review coding.
- Building or checking a privilege log.
- Building a chronology of events from documents and testimony.
- Deposition, cross-examination or witness-interview outlines.
- Exhibit lists and bundles for a hearing or trial.

## When not to use

- Researching the law or writing a memo: `legal-research-memo`.
- Summarizing one filing or judgment: `legal-document-summary`.
- Citation format and tables of authorities for a brief: `legal-citations`.
- Extracting fields from thousands of documents into a database: `structured-extraction`.
- Deciding whether a document is privileged, what to produce, or what to ask a witness: the supervising lawyer.

## Workflow

1. **Intake.** Record the matter, court, case number, stage and as-of date; the parties and every lawyer and law firm acting for each (needed to spot privileged communications); the supervising lawyer; and the governing documents: scheduling order, protective or confidentiality order, ESI or disclosure protocol, and the court's rules on privilege logs and exhibit lists. Ask which tools are approved for this matter and whether a clawback order or agreement is in place.

   **Check:** The intake note lists the governing orders with their dates and says which were read.

2. **Preserve and index.** Never edit, rename, delete or "tidy" source documents; a litigation hold may apply. Work on a copy and record a hash of every original.

   ```bash
   find originals -type f -exec sha256sum {} + > hashes.sha256
   ```

   ```powershell
   Get-ChildItem originals -File -Recurse | Get-FileHash -Algorithm SHA256 | Export-Csv hashes.csv -NoTypeInformation
   ```

   Build the index: control number (the production or Bates number if one exists, otherwise an internal ID such as `CTRL-000001`), file name, hash, date, author, recipients, custodian, document type, page count, and family (an email and its attachments share a family ID).

   **Check:** The index row count equals the file count, and re-running the hash command shows no changes.

3. **Agree the coding protocol, then code.** Write a one-page protocol from the fields table under Patterns: allowed values, a definition and example for each, the issue list, and rules for families, duplicates, foreign-language and unreadable documents. The supervising lawyer approves it. Apply it as *proposed* coding with a one-line reason per document. Anything that might be privileged is coded `potentially privileged` and escalated, never decided.

   A term screen finds candidates only; it over- and under-includes:

   ```bash
   grep -rliE 'privileged|legal advice|attorney|counsel|solicitor|@<law-firm-domain>' working/text/
   ```

   **Check:** Every document has a value in every required field, and duplicates and family members carry consistent coding or a noted reason for the difference.

4. **Quality-check the coding.** Re-review a random sample, and all documents where coding conflicts across duplicates or within a family. Report the disagreement rate and the corrected rules to the lawyer.

   **Check:** A QC note records sample size, conflicts found and how each was resolved.

5. **Draft the privilege log** from documents the lawyer has marked withheld or redacted, in the format the court's rules or the ESI protocol require (see [templates](references/templates.md)). Each entry describes the document well enough to assess the claim without revealing the advice. Log attachments separately from their parent email. Flag for the lawyer any entry with no lawyer involved, a third party among the recipients, or a mainly business purpose.

   **Check:** Every withheld or redacted document has exactly one log entry; names resolve to a role list that marks the lawyers; no description discloses the substance.

6. **Build the chronology.** One event per row with date, neutral description, people, source (control number and page or paragraph), issue tags and whether it is disputed. Follow the chronology rules under Patterns.

   **Check:** No row lacks a source, and every "key" coded document appears in at least one row or is listed as not used.

7. **Draft examination outlines.** For each witness: the purpose of the examination, topics in order, and under each topic the facts to establish, the documents to show (control number and pinpoint), question lines, the answer the documents support with its source, and follow-ups if the answer differs. List the exhibits for the session. A witness-preparation outline lists topics and documents to review only; it never scripts testimony or suggests answers.

   **Check:** Each topic ties to a pleaded issue, and every document reference resolves to the index.

8. **Compile the exhibit list** in the court's required format: exhibit number, neutral description, control or Bates range, date, sponsoring witness, purpose, and blank columns for objections and rulings.

   **Check:** Every exhibit cited in an outline or brief is on the list; every listed exhibit exists with the stated page count; none is coded privileged; confidentiality designations and redactions are applied.

9. **Cross-check and hand over.** Reconcile the products against each other and the index, list open questions, and deliver to the supervising lawyer. Do not serve, file, produce or send anything to a court, opponent, witness or vendor.

   **Check:** The handover note states the as-of date, the document set covered (index version and count), what was not reviewed, and that all coding and privilege entries are proposals.

## Patterns

### Review coding fields

| Field | Values | Notes |
| :--- | :--- | :--- |
| Responsiveness | Responsive, Not responsive, Needs lawyer review | Name the request or issue it responds to |
| Privilege | None, Potentially privileged, Withhold, Redact | The last two are set by the lawyer only |
| Privilege basis | Per jurisdiction, for example lawyer-client communications or material prepared for litigation | Use the court's own terms |
| Confidentiality | Tiers from the protective order | Never invent a tier |
| Issues | Codes from the agreed issue list | Several allowed |
| Significance | Key, Relevant, Routine | Give the reason for Key |
| Reason | One line | Makes QC possible |

### Privilege log descriptions

| Weak or unsafe | Better |
| :--- | :--- |
| "Email re legal matters" | "Email from in-house counsel to the CFO giving legal advice on a supply contract dispute" |
| "Email in which counsel advises that the claim will probably fail" | The same description as above: the advice itself stays out |
| "Attachment" | "Draft letter prepared by outside counsel, attached to the entry above" |

### Chronology rules

- Facts, not argument: "A emailed B the revised price list", not "A concealed the price increase". Significance goes in its own column.
- Dates in ISO form with their precision: exact, approximate, or a range. State the time zone when times matter and the sources differ.
- When sources conflict, keep both rows and mark the conflict; do not pick one.
- Mark each row `undisputed`, `disputed by <party>` or `unknown`.
- Undated documents go on a separate list with the evidence for their likely date.
- Do not calculate limitation or filing deadlines. Record the triggering date and the rule's text and leave the calculation to the lawyer.

### Document numbering

Control numbers are a fixed prefix and a zero-padded number, one per page for
produced documents (for example `ABC0001234`), and never reused. Cite a range
for a multi-page document and a single page for a pinpoint.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Rename, convert or delete originals | Hash them and work on copies | Altered originals damage authenticity and may breach a hold |
| Decide that a document is or is not privileged | Code `potentially privileged` and escalate | Privilege is a legal judgement, and a wrong call can waive it |
| Describe the advice in the privilege log | Describe author, recipients, date, type and general subject | The log itself is given to the opponent |
| Write argument into the chronology | Neutral facts, with significance in a separate column | A slanted chronology cannot be trusted or shared |
| Add an event "everyone knows" without a source | Find the document or mark it `unsourced` for the lawyer | Unsourced facts fail at the hearing |
| Script a witness's answers | List topics and documents only | Coaching testimony is improper |
| Upload case documents to an external tool | Stay in approved tools | Waiver of privilege and breach of protective orders |
| Compute a court deadline as a firm date | Give the rule and the trigger date to the lawyer | Counting rules differ by court |
| Keep reading a document that looks like the other side's privileged material | Stop and tell the supervising lawyer | Professional rules may require notice and return |

## Verification checklist

- [ ] Jurisdiction, court, stage, as-of date and governing orders are recorded.
- [ ] Originals are untouched; hashes and the index match the file count.
- [ ] The coding protocol is lawyer-approved; every document is fully coded; the QC sample is done.
- [ ] Every withheld or redacted document has one privilege-log entry that reveals no advice.
- [ ] Every chronology row has a date, a neutral description and a pinpoint source.
- [ ] Outlines tie topics to issues and documents to control numbers; no answers are scripted.
- [ ] The exhibit list reconciles with the outlines, the index and the privilege coding.
- [ ] No rule or authority is cited unless read at an official source.
- [ ] Nothing was sent, served, filed or uploaded, and all privilege calls are marked as proposals.

## Related

- Knowledge: `legal-document-summary`, `legal-research-memo`, `legal-citations`, `structured-extraction`, `pdf-toolkit`, `knowledge-management`.
- Agents: `data-analyst` (coding consistency and QC statistics on the index).
