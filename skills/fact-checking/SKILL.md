---
name: fact-checking
disable-model-invocation: true
description: >-
  Checks a draft claim by claim before publication: extracts every checkable
  statement, traces each to a primary source, verifies quotes against
  recordings or transcripts and numbers against the original data, logs
  corrections with reasons, and reports what could not be verified. Use when
  the user asks to fact-check, verify, source or vet an article, report,
  release, script or post. Never marks a claim verified without opening the
  source.
---

# Fact-Checking

Fact-checking is a ledger, not a read-through: every checkable statement gets a row, a source and a verdict. This skill extracts the claims from a draft, traces each to the most original source available, records what changed and why, and tells the author plainly what remains unverified. The author decides what to do with each finding.

**Ground rules.**

- A claim is "verified" only when the source was opened in this session and says what the draft says. The model's own recall is not a source, and neither is a search snippet.
- Never invent a source, URL, page number, quote or statistic to close a gap. An unverified claim is reported as unverified.
- Record every source with a link or file reference and the exact supporting passage, so another person can repeat the check.
- Do not rewrite the author's text silently. Propose each correction in the log; the author accepts or rejects it.
- Quote sources briefly in the ledger. Flag draft passages that copy or closely track someone else's wording without credit.
- Where the publication requires it, state that the check was AI-assisted. The author and editor remain responsible for what is published.

## When to use

- "Fact-check this", "verify these numbers", "where does this statistic come from?", "check the quotes against the transcript".
- Before publishing articles, op-eds, reports, whitepapers, press releases, case studies, scripts and newsletters.
- Vetting a draft produced with AI assistance, where plausible but unsupported details are a known risk.

## When not to use

- Answering a research question from scratch: `research-synthesis`. A dated sweep of recent sources: `recency-research`.
- Improving clarity or style: `editing`. Removing generic phrasing: `de-slop-prose`.
- Verifying that code or commands work: run them; see `/verify`.
- Legal clearance for defamation, privacy or regulatory risk: flag it, then a qualified lawyer decides.

## Workflow

1. **Fix the scope and freeze the draft.** Record the publication's standards, the deadline, and the depth: full check, or high-risk claims only. Save a copy of the draft and number its paragraphs so findings stay stable while the author keeps editing. Collect the author's source list, transcripts, recordings and documents.

   **Check:** You have a frozen version with paragraph numbers and a list of the author's sources.

2. **Extract the claims.** Go sentence by sentence and create one ledger row per checkable statement: names and spellings, titles and affiliations, numbers, dates, places, quotes, events, causal claims, comparisons, superlatives ("first", "largest", "only") and attributions. Opinions are not checked; the facts they rest on are.

   **Check:** Every sentence in the draft is either mapped to at least one row or marked "no checkable claim".

3. **Triage by risk.** Rate each row high, medium or low. High: allegations about identifiable people or organisations, health, safety, legal and financial claims, anything in the headline or first paragraph, every direct quote, and any number the argument depends on. Check high-risk rows first and aim for two independent sources.

   **Check:** High-risk rows are identified before any checking starts, and the author knows which claims they are.

4. **Trace each claim to its origin.** Start from the author's source and follow citations upstream until you reach the original: the dataset, the paper, the filing, the recording, the official record. Use the source ladder below. Delegate large batches to the `deep-researcher` subagent with the claim rows and the instruction to return URL, passage and date for each. Record what the source says in its own words.

   **Check:** Each checked row has a source, a locator (URL with access date, or file and line) and the supporting passage.

5. **Check quotes.** Compare each quote word for word with the recording or transcript. Confirm the speaker, their title at the time, the date and the context. Confirm on-the-record status with the author. For quotes taken from another outlet, find the original and credit it.

   ```bash
   rg -n -F "exact words from the quote" transcripts/
   ```

   ```powershell
   Select-String -Path transcripts\* -SimpleMatch "exact words from the quote"
   ```

   Search for a distinctive phrase of five or six words; a full sentence may fail on a line break.

   **Check:** Every direct quote matches its source exactly, or is logged with the exact difference.

6. **Check numbers.** Find the original figure, then recompute anything derived from it. Run the number checks in the table below. Confirm the figure is current and that the comparison is like with like.

   **Check:** Each number row records the original figure, the calculation where there is one, and the source's date.

7. **Check names, dates and the rest.** Spellings against the person's or organisation's own usage; titles as of the relevant date; dates against a calendar (weekday and date agree); geography; captions and image credits; that every link resolves to a page that supports the sentence it sits on.

   **Check:** No proper noun in the draft is unchecked.

8. **Assign a verdict to every row.** Use the verdict table. Anything not confirmed stays "Unverified", with what was tried and what would settle it.

   **Check:** No row is blank, and no row is "Verified" without a locator and passage.

9. **Write the correction log and the report.** Deliver three things: the correction log (format below), the unverified list, and a short summary with counts per verdict and the high-risk items first. Put the report in an artifact so the author can respond row by row.

   **Check:** The author can accept, reject or respond to each item individually, and no change has been made to the text without their decision.

10. **Re-check after edits.** When the author revises, diff the new version against the frozen one and check new or changed claims only.

    ```bash
    git diff --no-index --word-diff draft.frozen.md draft.md
    ```

    **Check:** Every changed sentence has been through steps 2 to 8.

## Patterns

### Claim ledger

| ID | Para | Claim as written | Type | Risk | Source and locator | Supporting passage | Verdict |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| C07 | 3 | Figure, with its unit and date | Number | High | Dataset, table, URL, access date | The row or sentence that states it | Verified |
| C08 | 3 | Direct quote | Quote | High | Transcript file and line | The words as spoken | Verified with change |

### Source ladder

| Tier | Examples | Use |
| :--- | :--- | :--- |
| Primary | Original dataset, the study itself, court or regulatory filing, legislation, official record, the recording or transcript, a document the subject issued, direct confirmation from the person | Verify against these |
| Secondary | Reputable reporting or reference works that cite primaries | A lead to the primary; acceptable alone only for low-risk claims and labelled as such |
| Interested party | Press releases, marketing pages, a company describing its own results | Evidence that the claim was made, not that it is true; attribute it |
| Not a source | Unattributed posts, aggregators with no citation, search snippets, AI-generated summaries, memory | Leads at best |

A press release about a study is not the study. A news article quoting a number is not the dataset.

### Number checks

| Check | Question |
| :--- | :--- |
| Unit and scale | Thousands or millions? Per year or per month? Which currency and price year? |
| Denominator | A percentage of what? A rate per how many? |
| Percent vs percentage point | Did a rate rise from 10% to 12% (two points, 20 percent)? |
| Average | Mean or median, and does the draft say which? |
| Period | Do the dates match the source's reporting period? |
| Comparison | Same definition, same population, same period on both sides? |
| "Up to" and "as many as" | Is the extreme being passed off as typical? |
| Sample | How many, selected how? Does the draft generalise beyond it? |
| Causation | Does the source show cause, or only association? |

### Verdicts

| Verdict | Meaning | Author's options |
| :--- | :--- | :--- |
| Verified | Primary source opened; matches | None needed |
| Verified with change | True after a stated correction | Accept the correction |
| Attributed only | True that a named party says so; not independently confirmed | Keep with explicit attribution |
| Author-sourced | Rests on the author's own reporting or notes, which the author confirms | Author vouches; noted in the report |
| Unverified | No adequate source found | Supply a source, attribute and soften, or cut |
| False | A reliable source contradicts it | Correct or cut |
| Opinion | Not a factual claim | None |

### Correction log

| ID | Original | Proposed | Source | Reason |
| :--- | :--- | :--- | :--- | :--- |
| C08 | Quote as drafted | Quote as spoken | Transcript, line | Two words differed from the recording |
| C12 | "rose 20%" | "rose 2 percentage points, from 10% to 12%" | Source table | Percent and point confused |
| C15 | "Studies show" | Name the one study, or cut | None found | No source for the plural |

The rows show the format only.

### After publication

If an error is found after publishing, the publication's corrections policy applies. The usual form is to fix the text and add a dated note stating what was wrong and what is now correct. Do not edit silently.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Mark a claim verified because it sounds right | Open the source and record the passage | Familiar claims are the ones that get repeated wrongly |
| Cite the article that repeated a statistic | Follow it to the original dataset or paper | Errors multiply in transit |
| Fill a missing citation with a likely URL | Report "Unverified" and what was tried | A fabricated source is worse than none |
| Fix the text yourself as you go | Log the proposed change for the author | The author owns the claims |
| Check only the claims that look doubtful | Ledger every checkable statement | The errors that get through are the ones nobody doubted |
| Read only the abstract or headline of a source | Read the passage and its method or context | Summaries often overstate |

## Verification checklist

- [ ] The draft was frozen and numbered; every sentence is mapped to ledger rows or marked as having no checkable claim.
- [ ] High-risk claims were identified and checked first.
- [ ] Every "Verified" row has a source opened in this session, a locator and the supporting passage.
- [ ] Every direct quote was compared word for word with its source.
- [ ] Every derived number was recomputed; units, denominators and periods confirmed.
- [ ] Names, titles, dates and links were checked.
- [ ] No source, URL or figure was invented; unverified claims are listed with what was tried.
- [ ] Possible uncredited copying and legal-risk passages were flagged.
- [ ] The correction log was delivered and no text was changed without the author's decision.

## Related

- Workflows: `/verify`.
- Knowledge: `research-synthesis`, `recency-research`, `literature-review`, `article-writing`, `opinion-writing`, `whitepaper-writing`, `press-release-writing`, `case-study-writing`, `headlines-and-hooks`, `editing`, `de-slop-prose`.
- Agents: `deep-researcher`.
