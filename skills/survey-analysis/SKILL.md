---
name: survey-analysis
disable-model-invocation: true
description: >-
  Designs and analyzes surveys: neutral question wording and scales, sampling
  frames and sample size with margins of error, response-quality cleaning,
  post-stratification and raking weights with design effects, cross-tabs with
  confidence intervals and minimum cell sizes, and coding open-text answers
  with a codebook and agreement checks. Use when writing a questionnaire,
  cleaning or weighting responses, or reporting survey results with
  uncertainty.
---

# Survey Analysis

A survey result is an estimate about a population made from the people who
happened to answer. Its quality is set by the questions, by who was asked and
who replied, and only then by the arithmetic. Design the questionnaire for the
decision, describe the sample honestly, and report every percentage with its
base and its uncertainty.

## When to use

- Writing or reviewing a questionnaire: customer, employee, market, community or academic.
- "How many responses do we need?", "what is the margin of error?", "should we weight this?".
- A response export needs cleaning, weighting, cross-tabs or significance checks.
- Hundreds of open-text answers need turning into themes with counts.

## When not to use

- Interviews, usability tests and qualitative synthesis: use `ux-research`.
- Market sizing and secondary research: use `market-research`.
- Behavioural data from product events rather than self-report: use `product-analytics`.
- Randomized comparison of two versions: use `ab-testing`.
- Regression on survey outcomes: use `regression-modeling` with the weights from this skill.

## Workflow

1. **Tie every question to a decision.** Write the objectives, then for each planned question the decision or analysis it feeds. Define the target population and the sampling frame (the list or channel you can actually reach) and name who the frame misses. Cut questions with no use.

   **Check:** Each question maps to an objective, and the gap between population and frame is written down.

2. **Write neutral, answerable questions.** One idea per question; no leading or loaded wording; concrete recall periods ("in the last 30 days"). Use balanced scales with every point labelled and one direction throughout. Offer "not applicable" or "don't know" where they are real answers. Randomize the order of unordered option lists, put sensitive and demographic items last, and keep completion time short. Pilot with five to ten people who think aloud, and fix what they misread.

   **Check:** The wording checklist under Reference passes for every item, and the pilot's misreadings are resolved.

3. **Collect only the personal data the analysis needs.** State the purpose, retention and whether answers are anonymous or merely confidential, and get consent in the introduction. Prefer age bands to birth dates and regions to addresses. Store identifiers (email, IP address, panel id) separately from answers and drop them from the analysis file.

   **Check:** The analysis dataset contains a random respondent id and no direct identifiers.

4. **Plan the sample.** Say whether it is a probability sample (random selection from the frame) or an opt-in sample; margins of error strictly apply only to the first. Compute the size for the precision needed, including for the smallest subgroup you will report, then divide by the expected response rate to get invitations.

   **Check:** Target completes per reported subgroup, the expected response rate and the sample type are recorded before fieldwork.

5. **Clean responses with rules set in advance.** Decide thresholds before looking at results: duplicates by respondent id, completion time far below the median (for example under one third), identical answers down long grids, failed attention checks, nonsense open text, impossible combinations, and how partial completes are treated. Keep the raw export, flag rather than delete, and count each exclusion.

   **Check:** A table lists each rule, its threshold and the number removed, and the rules predate the analysis.

6. **Weight to known population margins, then measure the cost.** Compare the sample with trusted population figures the user supplies (age, gender, region, education or customer tier). Use post-stratification when the joint distribution is known and raking when only the margins are. Trim extreme weights, then compute the design effect and the effective sample size. Weighting corrects only the imbalances you measured.

   **Check:** Weighted margins match the targets, the largest weight is reported, and effective n replaces raw n in every margin of error.

7. **Build cross-tabs with uncertainty.** Show weighted percentages with the unweighted base for each cell. Give confidence intervals using the effective sample size, and suppress or flag cells with small bases (under about 30). For scales, show the full distribution, not only a mean or a top-two-box figure. For multi-select questions the base is respondents, not selections. Test only the comparisons you planned, and adjust for multiple comparisons when scanning many (see `statistical-inference`).

   **Check:** Every reported percentage has a base and an interval, and no difference is called real when the intervals say otherwise.

8. **Code open-text answers with a codebook.** Remove names, emails and phone numbers from the text before it goes to any model or shared file. Read a sample of 100 to 200 answers and draft codes with a definition, inclusion and exclusion rules and an example. Code all answers, allowing several codes each. Have a second coder (a person, or a subagent given only the codebook and the answers) code a sample independently, compute agreement, and refine codes that disagree.

   **Check:** The codebook is written, agreement on the double-coded sample is reported, and quotes in the report cannot identify anyone.

9. **Report the method with the findings.** Include the method box under Reference, findings with bases and intervals, exact question wording, and limitations: coverage, nonresponse and self-report bias. Numbers come from the analysis output, never from recollection.

   **Check:** A reader can tell who was asked, how many answered, how the data was weighted and how precise each number is.

## Reference

### Wording checklist

| Problem | Example | Fix |
| :--- | :--- | :--- |
| Leading | "How much did you enjoy our new dashboard?" | "How would you rate the new dashboard?" with a balanced scale |
| Double-barrelled | "How satisfied are you with price and support?" | Two questions |
| Vague frequency | "Do you use it regularly?" | "How many days in the last 7 did you use it?" |
| Unbalanced scale | Excellent, very good, good, poor | Equal positive and negative points, labelled |
| Missing option | No "none of these" or "not applicable" | Add it; forced answers are noise |
| Agree-disagree batteries | "I find the product easy to use" (agree to disagree) | Ask directly: "How easy or difficult is it to use?" |

### Sample size and margin of error

For a proportion from a simple random sample, `n = z^2 * p * (1 - p) / e^2`, with `z = 1.96` for 95% confidence, `p = 0.5` when unknown and `e` the margin as a fraction. That gives about 385 completes for plus or minus 5 points and about 1,070 for plus or minus 3. For a small population of size `N`, use `n_adj = n / (1 + (n - 1) / N)`. With weights, the margin widens: use the effective sample size, `n_eff = n / deff`.

### Raking weights and design effect (pandas)

```python
import pandas as pd

def rake(df: pd.DataFrame, targets: dict, max_iter: int = 50, tol: float = 1e-6) -> pd.Series:
    """targets: {column: {category: population share}}; every category needs respondents."""
    w = pd.Series(1.0, index=df.index)
    for _ in range(max_iter):
        shift = 0.0
        for col, target in targets.items():
            current = w.groupby(df[col]).sum() / w.sum()
            factor = df[col].map(pd.Series(target) / current)
            w = w * factor
            shift = max(shift, (factor - 1).abs().max())
        if shift < tol:
            break
    return w * len(df) / w.sum()

targets = {"age_band": {"18-34": 0.30, "35-54": 0.34, "55+": 0.36},
           "region": {"north": 0.25, "south": 0.40, "east": 0.20, "west": 0.15}}
resp["w"] = rake(resp, targets).clip(lower=0.2, upper=5)       # trim, then confirm margins still fit
deff = len(resp) * (resp["w"] ** 2).sum() / resp["w"].sum() ** 2   # Kish design effect
n_eff = len(resp) / deff

share = pd.crosstab(resp["plan"], resp["satisfied"], values=resp["w"], aggfunc="sum", normalize="index")
base = pd.crosstab(resp["plan"], resp["satisfied"]).sum(axis=1)   # unweighted base per row
```

The target shares above are placeholders; real targets come from a source the user names (census, customer database). Collapse categories with no respondents, and handle missing demographics before raking.

### Open-text codebook and agreement

```markdown
| Code | Definition | Include | Exclude | Example (de-identified) |
| :--- | :--- | :--- | :--- | :--- |
| PRICE | Cost, billing or value for money | "too expensive", plan limits | Refund process (use SUPPORT) | "Costs more than it did last year" |
```

```python
from sklearn.metrics import cohen_kappa_score
kappa = cohen_kappa_score(coder_a, coder_b)    # per code, on the double-coded sample
```

As a rough guide, kappa above about 0.6 is usually treated as acceptable and above 0.8 as strong; revise the definitions of codes that fall below.

### Method box

```markdown
Population: ... Frame: ... (does not cover: ...)
Mode and dates: <online | phone | in-app>, <start> to <end>
Sample: <probability | opt-in>; invited <n>; completes <n>; response rate <pct>
Exclusions: <rule: count>, ...
Weighting: <variables, source of targets, method, trimming>; design effect <x>; effective n <n>
Precision: plus or minus <x> points at 95% for the full sample; wider for subgroups
Question wording: appendix, verbatim
```

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Report percentages without a base | Show unweighted n beside each figure | 60% of 10 people is not a finding |
| Quote a margin of error for an opt-in sample as if it were random | Say it is opt-in and treat intervals as indicative | The formula assumes random selection |
| Set quality filters after seeing the results | Fix thresholds before analysis | Post-hoc exclusions steer the answer |
| Weight on everything available | Weight on a few variables tied to the outcome, with trusted targets | Many weighting cells inflate variance |
| Compare every subgroup and report the gaps | Plan comparisons; adjust for multiplicity | Chance differences look like insights |
| Summarize open text from a skim | Codebook, full coding, agreement check | Impressions overweight vivid answers |
| Keep emails in the analysis file | Separate identifiers; use a random id | Answers plus identity is avoidable risk |

## Verification checklist

- [ ] Every question maps to an objective and passed the wording checklist and a pilot.
- [ ] Sample type, frame coverage, invitations, completes and response rate are reported.
- [ ] Cleaning rules were fixed in advance, and exclusions are counted per rule.
- [ ] Weights reproduce the population targets; design effect and effective n are stated.
- [ ] Each percentage has an unweighted base and an interval; small cells are flagged or suppressed.
- [ ] Open-text codes have a codebook and a reported agreement figure.
- [ ] No direct identifiers are in the analysis data, and quotes are de-identified.

## Related

- Knowledge: `ux-research`, `market-research`, `statistical-inference`, `regression-modeling`, `data-cleaning`, `analysis-reports`, `data-visualization`, `gdpr-privacy`, `product-analytics`.
- Agents: `data-analyst`, `ux-designer`.
