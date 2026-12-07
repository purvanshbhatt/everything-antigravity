---
name: analysis-reports
disable-model-invocation: true
description: >-
  Turns an analysis into a reproducible report: the question and answer first,
  data sources and methods, results with uncertainty, limitations, numbered
  figures and tables, and a notebook or script that regenerates every number
  from the raw data with one command, using Quarto, Jupyter or plain scripts.
  Use when writing up an analysis, when a reviewer asks where a number came
  from, or when a report must be rerun on new data.
---

# Analysis Reports

A report is trustworthy when a reader can trace every number to code and data,
and rerun it. Write the question and the answer first, show how sure the
answer is, say what the data cannot support, and make one command rebuild the
whole document. No number is typed by hand.

## When to use

- An analysis is finished or nearly finished and needs a written report, memo or appendix.
- "Where does this 12% come from?", "can we rerun this for next quarter?", "make this reproducible".
- A report exists as pasted charts and typed numbers, and needs to be rebuilt from code.
- A monthly or quarterly report should regenerate from new data with the same logic.

## When not to use

- Persuading stakeholders with a narrative or a deck: use `data-storytelling` on top of a finished report.
- Notebook hygiene, kernels, diffs and scheduling: use `jupyter-notebooks`.
- Choosing chart types and building dashboards: use `data-visualization`.
- The analysis itself is not done: `exploratory-data-analysis`, `statistical-inference` or `regression-modeling` first.
- General prose editing: use `editing`.

## Workflow

1. **Write the question, the reader and the decision.** One sentence each: the question, who reads the report, and what they will decide with it. Draft the summary paragraph now with placeholders for numbers, so the analysis is aimed at an answer. If the question changed during the work, state the original and the final question.

   **Check:** The first paragraph can be read alone and answers the question, with placeholders where numbers will go.

2. **Lay out the project so it can be rebuilt.**

   ```text
   data/raw/         original files, read-only, each with a recorded hash
   data/clean/       produced by src/clean.py
   src/              clean.py, analyze.py, figures.py, make_report.py
   outputs/          numbers.json, tables/, figures/, report.html or report.md
   report.qmd        or report.ipynb, or report.template.md
   requirements.txt  pinned versions (or pyproject.toml with a lock file)
   ```

   Fix random seeds, pin package versions, and record the data extraction date. Keep personal data out of the repository; commit only code and aggregated outputs.

   **Check:** A new checkout plus the raw data contains everything needed to rebuild the report.

3. **Make every number come from code.** The analysis script writes each reported value to `outputs/numbers.json` under a descriptive key. The text pulls values from that file, either with inline code in Quarto or a notebook, or with the render script under Reference. Tables are written by code to `outputs/tables/` and included, not retyped. Format at the last moment: store full precision, round when rendering.

   **Check:** Searching the report source for digits finds only dates, section numbers and placeholders, never a typed result.

4. **Write the methods so someone could repeat them.** Data source, extraction date and query or file names. A row-count flow: rows at the start, rows removed by each filter with the reason, rows analysed. Definitions of every metric with numerator and denominator. Statistical methods with their assumptions, software and versions. Deviations from the original plan.

   **Check:** The row counts in the flow add up, and each metric has a definition a reader could recompute.

5. **Report results with their uncertainty.** Each result is an estimate, an interval and a sample size, in units the reader uses. Say whether a result was planned or exploratory. Present results that did not support the expected story with the same prominence as those that did. Number figures and tables, refer to each in the text, and give each a title that states the finding, labelled axes with units, the sample size and the source.

   **Check:** No result appears without n and an interval (or a stated reason why an interval does not apply), and every figure and table is cited in the text.

6. **Write limitations that are specific.** Cover what applies: who is missing from the data, how the outcome was measured, confounding, sample size, multiple comparisons, and how far the result generalizes. For each, say which direction it could push the result. End with what evidence would change the conclusion, and list analyses that were run but are not shown.

   **Check:** Each limitation names its likely effect on the conclusion; none is a generic disclaimer.

7. **Rebuild from scratch with one command.** In a fresh environment or a restarted kernel, run the whole chain and compare `outputs/numbers.json` with the previous run. Stamp the report footer with the commit hash, the data hash and the run date.

   ```bash
   python src/clean.py && python src/analyze.py && python src/figures.py && python src/make_report.py
   quarto render report.qmd                                   # Quarto document
   jupyter nbconvert --to html --execute report.ipynb         # notebook
   ```

   In PowerShell versions without `&&`, run the commands on separate lines and stop at the first failure. Use `run_command` to execute and read the output; do not assume the run succeeded.

   **Check:** The rebuild finishes without errors, and the numbers match the earlier run or each difference is explained.

8. **Audit and deliver.** Trace every number in the summary to its key in `numbers.json` and to the line of code that produced it. Confirm totals and percentages agree across text, tables and figures. Suppress or merge small cells (fewer than about ten people, or the threshold the organization uses) and remove row-level personal data from tables and appendices. Deliver the report as an artifact for review, with the command to rebuild it.

   **Check:** The audit table has no untraced number, and no table shows individuals or small groups that could be identified.

## Reference

### Report skeleton

```markdown
# <Title that states the finding>
**Summary.** <Question. Answer with the main number and its interval. What to do. Biggest caveat.>

## 1. Question and context        why it was asked, what decision it informs
## 2. Data                        sources, dates, row-count flow, definitions
## 3. Methods                     steps, statistical methods, assumptions, software
## 4. Results                     one subsection per question; estimate, interval, n; Figure/Table refs
## 5. Limitations                 specific, with direction of likely bias
## 6. Conclusion and next steps   what is supported, what is not, what would change it
## Appendix                       extra tables, sensitivity analyses, analyses not shown above
Reproduce: <command>. Commit <sha>, data sha256 <hash>, run <date>.
```

### Numbers file and render script

```python
# src/analyze.py: write every reported value once
import json, pathlib
numbers = {
    "n_customers": int(len(df)),
    "churn_rate_pct": round(100 * df["churned"].mean(), 1),
    "churn_ci_low_pct": round(100 * ci_low, 1),
    "churn_ci_high_pct": round(100 * ci_high, 1),
}
pathlib.Path("outputs").mkdir(exist_ok=True)
pathlib.Path("outputs/numbers.json").write_text(json.dumps(numbers, indent=2), encoding="utf-8")
```

```python
# src/make_report.py: fill the template; a missing key stops the build
import json, pathlib, string
numbers = json.loads(pathlib.Path("outputs/numbers.json").read_text(encoding="utf-8"))
template = string.Template(pathlib.Path("report.template.md").read_text(encoding="utf-8"))
pathlib.Path("outputs/report.md").write_text(template.substitute(numbers), encoding="utf-8")
```

In the template write `Churn was ${churn_rate_pct}% (95% CI ${churn_ci_low_pct} to ${churn_ci_high_pct}; n = ${n_customers}).` and escape a literal dollar sign as `$$`. Quarto and notebooks can insert values with inline code instead; check the current inline syntax for your engine.

### Choosing the format

| Situation | Use |
| :--- | :--- |
| Report with prose, code, figures and citations; HTML, PDF or Word output | Quarto document rendered from the command line |
| Team already works in notebooks | Notebook executed top to bottom with `nbconvert --execute`; parameters via papermill |
| Minimal dependencies, or the report is Markdown in a repository | Scripts plus `numbers.json` and a template |
| Recurring report on new data | Parameterize the date range; keep each run's `numbers.json` for comparison |

### Number audit table

```markdown
| Statement in report | Key in numbers.json | Produced by | Checked |
| :--- | :--- | :--- | :--- |
| "Churn was 4.2%" | churn_rate_pct | src/analyze.py, churn section | yes |
```

The row above is an example of the format, not a real result.

### Figure and table rules

- Title states the finding; axes have labels and units; the sample size and source are on the figure or in the caption.
- Tables show denominators, units in headers, consistent decimal places, and intervals beside estimates.
- Percentages say "percent of what"; changes say "percentage points" or "percent" correctly.
- The same quantity is computed once and reused, so text, table and figure cannot disagree.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Type or paste numbers into the text | Pull them from `numbers.json` or inline code | Typed numbers go stale on the next run |
| Paste screenshots of charts | Generate figures by script into `outputs/figures/` | Screenshots cannot be regenerated or checked |
| Bury the answer after the methods | Lead with the answer and its uncertainty | Most readers stop after the first paragraph |
| Give point estimates alone | Add an interval and n | Readers cannot judge certainty without them |
| Leave out results that spoil the story | Report them, and list analyses not shown | Selective reporting misleads the decision |
| Write "results may be subject to limitations" | Name each limitation and its likely direction | Generic caveats tell the reader nothing |
| Run cells out of order and export | Restart and run everything before delivering | Hidden state produces numbers nobody can reproduce |
| Include customer-level rows in an appendix | Aggregate and suppress small cells | Reports travel further than the data should |

## Verification checklist

- [ ] The summary states the question, the answer with uncertainty, and the main caveat.
- [ ] Every number in the report traces to code through `numbers.json` or inline code; none is typed.
- [ ] Methods include data sources, a row-count flow that adds up, and metric definitions.
- [ ] Every result has an estimate, an interval and a sample size; unfavourable results are included.
- [ ] Limitations are specific and state the likely direction of bias.
- [ ] One command rebuilt the report from raw data in a fresh environment, and the numbers matched.
- [ ] The footer records commit, data hash and run date; no identifiable personal data appears.

## Related

- Knowledge: `data-storytelling`, `jupyter-notebooks`, `data-visualization`, `exploratory-data-analysis`, `data-cleaning`, `statistical-inference`, `regression-modeling`, `documentation-writing`, `editing`.
- Workflows: `/editorial-council`, `/verify`.
- Agents: `data-analyst`, `technical-writer`.
