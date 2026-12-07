---
name: legal-citations
disable-model-invocation: true
description: >-
  Formats and checks legal citations in Bluebook, OSCOLA and neutral citation
  styles: full and short forms, pinpoints, signals, footnote cross-references,
  tables of authorities and bibliographies, plus a resolve check that each
  cited case, statute and regulation exists at an official source and matches
  its citation. Use when cite-checking a brief, memo, article or thesis, or
  converting between styles. Not legal advice.
---

# Legal Citations

A citation makes two promises: the authority exists where the citation says,
and it supports the sentence it is attached to. This skill inventories every
citation in a document, resolves each against an official source, puts it into
the required style, and builds the table of authorities, reporting anything
that could not be confirmed instead of smoothing it over.

**Ground rules.**

- **Not legal advice.** Cite-checking is editorial support. Citation rules depend on the court, journal or institution and on the edition of the style guide: ask for the jurisdiction, the forum, the style and edition, and the as-of date. A licensed lawyer or the responsible author signs off before filing or submission.
- **Never invent or "repair" a citation.** No volume, page, year, court, paragraph or quotation is supplied from memory. A citation is corrected only from the source itself, read in this session. If an authority cannot be found it is reported as `not found`, never replaced with a plausible one.
- **Confidential by default.** Unfiled briefs, client memos and drafts are confidential and may be privileged. Check citations by looking up the cited authorities, not by uploading the document to an external service, unless the user consents.

## When to use

- Cite-checking a brief, memo, article, dissertation or moot submission.
- Putting citations into Bluebook, OSCOLA or a court's neutral-citation format, or converting between them.
- Building or updating a table of authorities, table of cases or bibliography.
- Fixing short forms and footnote cross-references after heavy edits.
- Confirming that every cited authority resolves before filing.

## When not to use

- Finding authorities or analysing the law: `legal-research-memo`.
- Summarizing the cited documents: `legal-document-summary`.
- Academic citations in APA, MLA or Chicago and reference-manager hygiene: `literature-review`.
- Prose editing beyond citations: `editing`.
- Whether an authority should be cited at all, or which signal the argument deserves: the author.

## Workflow

1. **Intake.** Record the style guide and edition, the document type (court filing, academic piece, internal memo), the court or journal and its own rules (word limits, required parallel or neutral citations, table format), the jurisdiction and the as-of date. Ask for any house style sheet; it overrides the general guide.

   **Check:** A style line exists: "<Guide, edition> as modified by <court or journal rules>, for <document type>."

2. **Inventory every citation.** Extract each one to a cite table with its location, text as written and the proposition it supports. Pattern searches find candidates; a read-through finds the rest (statutes cited by name, secondary sources, record references).

   ```bash
   grep -noE '[0-9]{1,3} (U\.S\.|S\. ?Ct\.|F\.(2d|3d|4th)?|F\. ?Supp\.( ?[23]d)?) [0-9]{1,4}' brief.txt   # US reporters
   grep -noE '[0-9]{1,2} (U\.S\.C\.|C\.F\.R\.) §§? ?[0-9][0-9A-Za-z.-]*' brief.txt                        # US code and regulations
   grep -noE '\[(18|19|20)[0-9]{2}\] ([0-9]+ )?[A-Z][A-Za-z]+( [A-Za-z]+)? [0-9]+' article.txt            # square-bracket year citations
   grep -noE '\b([Ii]d\.|[Ii]bid|supra)|\(n [0-9]+\)' brief.txt                                           # short forms and cross-references
   ```

   ```powershell
   Select-String -Path article.txt -Pattern '\[(18|19|20)\d{2}\] (\d+ )?[A-Z][A-Za-z]+( [A-Za-z]+)? \d+' -AllMatches -CaseSensitive
   ```

   **Check:** The cite table count matches a manual count on two sample pages, and every footnote or citation sentence is represented.

3. **Resolve each authority.** Look it up by its citation at an official or primary source (see the resolver table in [style patterns](references/style-patterns.md)) and compare party names, reporter volume and page or neutral number, court and year, section numbers and titles. Set a status from the table under Patterns. A subagent such as `deep-researcher` may do lookups in bulk, returning the source link and the matching header text for each; spot-check its results.

   **Check:** Every row has a status and, when resolved, the source and the date checked. No row was "fixed" without a source.

4. **Check pinpoints and quotations.** Open the cited page or paragraph: it must contain the proposition. Compare each quotation with the source exactly, including capitalisation, and mark changes with brackets and ellipses as the style requires. A proposition that the pinpoint does not support is reported to the author, not reworded.

   **Check:** Each pinpoint is `confirmed`, `wrong page (correct: n)` or `not supported`.

5. **Note status and history where the style requires it.** Record reversal, affirmance or amendment found at the source. A full good-law check needs a citator; if none was available, say "history: not checked" and refer the list to `legal-research-memo`.

   **Check:** The report states which citator, if any, was used.

6. **Format the full citations** using the style guide itself and the patterns in [style patterns](references/style-patterns.md): typeface, abbreviations, order of elements, punctuation, parallel and neutral citations. When a rule is uncertain, read the guide; do not extrapolate from another citation in the document.

   **Check:** Each citation type in the document has one pattern, applied identically everywhere.

7. **Set short forms and cross-references last.** After all text edits are done, go through in order: first reference in full, later ones in the style's short form; "id." or "ibid" only when the immediately preceding citation is to the same single authority; cross-references ("supra note 12", "(n 12)") re-pointed to the final footnote numbers.

   **Check:** Every "id." or "ibid" follows a single-authority citation to the same source, and every cross-reference lands on the full citation.

8. **Build the table of authorities or bibliography** from the cite table, not by retyping: categories and order per the court or style, alphabetical within each, every page on which the authority appears, and "passim" only where the rules allow it. In Word, mark each citation (Alt+Shift+I), insert the table from the References tab and update the field after any edit.

   **Check:** Each authority in the text appears once in the table and vice versa, and three sampled page references are right.

9. **Deliver the cite-check report** with the corrected document: counts by status, each change as old to new with its source, and the list of unresolved, unsupported and unchecked items at the top. Make changes as tracked edits or in a copy.

   **Check:** The report states style, edition, jurisdiction, as-of date and what was not checked, and nothing unresolved is formatted to look verified.

## Patterns

### Resolve status

| Status | Meaning | Action |
| :--- | :--- | :--- |
| `resolved` | Found at an official or primary source; all elements match | Format |
| `corrected` | Found; an element differed and was fixed from the source | Record old, new and source |
| `mismatch` | Found, but name, court or year conflicts in a way the source does not settle | Report to the author |
| `not found` | No authority at that citation or under that name in the sources searched | Report; never substitute |
| `not checked` | Source behind a paywall or unavailable | Report with the reason |

### Cite table

```markdown
| # | Location | As written | Type | Proposition supported | Status | Source checked (date) | Pinpoint | Final form |
| 7 | p 12, n 31 | <text as written> | Case | <one line> | corrected (year) | <official site>, 2026-03-02 | confirmed | <formatted citation> |
```

### Bluebook and OSCOLA at a glance

| Point | Bluebook (United States) | OSCOLA (United Kingdom) |
| :--- | :--- | :--- |
| Placement | Court documents cite in the text; law reviews cite in footnotes | Footnotes |
| Two typeface systems | Yes: court documents and academic writing differ | One |
| Party separator | "v." | "v" |
| Abbreviation points | Yes: U.S., F.3d, Cir. | None: AC, QB, UKSC |
| Court and year | Parenthetical at the end: (2d Cir. 2019) | Year first, in square or round brackets; court in brackets at the end only when there is no neutral citation |
| Pinpoint | Page after the first page: 483, 495 | Paragraph in square brackets, or page after the citation |
| Repeat references | "Id."; short case form; "supra" for secondary sources | "ibid"; short name plus (n 12) |
| End matter | Table of authorities in briefs | Tables of cases and legislation; bibliography |

### Neutral citations

A neutral citation is assigned by the court and identifies a judgment without
reference to a publisher: year, court identifier, judgment number, with
paragraph numbers for pinpoints. Where one exists, most styles put it first and
the best law report after it. Check the court's own practice direction for the
required form, and whether a parallel report citation is still expected.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Complete a partial citation from memory | Look it up and copy the details from the source | Recalled volumes and pages are often wrong |
| Replace a citation that cannot be found with a similar case | Report `not found` to the author | A substitute may not support the sentence, and an invented one is sanctionable |
| Format first and verify later | Resolve, then format | Polished formatting makes an unverified citation look checked |
| Trust a citation because another document uses it | Resolve it yourself | Errors propagate between briefs |
| Fix "id." and cross-references while text is still moving | Do them last, in one ordered pass | Every inserted footnote breaks them again |
| Mix editions or styles | One guide, one edition, plus the forum's rules | Rules change between editions |
| Retype the table of authorities | Generate it from marked citations or the cite table | Retyped tables drift from the text |
| Abbreviate from intuition | Use the guide's abbreviation tables | Abbreviations are prescribed, not guessed |
| Upload a sealed or unfiled brief to an online checker | Look up the authorities individually | Confidentiality |

## Verification checklist

- [ ] Style, edition, forum rules, jurisdiction and as-of date are recorded.
- [ ] Every citation in the document is in the cite table.
- [ ] Each authority has a resolve status with the source and date.
- [ ] No element of any citation came from memory.
- [ ] Pinpoints and quotations were compared with the source.
- [ ] Each citation type follows one pattern throughout.
- [ ] Short forms and cross-references were set after the final text edit.
- [ ] The table of authorities matches the text both ways.
- [ ] The report lists changes, unresolved items and what was not checked.

## Related

- Knowledge: `legal-research-memo`, `legal-document-summary`, `litigation-support`, `literature-review`, `docx-documents`, `editing`.
- Agents: `deep-researcher` (bulk lookups that return source links and header text).
