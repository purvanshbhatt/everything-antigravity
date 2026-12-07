---
name: statistical-inference
disable-model-invocation: true
description: >-
  Chooses and runs statistical tests and intervals honestly: a written
  analysis plan before looking, picking the test from the outcome
  type and design, checking assumptions, reporting effect sizes with
  confidence intervals, power and sample size, multiple-comparison correction
  and plain-language results without p-hacking. Use when the user asks whether
  a difference is real or significant, which test to use, or how many samples
  are needed.
---

# Statistical Inference

Inference answers "how large is the effect, and how sure are we?", not "is p
below 0.05?". Fix the question and the analysis before looking at the outcome,
estimate the effect with an interval, and report everything that was tried.
A result that only appears after trying several tests, subsets or exclusions
is not a finding.

## When to use

- "Is this difference significant?", "which test should I use?", "how many samples do I need?".
- Comparing groups, periods or conditions on a mean, a proportion, a rate or a ranking.
- Putting a confidence interval on an estimate, or checking whether a non-significant result rules anything out.
- Reviewing someone else's analysis for multiple comparisons, wrong units of analysis or overstated claims.

## When not to use

- Designing and monitoring an online experiment (randomization, peeking, sample ratio checks): use `ab-testing`.
- Adjusting for several variables or reading coefficients: use `regression-modeling`.
- Comparing predictive models: use `ml-evaluation`.
- Weighted survey percentages and design effects: use `survey-analysis`.
- The data has not been profiled or cleaned yet: `exploratory-data-analysis` and `data-cleaning` come first.

## Workflow

1. **Write the plan before touching the outcome.** Record the question, the quantity to estimate (for example "difference in mean order value, new checkout minus old"), the unit of analysis, the primary outcome, the comparison, alpha, one- or two-sided, the exclusion rules and the test. Anything decided after seeing outcome data is labelled exploratory in the report. Save the plan with a timestamp via `write_to_file`.

   **Check:** The plan names one primary outcome and one primary comparison, and exists before any outcome was summarized by group.

2. **Read the design.** Are the groups independent or paired (same users before and after)? Are observations clustered (many rows per user, store or day)? Was assignment random, or is this observational? The unit of analysis is the unit that was sampled or randomized: ten thousand page views from two hundred users are two hundred observations.

   **Check:** You can state the number of independent units per group, and it is not the raw row count unless rows are independent.

3. **Pick the test from the table** under Reference, using the outcome type and the design. Prefer the default that makes fewer assumptions (Welch over Student, exact tests for small counts).

   **Check:** The chosen test matches the outcome type, the pairing and the number of groups.

4. **Check assumptions with plots and counts.** Plot each group's distribution; look at skew, outliers and group sizes. Independence comes from the design, not from a test. For chi-square, every expected cell count should be at least five. Do not run a normality test and switch methods on its p-value: that is another forking path. If an assumption fails, use the fallback column or a bootstrap, and say so.

   **Check:** The report states which assumptions were checked, how, and what was done about any that failed.

5. **Estimate the effect and its interval first.** Report the difference in original units with a 95% confidence interval, then a standardized effect size, then the p-value. Compare the interval with the smallest effect that would matter in practice.

   **Check:** Every result has an estimate, an interval, the sample sizes and an exact p-value (not "p < 0.05").

6. **Handle power on the right side of the data.** Before collection, compute the sample size for the smallest effect worth acting on at 80% or 90% power. After a non-significant result, do not compute "observed power"; read the confidence interval instead. If it includes effects that matter, the study was inconclusive, not negative.

   **Check:** The minimum effect of interest is written down with a reason, and a null result is described as "inconclusive" or "rules out effects larger than X".

7. **Correct for multiple comparisons.** Count every test in the family: outcomes, subgroups, time windows and pairwise contrasts. Use Holm for a small confirmatory family and Benjamini-Hochberg when screening many exploratory tests. Report how many tests were run, including the ones that showed nothing.

   **Check:** The number of tests in each family is stated, and adjusted p-values are shown beside raw ones.

8. **Report honestly.** Use the template below. State what was planned and what was exploratory, every exclusion with its count, and the limits of the design. Use causal words ("caused", "increased") only for randomized comparisons. Numbers in the text come from the code output you read, never from memory.

   **Check:** A reader could rerun the analysis from the report, and no sentence claims more than the interval supports.

## Reference

### Choosing a test

| Outcome | Design | Default | If assumptions fail |
| :--- | :--- | :--- | :--- |
| Continuous | Two independent groups | Welch t-test | Bootstrap or permutation test on the mean; Mann-Whitney U answers a different question (stochastic ordering) |
| Continuous | Paired or before-after | Paired t-test on differences | Wilcoxon signed-rank; bootstrap the differences |
| Continuous | Three or more groups | One-way ANOVA, then planned contrasts | Welch ANOVA; Kruskal-Wallis |
| Binary | Two independent groups | Two-proportion z-test with an interval for the difference | Fisher's exact test when an expected count is below five |
| Binary | Paired | McNemar's test | Exact McNemar for few discordant pairs |
| Categorical by categorical | Independent rows | Chi-square test of independence with Cramér's V | Fisher's exact test, or merge sparse categories |
| Two continuous variables | Independent pairs | Pearson correlation with an interval | Spearman for monotonic but non-linear relations |
| Counts or rates | Exposure differs by group | Poisson rate ratio | Negative binomial when variance far exceeds the mean |
| Time to event | Censored follow-up | Kaplan-Meier curves and log-rank test | Report medians with intervals; check crossing curves |
| Any | Clustered or repeated measures | Aggregate to one value per cluster, or a mixed model | Cluster bootstrap |

### Effect sizes to report

| Comparison | Report in original units | Standardized |
| :--- | :--- | :--- |
| Two means | Mean difference with interval | Cohen's d (around 0.2 small, 0.5 medium, 0.8 large; domain norms beat these labels) |
| Two proportions | Risk difference in percentage points | Risk ratio; odds ratio only when needed |
| Association | Slope in real units | Correlation coefficient r |
| Several groups | Largest planned contrast | Eta squared |

### Two groups: estimate, interval, test

```python
import numpy as np
from scipy import stats

a = df.loc[df["group"] == "new", "order_value"].to_numpy()
b = df.loc[df["group"] == "old", "order_value"].to_numpy()

diff = a.mean() - b.mean()
rng = np.random.default_rng(42)                          # fixed seed: the interval is reproducible
boot = np.array([rng.choice(a, a.size).mean() - rng.choice(b, b.size).mean() for _ in range(10_000)])
lo, hi = np.percentile(boot, [2.5, 97.5])
pooled_sd = np.sqrt(((a.size - 1) * a.var(ddof=1) + (b.size - 1) * b.var(ddof=1)) / (a.size + b.size - 2))
res = stats.ttest_ind(a, b, equal_var=False)             # Welch
print(f"n={a.size}/{b.size} diff={diff:.2f} 95% CI [{lo:.2f}, {hi:.2f}] d={diff / pooled_sd:.2f} p={res.pvalue:.4f}")
```

### Sample size, proportions and multiplicity

```python
from statsmodels.stats.power import TTestIndPower
from statsmodels.stats.proportion import proportion_confint
from statsmodels.stats.multitest import multipletests

n_per_group = TTestIndPower().solve_power(effect_size=0.3, alpha=0.05, power=0.8, alternative="two-sided")
low, high = proportion_confint(count=successes, nobs=n, alpha=0.05, method="wilson")
reject, p_adjusted, _, _ = multipletests(p_values, alpha=0.05, method="holm")   # or method="fdr_bh"
```

`effect_size` is Cohen's d: the smallest difference worth detecting divided by the standard deviation from past data. Check function arguments against the installed SciPy and statsmodels versions.

### Reporting template

```markdown
Question: <one sentence>. Planned on <date>; deviations: <none | list>.
Data: <source>, <n> units per group after excluding <k> (<rule and count per rule>).
Result: <group A> averaged <x> and <group B> <y>, a difference of <d> (95% CI <lo> to <hi>),
  <test name>, p = <exact>, <effect size name> = <value>.
Reading: <what the interval rules in and out relative to the smallest effect that matters>.
Assumptions: <checked how; what failed; what was done>.
Other analyses: <m> tests run in this family; <adjustment>; exploratory results marked as such.
Limits: <design, measurement, generalization>.
```

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Try tests, subsets or exclusions until p drops below 0.05 | Fix the plan first; label the rest exploratory | Flexible analysis manufactures false positives |
| Report only the p-value | Effect, interval, n, then p | Significance says nothing about size or importance |
| Read p > 0.05 as "no effect" | Read the interval against the minimum effect of interest | Absence of evidence is not evidence of absence |
| Treat every row as independent | Analyse at the sampled or randomized unit | Repeated rows shrink standard errors falsely |
| Run twenty comparisons and report the one hit | Report all twenty with adjusted p-values | One in twenty is expected by chance alone |
| Drop outliers after seeing they hurt the result | Set exclusion rules in the plan; show results with and without | Selective removal is a hidden analysis choice |
| Stop collecting when the result turns significant | Fix n in advance or use a sequential design | Optional stopping inflates the error rate |
| Say "caused" for observational data | Say "associated with" and name confounders | The design, not the test, licenses causal claims |

## Verification checklist

- [ ] A dated analysis plan exists, and planned and exploratory results are labelled.
- [ ] The unit of analysis matches the unit of sampling or randomization.
- [ ] The test fits the outcome type and design, and assumption checks are reported.
- [ ] Every result shows estimate, confidence interval, sample sizes, exact p-value and effect size.
- [ ] All tests run are counted, and multiplicity is adjusted within each family.
- [ ] Exclusions are listed with counts; no data was dropped because of its effect on the result.
- [ ] Null results are worded as inconclusive or as bounds, and causal language matches the design.

## Related

- Knowledge: `ab-testing`, `regression-modeling`, `exploratory-data-analysis`, `data-cleaning`, `survey-analysis`, `analysis-reports`, `ml-evaluation`, `time-series-forecasting`, `data-visualization`.
- Agents: `data-analyst`.
