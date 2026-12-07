---
name: medical-literature-search
disable-model-invocation: true
description: >-
  Builds reproducible medical literature searches: PICO concept blocks, MeSH
  plus free-text PubMed strings, Cochrane, trial registries and guideline
  sources, a dated search log, and a check that every citation exists, matches
  its record and is not retracted. Use when a clinician, student or researcher
  asks to find the evidence, write a PubMed search, locate a guideline or
  verify a reference list. Decision support, not medical advice.
---

# Medical Literature Search

Find the evidence for a clinical or research question with a search someone
else can rerun, and return only citations that have been checked against a
live record. A reference that cannot be resolved is dropped, never repaired
from memory.

**Safety rules.**

- Decision support and education for qualified professionals and students. Not medical advice and no substitute for clinical judgment. The clinician owns every decision made from the results.
- Never invent a citation, author, PMID, DOI, result or dose. Every reference in the output was resolved at the time of use; anything else is labelled "unverified" and kept out of the reference list.
- Search strings go to external services, so they hold clinical concepts only. De-identify first: no names, record numbers, dates or rare combinations that could identify a patient.
- If the request reveals red-flag or emergency features in a real patient, tell the clinician to escalate now; a search is not the next step. A member of the public asking about their own symptoms is told to see a clinician or call emergency services.

## When to use

- Answering a focused clinical question from guidelines, systematic reviews and trials.
- Writing or debugging a PubMed strategy with MeSH, field tags and filters.
- Translating a strategy for the Cochrane Library, Embase or a trial registry.
- Keeping a search log for a review protocol, or checking that a reference list is real.

## When not to use

- Non-medical or cross-disciplinary reviews, screening and synthesis: use `literature-review`.
- Judging whether a found paper is valid: use `evidence-based-medicine`.
- Dosing and interaction questions: use `drug-information-lookup`, which reads labels and formularies, not journals.
- A broad "what is known about X" report from mixed web sources: use `/research-synthesis`.
- Registering or reporting a review: use `clinical-research-protocols`.

## Workflow

1. **Fix the question and the purpose.** Write the PICO. Then choose the mode: a *clinical answer* favours precision and pre-appraised sources; a *review search* favours sensitivity and must be logged in full. State date limits, languages and study types now, with a reason for each.

   **Check:** PICO, mode and limits are written at the top of the search log.

2. **Look for pre-appraised evidence first (clinical answer mode).** Check current guidelines (for example NICE, SIGN, USPSTF, WHO and the relevant specialty society; the Guidelines International Network library indexes many), then Cochrane reviews, then other systematic reviews. Record the publication and last-review date of each guideline: an old guideline is a starting point, not an answer.

   **Check:** Each guideline or review found has an issuing body, a date and a URL you opened yourself.

3. **Build concept blocks.** Use two or three PICO concepts, usually population and intervention; adding the outcome often loses relevant papers. For each concept list the controlled term and the free-text synonyms, spelling variants and abbreviations. Find MeSH headings in the MeSH database (`https://www.ncbi.nlm.nih.gov/mesh`) and read the scope note and tree; do not guess a heading.

   **Check:** Every concept has at least one confirmed MeSH heading or a note that none exists, plus free-text terms for recent, not-yet-indexed records.

4. **Write the PubMed string.** Join synonyms with `OR` inside parentheses and concepts with `AND`. Operators are uppercase.

   ```text
   ("Heart Failure"[mh] OR "heart failure"[tiab] OR "cardiac failure"[tiab])
   AND
   ("Exercise Therapy"[mh] OR "exercise training"[tiab] OR "cardiac rehabilitation"[tiab])
   AND systematic[sb]
   ```

   Open Advanced, then the search Details, and read how PubMed translated the query. Unexpected automatic term mapping is the commonest cause of odd results.

   **Check:** The translation shows each term searched as intended, and two or three papers you already know are relevant appear in the results. If a known paper is missing, find which block excluded it and fix the block.

5. **Run it and capture the result.** In the browser, or reproducibly through NCBI E-utilities with `run_command`:

   ```bash
   curl -sG "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi" \
     --data-urlencode "db=pubmed" --data-urlencode "retmode=json" --data-urlencode "retmax=50" \
     --data-urlencode 'term=("Heart Failure"[mh] OR "heart failure"[tiab]) AND "Exercise Therapy"[mh] AND systematic[sb]'
   ```

   ```powershell
   $term = '("Heart Failure"[mh] OR "heart failure"[tiab]) AND "Exercise Therapy"[mh] AND systematic[sb]'
   $url = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&retmode=json&retmax=50&term=" + [uri]::EscapeDataString($term)
   (Invoke-RestMethod $url).esearchresult | Select-Object count, querytranslation, idlist
   ```

   Stay under three requests per second without an API key. If the user has an NCBI key, read it from an environment variable such as `NCBI_API_KEY` and pass it as `api_key`; never write it into a file or the log.

   **Check:** The hit count and the query translation are saved in the log with today's date.

6. **Extend beyond PubMed when the mode requires it.** For a review search, add at least the Cochrane Library (CENTRAL for trials), one more bibliographic database the user can access (Embase, CINAHL, PsycINFO), and trial registries (ClinicalTrials.gov and the WHO ICTRP) for unpublished and ongoing studies. Translate the strategy for each platform; syntax and thesaurus differ, so never paste a PubMed string unchanged. Take validated study-design filters from their published source (for example the Cochrane Handbook's sensitive search strategy for trials); do not retype them from memory.

   **Check:** Each database has its own string in the log, and each was run by someone with access. Databases you could not reach are listed as "not searched".

7. **Log every search.** Keep one row per search in a file such as `search-log.md` so the strategy can be reported and rerun.

   | Field | Example |
   | :--- | :--- |
   | Source and platform | MEDLINE via PubMed |
   | Date run | 2026-01-15 |
   | Full string, exactly as run | (copy, do not paraphrase) |
   | Limits and filters | 2015 onwards; English; systematic[sb] |
   | Records retrieved | 212 |
   | Notes | Query translation checked; three known papers retrieved |

   **Check:** A colleague could rerun every row without asking a question.

8. **Verify every citation before it leaves the session.** For each reference you intend to give the user:

   ```bash
   curl -s "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&retmode=json&id=PMID_1,PMID_2"
   curl -s "https://api.crossref.org/works/DOI_HERE"
   ```

   - The PMID or DOI resolves to a record.
   - Title, first author, journal and year in your reference match the record exactly.
   - The record's publication types and notices show no retraction, and any erratum or expression of concern is reported alongside the reference.
   - The claim you attach to the reference is supported by the abstract or full text you read, not by the title.

   A reference that fails any test is removed and listed separately as "could not verify", with the reason.

   **Check:** The count of references given equals the count verified, and each carries a PMID or DOI.

9. **Report.** Return the question, the sources searched with dates, the strings, the number of records, the verified references grouped by evidence type (guideline, systematic review, trial, observational), and what was not searched. Mark preprints as not peer reviewed. Leave appraisal to `evidence-based-medicine` and the clinical decision to the clinician.

   **Check:** The report distinguishes "nothing found" from "not searched".

## Reference

### PubMed syntax

| Need | Syntax | Note |
| :--- | :--- | :--- |
| MeSH heading, exploded | `"Heart Failure"[mh]` | Includes narrower headings |
| MeSH, not exploded | `"Heart Failure"[mh:noexp]` | This heading only |
| Major topic | `"Heart Failure"[majr]` | More precise, less sensitive |
| Title or abstract words | `"heart failure"[tiab]` | Catches records not yet indexed |
| Truncation | `rehabilitat*[tiab]` | Needs at least four characters; turns off term mapping |
| Proximity | `"exercise heart"[tiab:~4]` | Terms within four words, any order |
| Publication type | `"randomized controlled trial"[pt]`, `"practice guideline"[pt]` | |
| Systematic reviews | `systematic[sb]` | Built-in subset filter |
| Date range | `2015:2025[dp]` | |
| Language | `english[la]` | A language limit is a bias; justify it |
| Retraction check | `"retracted publication"[pt]` | Combine with a PMID list |

### Sensitivity or precision

| To find more (sensitive) | To find fewer (precise) |
| :--- | :--- |
| Add free-text synonyms and spelling variants | Use `[majr]` or title-only `[ti]` |
| Explode MeSH; drop the outcome block | Add a study-design filter |
| Truncate word stems | Add a third concept with `AND` |
| Remove language and date limits | Narrow the date range, with a reason |

### Syntax differs by platform

| Idea | PubMed | Ovid | Cochrane Library |
| :--- | :--- | :--- | :--- |
| Exploded subject heading | `"Heart Failure"[mh]` | `exp Heart Failure/` | MeSH descriptor, explode all trees |
| Title and abstract | `[tiab]` | `.ti,ab.` | `:ti,ab,kw` |
| Proximity | `[tiab:~3]` | `adj3` | `NEAR/3` |

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Write a reference list from memory | Resolve every PMID or DOI at the time of use | Plausible-looking references that do not exist are the main failure of generated bibliographies |
| Fix a failed citation by adjusting the year or author | Remove it and report it as unverified | A patched reference is still invented |
| Search MeSH only | Combine MeSH with `[tiab]` free text | New records are not indexed yet |
| Trust the default search box | Read the query translation | Term mapping may search something else |
| Paste one string into every database | Translate thesaurus terms and syntax | Different headings and operators return silent zeros |
| Put patient details in a query | Search clinical concepts only | Queries leave the machine |
| Report "no evidence" after one database | Say what was and was not searched | Absence in one source is not absence |
| Cite a guideline without its date | Record issuing body, date and version | Superseded guidance looks identical |

## Verification checklist

- [ ] PICO, mode, limits and reasons are recorded.
- [ ] Each concept block has confirmed MeSH and free-text terms.
- [ ] The PubMed query translation was read, and known relevant papers are retrieved.
- [ ] Every search has a log row with source, date, exact string, limits and count.
- [ ] Every reference resolves by PMID or DOI and matches its record.
- [ ] Retraction and correction status was checked for every reference.
- [ ] Unverified items are listed separately, not in the reference list.
- [ ] No patient identifier and no API key appears in any query, file or log.
- [ ] Sources not searched are named.

## Related

- Knowledge: `evidence-based-medicine`, `clinical-research-protocols`, `drug-information-lookup`, `literature-review`.
- Workflows: `/research-synthesis`.
- Agents: `deep-researcher` (running and logging searches across sources).
