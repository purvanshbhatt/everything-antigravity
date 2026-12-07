---
name: contract-drafting
disable-model-invocation: true
description: >-
  Drafts NDAs, MSAs, SOWs and simple commercial agreements from a term sheet or
  deal summary: document structure, clause skeleton, defined terms,
  cross-references, consistency checks and a blanks list of every open point.
  Use when the user asks to draft or prepare an agreement, turn a term sheet
  into a contract, or build a reusable template. Produces a draft for a
  licensed lawyer to review; not legal advice.
---

# Contract Drafting

Turn agreed commercial terms into a first draft a lawyer can finish quickly:
a clean structure, every term defined once and used consistently, every
cross-reference resolving, and every unknown shown as a visible blank instead
of a guess. The output is a starting point for legal review, never the signing
version.

**Ground rules.**

- **Not legal advice.** This is drafting support. Ask for the governing law and the as-of date before writing a clause, because both change what is valid. A licensed lawyer in that jurisdiction reviews anything that will be signed or relied on.
- **No invented authority.** Never cite a statute, regulation, case or "market standard" from memory. Cite only what was read at a primary or official source in this session, and mark everything else `[UNVERIFIED]`.
- **Confidential by default.** Term sheets, drafts and counterparty names may be confidential or privileged. Keep them in the workspace; do not send them to external services, search engines or online converters without the user's consent.

## When to use

- "Draft an NDA / MSA / SOW / consulting agreement from these terms."
- Turning an agreed term sheet, letter of intent or email thread into contract text.
- Building or cleaning a template: defined terms, numbering, cross-references, placeholders.
- Preparing a statement of work or order form under an existing master agreement.

## When not to use

- Reviewing or redlining paper the other side sent: `contract-review`.
- Public privacy notices and terms of service: `privacy-policy-and-terms`. Internal policies: `policy-drafting`.
- Choosing an open-source licence: `open-source-licensing`. Checking who owns the IP being licensed or assigned: `intellectual-property`.
- Regulated or high-stakes instruments (employment, consumer credit, securities, real estate, M&A, settlements): a lawyer drafts these. Offer a term summary with `legal-document-summary` instead.

## Workflow

1. **Intake.** Record the governing law and the courts or arbitration seat; the as-of date; each party's exact legal name, entity type, registration number and address; which side the user is on; the deal type; whose template leads; any precedent to follow; signing method and deadline.

   **Check:** The intake note contains no assumed values. Anything unknown is on the blanks list.

2. **Build the deal-terms table.** One row per commercial term, with its value and where it came from. Do not fill gaps with "typical" values; an unsettled term is `OPEN`.

   | Term | Value | Source | Status |
   | :--- | :--- | :--- | :--- |
   | Fees | 12,000 EUR per month | Term sheet, line 4 | agreed |
   | Liability cap | | not in sources | OPEN |

   **Check:** Every number, date, party and scope item in the sources appears in the table as `agreed`, `proposed by <party>` or `OPEN`.

3. **Choose the document set** from the table under Patterns and, when there is more than one document, state the order of precedence. If an executed master agreement already exists, read it with `view_file` first: the SOW must use its defined terms and may only vary it where it allows.

   **Check:** The plan names each document, its role and which one prevails on conflict.

4. **Lay out the skeleton.** Take headings from the [clause checklists](references/clause-checklists.md) and mark each clause `include`, `omit (reason)` or `counsel`. Fix the numbering scheme now (1, 1.1, (a), (i)) and keep schedules for detail that changes per deal: pricing, service levels, data processing.

   **Check:** No checklist clause is silently dropped, and every deal-terms row has a clause or schedule to live in.

5. **Write the definitions first,** following the rules under Patterns. Draft the party definitions, the subject matter ("Services", "Deliverables", "Confidential Information", "Purpose") and the time and money terms ("Effective Date", "Business Day", "Fees") before any operative clause.

   **Check:** Each definition is one sentence, contains no obligation, and does not rely on a term defined by reference back to itself.

6. **Draft the operative clauses** using the conventions under Patterns. Each obligation answers: who, must do what, by when, to what standard, with what consequence. Copy values from the deal-terms table; never retype them from memory. Follow a user-supplied precedent's wording where it fits and list each deliberate departure.

   **Check:** Every sentence that creates a duty has a named party as its subject and an active verb.

7. **Mark every unknown in the text.** Use `[OPEN: what is needed, who decides]` for commercial blanks, `[COUNSEL: question]` for legal judgement, and `[UNVERIFIED: source needed]` for any legal reference not yet read at source. Never leave an empty bracket or an invented value.

   **Check:** Each `OPEN` row from step 2 appears as a placeholder at the right clause.

8. **Run the consistency checks.** Mechanical first, then by reading.

   ```bash
   grep -nE '\[(OPEN|COUNSEL|UNVERIFIED)[^]]*\]' draft.md                 # placeholders
   grep -oE '"[A-Z][A-Za-z -]+" (means|has the meaning)' draft.md | sort | uniq -d   # defined twice
   grep -noE '(clause|Schedule|Annex|Exhibit) [0-9A-Z]+(\.[0-9]+)*' draft.md   # cross-references
   ```

   ```powershell
   Select-String -Path draft.md -Pattern '\[(OPEN|COUNSEL|UNVERIFIED)[^\]]*\]'
   Select-String -Path draft.md -Pattern '(clause|Schedule|Annex|Exhibit) [0-9A-Z]+(\.[0-9]+)*' -AllMatches
   ```

   Then confirm by reading: each defined term is used at least once and every capitalised term is defined; each cross-reference points to a clause that exists and says what the reference assumes; the survival clause lists only clauses that exist; party names, dates, amounts and currency match the table everywhere; notice details are complete; each schedule mentioned is attached and each attached schedule is mentioned.

   **Check:** A check log lists each test with pass, fail or fixed, and no cross-reference is unresolved.

9. **Deliver the draft with a cover note:** the blanks list, assumptions made, departures from the term sheet or precedent, and questions for counsel. Produce Word output with `docx-documents` so numbering and cross-references become real fields. Do not send the draft to the counterparty, start an e-signature envelope or mark anything as final; the user or their lawyer does that.

   **Check:** The first line says "Draft for legal review. Not legal advice", and the governing law and as-of date are stated.

## Patterns

### Document set

| Situation | Documents | Watch for |
| :--- | :--- | :--- |
| Sharing information before a deal | NDA, mutual unless only one side discloses | Purpose defined narrowly; term and survival period |
| Repeated projects with one counterparty | MSA plus one SOW per project | Order of precedence; what an SOW may vary |
| One small, one-off engagement | Single services agreement with a scope schedule | Do not import MSA machinery nobody will use |
| Purchase under existing terms | Order form referencing the terms by name and date | The referenced version must be fixed and retrievable |

### Definition rules

- Define a term once, in a definitions clause or at first use, never both. Mark it with quotation marks and bold where defined and capitalise it everywhere it is used.
- A definition says what a thing is. Rights, duties, prices and deadlines go in operative clauses.
- Do not define what is used once; write it out. Do not capitalise an ordinary word that is not defined.
- One term per concept and one concept per term: not "Services" in one clause and "Work" in another.
- Keep "includes" lists consistent, and say once in the interpretation clause how "including" is to be read.

### Drafting conventions

| Topic | Convention |
| :--- | :--- |
| Obligation | One verb throughout ("must" or "shall"), applied only to a party |
| Permission and discretion | "may"; a prohibition is "must not" |
| Dates and periods | "within 30 days after receipt"; define Business Day with a place; name the time zone for cut-offs |
| Money | Figures with an ISO currency code, stated once; say whether amounts exclude tax |
| Lists | Numbered sub-clauses; state whether the items are cumulative ("and") or alternative ("or"); avoid "and/or" |
| Standards of effort | "best", "reasonable" and "commercially reasonable" efforts or endeavours mean different things by jurisdiction: flag `[COUNSEL]` |
| Language | Short sentences, present tense, no "hereinafter", "aforesaid" or doubled synonyms |
| References | Clause number plus heading while drafting, so a renumbering error is visible |

### Blanks list

```markdown
| # | Clause | Blank | Type | Needed from | Default if none |
| 1 | 9.2 | Liability cap amount and basis | OPEN | Both parties | none: must be agreed |
| 2 | 14.1 | Whether the agreement must be executed as a deed | COUNSEL | Counsel | n/a |
```

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Fill a missing term with a "standard" value | Insert `[OPEN: ...]` and list it | An invented term reads as agreed and gets signed |
| Paste clauses from several templates | Use one base and adapt it | Mixed templates carry clashing definitions and numbering |
| Put obligations in recitals or definitions | Put them in operative clauses | Their effect there is uncertain and they are easy to miss |
| Write "the Supplier will be paid" | "The Customer must pay the Supplier" | Passive voice hides who owes the duty |
| Use two names for one thing | One defined term, used everywhere | Different words invite an argument that they mean different things |
| State that a clause is enforceable | Mark `[COUNSEL]` with the question | Enforceability depends on law and facts not verified here |
| Renumber by hand at the end | Use numbering fields and re-run the reference check | Stale cross-references are the most common drafting defect |
| Upload the draft to an online tool to convert or "polish" it | Convert locally, or ask first | The draft is confidential |

## Verification checklist

- [ ] Governing law, as-of date, parties and the user's side are recorded and appear in the draft.
- [ ] Every deal term traces to a source, or is on the blanks list.
- [ ] Each defined term is defined once and used; no undefined capitalised term remains.
- [ ] Every cross-reference, schedule reference and survival item resolves.
- [ ] Amounts, dates, names and currency are identical everywhere they appear.
- [ ] No legal authority is cited unless read at source; the rest is marked `[UNVERIFIED]`.
- [ ] Cover note lists blanks, assumptions, departures and questions for counsel.
- [ ] The draft is marked as a draft for legal review, and nothing was sent, signed or uploaded.

## Related

- Knowledge: `contract-review`, `legal-document-summary`, `privacy-policy-and-terms`, `intellectual-property`, `policy-drafting`, `docx-documents`, `editing`.
- Agents: `technical-writer` (plain-language pass), `compliance-auditor` (clause coverage against a required-terms list).
