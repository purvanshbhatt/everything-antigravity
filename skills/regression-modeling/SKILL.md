---
name: regression-modeling
disable-model-invocation: true
description: >-
  Fits linear and logistic regression to explain rather than predict:
  specification from the question and a causal sketch, assumptions and
  residual diagnostics, interactions, robust and clustered standard errors,
  honest reading of coefficients, odds ratios and
  marginal effects, confounding versus causation, and reporting. Use when the
  user asks what drives an outcome, wants to adjust for other variables, or
  needs coefficients interpreted.
---

# Regression Modeling

Regression for explanation estimates how an outcome differs with one variable
while others are held fixed. The numbers are only as good as the specification
behind them: which variables are in the model, why, and whether the
assumptions hold. Decide the model from the question, check it against the
data, and describe the result as an adjusted association unless the design
supports a causal claim.

## When to use

- "What drives churn?", "is price related to sales after accounting for region?", "control for tenure".
- Interpreting a coefficient table, an odds ratio or an interaction term.
- A group difference might be explained by another variable and needs adjusting.
- Reviewing a regression for collinearity, influential points, wrong standard errors or causal overreach.

## When not to use

- The goal is predictive accuracy on new data: use `ml-evaluation` for splits, metrics and leakage.
- A simple two-group comparison with no adjustment: use `statistical-inference`.
- A randomized experiment readout: use `ab-testing`.
- The outcome is ordered in time and autocorrelated: use `time-series-forecasting`.
- The data is not yet profiled or cleaned: `exploratory-data-analysis` and `data-cleaning` first.

## Workflow

1. **State the question and the estimand.** Name the outcome, the exposure of interest, the unit (one row is one what?), the population and whether the user wants an adjusted association or a causal effect. Write down the covariates you will include and the reason for each before fitting anything.

   **Check:** One sentence states "the difference in <outcome> per <unit of exposure>, adjusting for <list>", and the list has a reason per variable.

2. **Sketch the causal structure.** Classify each candidate covariate using the table under Reference: adjust for confounders, leave out mediators when you want the total effect, and never adjust for colliders or anything measured after the outcome. If an important confounder was not measured, say so now; no model fixes it later.

   **Check:** Every covariate is labelled confounder, mediator, collider, precision variable or post-outcome, and unmeasured confounders are listed.

3. **Prepare the data and choose the family.** Continuous outcome: linear regression. Binary outcome: logistic regression. Counts need Poisson or negative binomial models, which follow the same steps. Set a meaningful reference level for each categorical variable, centre continuous predictors that enter interactions, and count complete cases. For logistic models keep roughly ten or more events (of the rarer outcome class) per estimated parameter.

   **Check:** The row count used by the model is known and compared with the full data, and dropped rows are explained.

4. **Fit the planned model** with the formula interface, using standard errors that match the data: heteroskedasticity-robust by default, clustered when rows share a unit (several orders per customer).

   **Check:** The model converged without warnings, and the number of observations in the summary matches step 3.

5. **Run diagnostics before reading coefficients.** Use the diagnostics table: residual plots, influence, collinearity, and for logistic models calibration and separation. Fix the specification (transform, add a justified non-linear term, change the error structure) rather than deleting points.

   **Check:** Each diagnostic has a recorded outcome ("no pattern", or the problem and the remedy applied).

6. **Add interactions and curves only with a reason.** Include an interaction when the question asks whether an effect differs between groups, or theory says it should. Model curvature with splines rather than cutting a continuous variable into bins. Read interactions from predicted values or marginal effects at representative values, never from the raw interaction coefficient alone.

   **Check:** Each interaction or non-linear term has a stated reason, and its effect is shown as predictions with intervals.

7. **Interpret honestly.** Use the interpretation table. Give the estimate with its confidence interval in units a reader understands, and stay inside the observed range of the data. Coefficients of adjustment variables are not themselves effects of interest; do not narrate them as causes.

   **Check:** Every interpreted number is copied from the fitted output, has an interval, and carries "holding the other variables fixed".

8. **Test sensitivity and report.** Rerun a short, pre-listed set of alternative specifications (without a debatable covariate, with clustered errors, without the most influential points) and show them side by side. Report every specification that was fitted, not only the one with the cleanest result.

   **Check:** The report states whether the main estimate keeps its sign and rough size across specifications, and lists what the design cannot rule out.

## Reference

### Fitting and reading (statsmodels)

```python
import numpy as np
import statsmodels.formula.api as smf

# Linear, robust standard errors; clustered alternative shown below
ols = smf.ols("monthly_spend ~ discount_pct + tenure_months + C(region, Treatment('north'))",
              data=df).fit(cov_type="HC3")
ols_cl = smf.ols("monthly_spend ~ discount_pct + tenure_months + C(region)", data=df).fit(
    cov_type="cluster", cov_kwds={"groups": df["customer_id"]})
print(ols.summary())

# Logistic: odds ratios and average marginal effects
logit = smf.logit("churned ~ support_tickets + tenure_months + C(plan)", data=df).fit()
print(np.exp(logit.params), np.exp(logit.conf_int()))     # odds ratios with intervals
print(logit.get_margeff(at="overall").summary())          # change in probability per unit

# Interaction with a centred predictor, and a spline for curvature
df["tenure_c"] = df["tenure_months"] - df["tenure_months"].mean()
inter = smf.ols("monthly_spend ~ discount_pct * tenure_c + C(region)", data=df).fit(cov_type="HC3")
curve = smf.ols("monthly_spend ~ bs(tenure_months, df=4) + discount_pct", data=df).fit(cov_type="HC3")
```

```python
from statsmodels.stats.outliers_influence import variance_inflation_factor

exog, names = ols.model.exog, ols.model.exog_names
vif = {n: variance_inflation_factor(exog, i) for i, n in enumerate(names) if n != "Intercept"}
cooks_d = ols.get_influence().cooks_distance[0]            # one value per row
```

If the grouping column for clustered errors has missing rows that the formula drops, align it with the rows the model used. Check argument names against the installed statsmodels version.

### Covariate roles

| Role | Definition | Action |
| :--- | :--- | :--- |
| Confounder | Affects both the exposure and the outcome | Adjust |
| Mediator | Lies on the path from exposure to outcome | Leave out for the total effect; include only to ask about the direct effect |
| Collider | Caused by both exposure and outcome (or their causes) | Never adjust; it creates a false association |
| Precision variable | Affects the outcome only | Optional; narrows intervals |
| Post-outcome variable | Measured after the outcome | Exclude |

### Interpretation

| Term | Reading |
| :--- | :--- |
| Linear, continuous x | Expected y differs by b per one unit of x, others fixed |
| Linear, category | Expected y differs by b from the reference category |
| Log outcome | A one-unit difference in x goes with a `100 * (exp(b) - 1)` percent difference in y |
| Logistic coefficient | `exp(b)` is an odds ratio, not a risk ratio; when the outcome is common it overstates the change in probability |
| Average marginal effect | Average change in predicted probability per unit of x; the easiest logistic result to explain |
| Main effect with an interaction | The effect of x when the other variable is zero, which is why centring matters |

### Diagnostics

| Check | How | Problem sign | Remedy |
| :--- | :--- | :--- | :--- |
| Linearity | Residuals against fitted values and each predictor | Curved band | Transform, or add a spline |
| Constant variance | Same plot | Funnel shape | Robust standard errors; model the log outcome |
| Independence | Know the design | Several rows per unit, or time order | Clustered errors or a mixed model |
| Influence | Cook's distance, leverage | A few rows move the estimate | Verify the rows; report with and without |
| Collinearity | Variance inflation factors | Large values (often above 5 to 10) with unstable signs | Combine or drop redundant predictors by design, not by p-value |
| Logistic calibration | Observed rate by decile of predicted probability | Systematic gap | Add missing terms or curvature |
| Separation | Huge coefficients and standard errors, convergence warnings | A predictor splits the classes perfectly | Merge categories or use penalized estimation |

### Reporting template

```markdown
Question and estimand: ...
Data: <n> rows of <unit>; <k> excluded for <reason>; outcome events: <count> (logistic).
Model: <family>; formula; standard errors: <robust | clustered by ...>; software versions.
Covariates and roles: <table>. Unmeasured confounders: <list>.
Main result: <estimate> (95% CI <lo> to <hi>) per <unit>, holding <covariates> fixed.
Diagnostics: <each check and its outcome>.
Sensitivity: <specification> gives <estimate>; ... All fitted specifications are listed.
Interpretation: adjusted association; causal reading is <supported | not supported> because ...
```

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Add every available column | Choose covariates from the causal sketch | Adjusting for mediators and colliders biases the estimate |
| Select variables stepwise or by p-value | Specify from the question; keep planned covariates | Data-driven selection invalidates the intervals |
| Read "controlling for" as "causal" | Name what was not measured | Adjustment only handles measured confounders |
| Narrate every coefficient as an effect | Interpret the exposure; treat the rest as adjustment | Each covariate would need its own adjustment set |
| Report odds ratios as "times more likely" | Give marginal effects or predicted probabilities | Odds are not probabilities |
| Delete influential rows to tidy the fit | Verify them; show results both ways | Removing inconvenient data chooses the answer |
| Fit many specifications and show the best | List all of them in the sensitivity table | Hidden searches inflate false findings |

## Verification checklist

- [ ] The estimand and the covariate list with reasons were written before fitting.
- [ ] Each covariate has a role; no mediator, collider or post-outcome variable is adjusted by accident.
- [ ] Standard errors match the data structure (robust, or clustered for repeated units).
- [ ] Diagnostics were run and their outcomes recorded, including calibration for logistic models.
- [ ] Interactions and non-linear terms have reasons and are shown as predictions with intervals.
- [ ] Every reported number comes from the fitted output, with a confidence interval and units.
- [ ] All specifications tried are reported, and causal language matches the design.

## Related

- Knowledge: `statistical-inference`, `exploratory-data-analysis`, `data-cleaning`, `analysis-reports`, `ab-testing`, `ml-evaluation`, `time-series-forecasting`, `data-visualization`, `data-storytelling`.
- Agents: `data-analyst`, `ml-engineer`.
