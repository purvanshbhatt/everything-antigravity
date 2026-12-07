---
name: whitepaper-writing
disable-model-invocation: true
description: >-
  Structures and drafts whitepapers and research reports: a thesis the evidence
  can carry, a methodology a sceptic can audit, findings stated with their
  numbers and limits, charts that each make one point, an executive summary
  written last and complete citations. Use when the user wants a whitepaper,
  industry or survey report, technical position paper or research brief. Never
  invents data, sources or sample sizes.
---

# Whitepaper Writing

A whitepaper asks a busy expert to change their mind or their plan, so it has to show its work. This skill takes real data and sources and produces a report with a stated thesis, an auditable method, findings a reader can check and a summary a decision-maker can act on. The agent structures, drafts and cross-checks; it does not generate evidence.

**Ground rules.**

- Never invent data, survey results, sample sizes, sources, quotes or expert names. A missing input becomes `[TK: what is needed, from whom]`.
- Every external claim has a citation to the primary source, with a link and access date. Every internal number traces to a named dataset or analysis file.
- Quote sparingly and credit; paraphrase in new structure with a citation. Reuse a third-party chart or table only with permission or under its licence, with credit.
- State who funded and who wrote the report. Disclose AI assistance where the publisher requires it.
- The named authors and the sponsoring organisation approve the final text.

## When to use

- "Write a whitepaper on...", "turn our survey into a report", "draft a position paper", "write the executive summary".
- Industry and survey reports, technical position papers, research briefs, buyer's guides backed by evidence.
- A long report that has data but no argument, or an argument with thin sourcing.

## When not to use

- An academic review of published literature: `literature-review`. Answering a question from sources before any writing: `research-synthesis`.
- One customer's story: `case-study-writing`. An argument without original evidence: `opinion-writing`.
- A slide narrative from an analysis: `data-storytelling`. Building the charts themselves: `data-visualization`.
- A product page or brochure: `copywriting`. A funding application: `grant-writing`.

## Workflow

1. **Take the brief.** Record the type (table below), the reader and the decision they face, the sponsor, length, citation style, design template, the review chain (subject expert, legal, brand) and the release date.

   **Check:** You can complete: "After reading, a [role] should [decide or do what]."

2. **State the question and the thesis.** Write the research question and a one-sentence thesis the report will defend. Write down what result would have contradicted it; if nothing could, it is a slogan, not a thesis.

   **Check:** The thesis is a claim, the available evidence bears on it, and the authors agree it is theirs.

3. **Inventory the evidence.** List every input with `list_dir` and `view_file`: own survey or telemetry, public datasets, prior studies, interviews. For each record provenance, collection dates, sample or coverage, licence, and who can answer questions about it. Open the raw data or the analysis output, not a slide that quotes it.

   **Check:** Each planned finding maps to at least one input you have opened. Gaps are TK rows the authors have seen.

4. **Write the methodology first.** Fill the methodology checklist below from the people who ran the study. It goes in the body, or in an appendix with a short paragraph in the body.

   **Check:** For any headline number, a sceptical reader can tell who was measured, how many, when and how the figure was calculated.

5. **Write the findings.** Each finding is a unit: a headline sentence that states the result, the number with its base, one chart or table, what it means for the reader, and its caveat. Order by importance to the reader's decision, not by survey question order. Keep interpretation and recommendations in their own sections.

   **Check:** Every finding headline is a full sentence with a verb, and its number matches the source file exactly.

6. **Specify the charts.** One point per chart; the title states that point. Follow the chart rules below and hand the build to `data-visualization` or the design team.

   **Check:** Each chart is understandable without the body text and shows its base size and source.

7. **Draft the rest of the body.** Use the section order below. Keep background short: only what this reader lacks. Put any product or service pitch in one clearly labelled section at the end, or leave it out.

   **Check:** The heading outline alone conveys the argument, and no section sells before the findings are done.

8. **Write the executive summary last.** One page: the problem, the thesis, three to five findings with their numbers, and the recommendation. It must stand alone and contain nothing that is not in the body.

   **Check:** Every number in the summary appears identically in the body.

   ```bash
   rg -n "[0-9][0-9.,]*\s?%" whitepaper.md
   ```

   ```powershell
   Select-String -Path whitepaper.md -Pattern '\d[\d.,]*\s?%'
   ```

   List every percentage with its line and compare the summary, body, charts and appendix by eye.

9. **Complete the citations and run reviews.** Build the reference list in the agreed style. Confirm each link resolves and the cited page says what the text claims; run `fact-checking` for this. Then subject-expert review, legal and disclosure review, and `editing`.

   **Check:** No uncited external claim, no orphan reference, no open TK, and each reviewer's sign-off is recorded.

10. **Hand over for approval.** Deliver the manuscript, chart specifications, reference list, methodology and the disclosure statement. Publication is the authors' decision.

    **Check:** The named authors and the sponsor approved the final version explicitly.

## Patterns

### Types

| Type | Spine | Evidence |
| :--- | :--- | :--- |
| Research or survey report | Question, method, findings, implications | Original data |
| Technical position paper | Problem, constraints, proposed approach, trade-offs, evaluation | Benchmarks, architecture, prior work |
| Problem and solution paper | Problem and its cost, options compared, recommended approach | Third-party data, cases |
| Buyer's guide | Decision criteria, how to evaluate, questions to ask vendors | Standards, published comparisons |

### Section order

1. Title page: title, authors, organisation, date, version.
2. Executive summary (written last).
3. Introduction: the problem, who it affects, what this report adds.
4. Background: only what the reader needs.
5. Methodology.
6. Findings.
7. Discussion: what the findings mean, alternative explanations.
8. Recommendations: who should do what.
9. Limitations.
10. About the authors and sponsor; funding and disclosure statement.
11. References. Appendices: questionnaire, full tables, definitions.

### Methodology checklist

| Item | State |
| :--- | :--- |
| Population | Who or what was studied, and who was excluded |
| Sample | Size, how recruited or selected, response rate if known |
| Dates | Collection period |
| Instrument | Survey mode, question wording for headline items, or how telemetry was captured |
| Analysis | Weighting, definitions, statistical tests, tools |
| Uncertainty | Margin of error or intervals where they apply; small bases flagged |
| Limitations | Self-selection, self-reported data, single-vendor data, short time window |
| Funding and roles | Who paid, who collected, who analysed |

If the authors cannot supply an item, say so in the report; do not fill it with a plausible value.

### Finding unit

```text
### <Headline sentence stating the result>

<Number with base: "62% of respondents (n = 412) ...">
<Chart or table reference>
<What it means for the reader, in two or three sentences>
<Caveat: base, wording, what it does not show>
```

The figures in the template show the form only.

### Chart rules

| Rule | Reason |
| :--- | :--- |
| Title states the finding, not the variable | Readers skim titles |
| Axes labelled with units; bars start at zero | Truncated bars exaggerate differences |
| Base size and source line under every chart | The chart will be screenshotted without the text |
| Direct labels in place of a legend where possible | Fewer eye movements |
| No 3D, no dual axes, no pie with more than five slices | They distort or hide comparisons |
| Alt text that states the takeaway | Accessibility and search |

### Citations

- Cite the origin of a figure, not the article that repeated it. Follow the chain upstream until you reach the dataset, paper or filing.
- Record author or organisation, title, publisher, date, URL and access date. Use one style throughout (numbered notes or author-date).
- Distinguish "the study found" from "the vendor claims". Mark sponsored research as such.
- A statistic you cannot trace to its origin is cut or reported as unverified.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Start from the conclusion marketing wants | Start from the question and what the data shows | Readers and journalists test the claim against the method |
| Hide or omit the methodology | Publish it, including the limits | A number without a method is an assertion |
| Report percentages without the base | Give n for every figure and flag small bases | "67%" of six people is four people |
| Write the executive summary first | Write it last from the finished body | Early summaries drift from the findings |
| Cite a blog that cites a report | Cite the report itself | Secondary citations carry copying errors |
| Imply causation from a survey correlation | Say "associated with" and note alternatives | Overclaiming discredits the sound findings |
| Thread the product through every section | One labelled section at the end | Readers discard reports that read as brochures |
| Round or restate a number differently in each place | One value, one wording, checked across the document | Inconsistent figures are the first thing reviewers find |
| Paste a third-party chart | Recreate from cited data with permission, or link | Charts are copyrighted works |

## Verification checklist

- [ ] Thesis and reader decision stated; authors agree with both.
- [ ] Methodology covers population, sample, dates, instrument, analysis, limits and funding.
- [ ] Every finding has a number with its base, a caveat and a source file.
- [ ] Every chart has a finding title, units, base and source.
- [ ] Executive summary written last; its numbers match the body exactly.
- [ ] Every external claim cites a primary source with link and access date; no invented data or sources.
- [ ] Third-party material is quoted briefly, credited and used within its licence.
- [ ] No `[TK: ...]` markers remain.
- [ ] Funding, authorship and any required AI-assistance disclosure are stated.
- [ ] Expert and legal reviews recorded; named authors and sponsor approved.

## Related

- Knowledge: `fact-checking`, `headlines-and-hooks`, `research-synthesis`, `literature-review`, `data-storytelling`, `data-visualization`, `editing`, `case-study-writing`, `market-research`, `docx-documents`, `pdf-toolkit`.
- Agents: `deep-researcher`, `data-analyst`, `technical-writer`.
