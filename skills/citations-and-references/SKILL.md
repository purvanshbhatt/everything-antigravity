---
name: citations-and-references
disable-model-invocation: true
description: >-
  Formats in-text citations and reference lists in APA, MLA, Chicago, IEEE and
  Harvard, builds and cleans BibTeX files, and works with Zotero and pandoc.
  Verifies that every source exists by resolving its DOI, ISBN or URL and
  comparing the metadata, and never invents a reference. Use when the user says
  "cite this", "format my references", "fix my bibliography", "convert to APA"
  or "check my sources".
---

# Citations and References

A reference list makes two promises: each source exists, and each says what the text claims it says. Formatting is the easy part. Language models produce fluent, plausible references to papers that were never written, so this skill verifies every entry against an authoritative record before formatting it, and reports what it could not verify.

**Hard rule.** Never write a reference from memory. Every entry comes from metadata fetched for an identifier, or from the item in the user's hands (a PDF title page, a book's copyright page). With neither, the entry is marked `UNVERIFIED` and the user is told. Do not pad a list with sources the student has not read; a request to "find sources that support X" belongs to `literature-review`.

## When to use

- A reference list or bibliography needs formatting, or converting to another style.
- In-text citations need checking against the list.
- A `.bib` file must be built, cleaned or debugged.
- References look suspicious and need checking, including ones produced by an AI tool.
- Setting up Zotero with a word processor, or pandoc or LaTeX with a `.bib` file.
- Citing an unusual source: dataset, software, lecture, AI tool, or a source quoted in another source.

## When not to use

- Finding and evaluating literature: `literature-review`, or the `deep-researcher` subagent.
- The argument and the use of evidence in an essay: `essay-coaching`.
- Current facts on a fast-moving topic: `/recency-research`.
- Laying out the whole document: `docx-documents` or `documentation-writing`.
- Extracting text from PDFs: `pdf-toolkit`.

## Workflow

1. **Fix the style, edition and system.** Ask which style and edition, and whether a department or journal guide overrides it. Harvard is not one standard, so the institution's guide decides. Chicago has two systems. Ask which tool the document lives in (Word, Google Docs, LaTeX, Markdown) and which reference manager, if any. Read a supplied guide with `view_file`.

   **Check:** Recorded in one line, for example "Chicago 17, notes-bibliography" or "Harvard per the university guide (file provided)".

2. **Take inventory.** Extract every in-text citation and every list entry. With `grep_search`, `\(.*\d{4}.*\)` finds author-date citations, `\[\d+\]` numeric ones and `\\cite\w*\{` LaTeX ones. Match the two sets in both directions.

   **Check:** Three lists exist: matched, cited but not listed, listed but not cited.

3. **Verify that each source exists.** Find an identifier for each entry: DOI, ISBN, arXiv ID, PMID or a stable URL. Resolve it with the commands below and compare the returned title, authors, year and venue with the entry. With no identifier, search Crossref by title, then a library catalogue or the publisher's site with the browser agent. Give each entry a status: `verified`, `corrected` (say what changed), `in hand` (the user confirmed it from the physical item) or `not found`.

   When an entry is `not found` after an identifier lookup, a title search and a catalogue search, tell the user plainly that it may not exist and ask where it came from. Do not swap in a similar real paper: it may not support the claim.

   **Check:** Every entry has a status, and each verified entry records the identifier that resolved.

4. **Check the claim where the source is available.** Existence is not support. For open-access items and files the user has, find the cited passage with `grep_search` and confirm the page number of each direct quotation. If the student read about work A in work B, cite it as a secondary citation in the style's form ("as cited in"), not as if A had been read.

   **Check:** Every direct quotation has a verified locator or is flagged.

5. **Build the data, then format from the data.** Put the verified metadata into one structured store: a Zotero library, a `.bib` file or CSL JSON. Generate the formatted output with a tool (Zotero, pandoc's citeproc, BibLaTeX) and the CSL file for the exact edition. Format by hand only for a handful of entries or a source type the tools get wrong, following the patterns below and the official guide.

   ```bash
   pandoc essay.md --citeproc --bibliography=refs.bib --csl=apa.csl -o essay.docx
   ```

   In Markdown, cite as `[@author2020title, p. 12]`. CSL files come from the Citation Style Language style repository.

   **Check:** The list was generated from data, and any hand-typed entry is marked as such.

6. **Proof against the style.** Tools reproduce bad metadata faithfully. Check author names and order, capitalisation (sentence case or title case), italics, volume, issue and pages, DOI form, the "et al." threshold, list order, hanging indent, and access dates where the style wants them.

   **Check:** Every entry is proofed in lists under 30. Longer lists get a 20% sample plus every entry that is not a journal article. An error found once is fixed in the data and searched for across the list.

7. **Report.** Deliver the list with a verification table: entry, status, identifier, changes made. Put unresolved entries at the top. In graded work the student decides what to do with them: remove the claim, find a real source, or ask the instructor.

   **Check:** No `UNVERIFIED` or `not found` entry sits in the final list without the user knowing.

## Reference

### Verification commands

Replace `10.1000/xyz123` with the DOI being checked.

```bash
# Metadata for a DOI (an HTTP 404 means the DOI is not registered)
curl -sL -H "Accept: application/vnd.citationstyles.csl+json" https://doi.org/10.1000/xyz123
# The same record as BibTeX, or as a formatted reference
curl -sL -H "Accept: application/x-bibtex" https://doi.org/10.1000/xyz123
curl -sL -H "Accept: text/x-bibliography; style=apa" https://doi.org/10.1000/xyz123
# No DOI: search Crossref by title words and first author's surname
curl -s "https://api.crossref.org/works?query.bibliographic=TITLE+WORDS+SURNAME&rows=3"
# Books by ISBN
curl -sL "https://openlibrary.org/isbn/ISBN_HERE.json"
```

- In Windows PowerShell 5.1, `curl` is an alias for `Invoke-WebRequest`; call `curl.exe`.
- A Crossref search returns candidates, not confirmation. Compare title, authors and year yourself.
- Preprints resolve at `https://arxiv.org/abs/<id>`. Check whether a published version exists and which one the student read.
- Web pages: load them with the browser agent and record the access date. For a dead link, look for an archived copy and cite it as the style prescribes.

### Styles at a glance

| Style | In-text | List order | Typical use |
| :--- | :--- | :--- | :--- |
| APA 7 | (Author, 2020, p. 12) | Alphabetical | Psychology, education, social sciences |
| MLA 9 | (Author 12) | Alphabetical, headed "Works Cited" | Literature, humanities |
| Chicago notes-bibliography | Footnote number; a full note, then short notes | Alphabetical bibliography | History, arts |
| Chicago author-date | (Author 2020, 12) | Alphabetical | Sciences, social sciences |
| IEEE | [1] | Order of first citation | Engineering, computing |
| Harvard | (Author 2020, p. 12) | Alphabetical | Varies; follow the institution's guide |

### Journal article pattern

Placeholder data. Journal titles are italic in every style here; APA also italicises the volume number.

```text
APA 7    Author, A. A., & Author, B. B. (2020). Title of the article in sentence case. Journal Title, 12(3), 45-67. https://doi.org/10.1000/xyz123
MLA 9    Author, Anna A., and Ben B. Author. "Title of the Article in Title Case." Journal Title, vol. 12, no. 3, 2020, pp. 45-67. https://doi.org/10.1000/xyz123.
Chicago  Author, Anna A., and Ben B. Author. "Title of the Article in Title Case." Journal Title 12, no. 3 (2020): 45-67. https://doi.org/10.1000/xyz123.
IEEE     [1] A. A. Author and B. B. Author, "Title of the article in sentence case," Abbrev. J. Title, vol. 12, no. 3, pp. 45-67, Mar. 2020, doi: 10.1000/xyz123.
Harvard  Author, A.A. and Author, B.B. (2020) 'Title of the article in sentence case', Journal Title, 12(3), pp. 45-67. doi: 10.1000/xyz123.
```

Page ranges take an en dash in the finished list. For books, chapters, web pages, datasets, software, theses and lectures, open the official guide; do not extrapolate from the article pattern.

### BibTeX hygiene

```bibtex
@article{author2020title,
  author  = {Author, Anna A. and Author, Ben B.},
  title   = {Title of the Article with a {Proper} {Noun}},
  journal = {Journal Title},
  year    = {2020},
  volume  = {12},
  number  = {3},
  pages   = {45--67},
  doi     = {10.1000/xyz123}
}
```

- Join authors with ` and `, never with commas between people. Corporate authors take double braces: `{{World Health Organization}}`.
- Brace only the capitals that must survive (`{DNA}`, proper nouns), not the whole title.
- Use `--` in page ranges, and give the DOI without the `https://doi.org/` prefix.
- Keys are unique and stable. Find duplicates with `grep_search` for `@\w+\{`.
- Pick the right entry type: `@article`, `@book`, `@incollection`, `@inproceedings`, `@phdthesis`, and `@misc` (or `@online` in BibLaTeX) for web sources.
- Validate with `biber --tool --validate-datamodel refs.bib`, and read the LaTeX log for "Citation ... undefined".

### Special cases

| Case | Handling |
| :--- | :--- |
| Source quoted in another source | Secondary citation in the style's form; list only the work that was read |
| No date, no author | The style's own convention (APA uses "n.d." and leads with the title) |
| Software and datasets | Cite the version and its DOI or URL; many repositories ship a `CITATION.cff` |
| AI tools | Styles have published guidance and courses add their own rules; ask the instructor. Generated text is not a source for facts |

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Write a reference from memory | Resolve an identifier and copy the record | Plausible fakes are the signature failure of language models |
| Replace an unfindable source with a similar real one | Report `not found`; the user decides | The real paper may not support the claim |
| Trust a DOI because it is well-formed | Resolve it and compare the title and authors | Invented DOIs return 404 or an unrelated paper |
| Hand-format sixty entries | Generate from verified data | Hand formatting drifts between entries |
| Trust the reference manager's import | Proof against the style | Publisher metadata carries all-caps titles and missing issue numbers |
| Fix only the list | Match in-text citations and list both ways | Orphans in either direction lose marks |

## Verification checklist

- [ ] Style, edition and system (or the institution's guide) were recorded first.
- [ ] In-text citations and list entries were matched in both directions.
- [ ] Every entry has a status; verified entries name the identifier that resolved.
- [ ] No entry was written from memory, and no unfound source was replaced by another.
- [ ] Direct quotations have verified page numbers or are flagged.
- [ ] The list was generated from structured data and proofed against the style.
- [ ] The `.bib` file validates, with no duplicate keys.
- [ ] Unverified items were reported to the user at the top of the hand-over.

## Related

- Agents: `deep-researcher` (finding and reading sources).
- Workflows: `/recency-research`.
- Knowledge: `literature-review`, `essay-coaching`, `lab-reports`, `pdf-toolkit`, `docx-documents`, `documentation-writing`.
