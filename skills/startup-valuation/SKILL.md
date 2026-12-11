---
name: startup-valuation
disable-model-invocation: true
description: >-
  Frames a valuation range for a private startup with several methods side by
  side: comparable multiples, the venture method, scorecard and stage methods,
  pre-money and post-money arithmetic, option pool effects and two-way
  sensitivity tables, with every input sourced. Use when sanity-checking a
  valuation ask, preparing an offer range, or explaining what moves the number.
  Analysis support, not investment or tax advice.
---

# Startup Valuation

No method prices an early-stage company precisely. The useful output is a range
from several imperfect methods, the assumptions behind each, and a clear view of
which inputs move the answer. Keep the headline valuation, the price per share
and the ownership it buys distinct, because the option pool and converting
instruments change the last two without changing the first.

**Ground rules.** This is analysis support for investment professionals, not
investment, legal or tax advice. Never recommend buying or selling a security
and never give a personal investment recommendation: show the range and its
drivers, and the investor decides what to offer. Every number comes from a
document the user provided or a cited source; assumptions are labelled and
approved by the user, never filled in silently. Deal documents are confidential
and are not sent to external services without consent. Definitions that come
from legal documents are flagged for counsel.

## When to use

- A founder has named a valuation and the user wants to test it.
- Preparing an offer range and the reasoning behind it for a memo.
- Translating pre-money, round size and option pool into price and ownership.
- Building sensitivity tables for exit value, multiples, dilution or pool size.
- Explaining why two methods disagree.

## When not to use

- Share-level conversion of SAFEs and notes, and exit waterfalls: `cap-table-modeling`.
- The company's operating forecast: `financial-modeling`. Customer economics: `unit-economics`.
- Reading price-related terms such as preferences and anti-dilution: `term-sheet-review`.
- Fund reporting marks: these follow the fund's valuation policy and its auditors.
- Tax valuations of common stock for option pricing: an independent appraiser's job.

## Workflow

1. **Fix the question.** Valuation date, purpose (test an ask, form an offer range, explain a mark), instrument, and which definition of "valuation" is meant: pre-money, post-money, or the value of a specific share class.

   **Check:** The first line of the output states date, purpose and definition.

2. **Open an inputs ledger.** One row per input: value, unit, as-of date, source (document and page, or URL and access date) or `assumption` with the approver's name. Company projections are claims, labelled as such.

   **Check:** No formula in the model references a number that is not in the ledger.

3. **Normalize the company's metrics** to match the comparison set: revenue or ARR, trailing or forward twelve months, gross margin, growth rate, net debt. Reconcile ARR to recognized revenue if both are given.

   **Check:** Each metric has a definition and period identical to the one used for the comparables.

4. **Comparables.** Write the inclusion criteria before looking at any multiple (business model, growth band, margin band, size, date window). Pull multiples from the user's licensed data export or public filings and cite each. Report median and quartiles with the count. Any discount for size or illiquidity is an assumption that needs a source and an approver.

   **Check:** The comp table lists every included and excluded company with the reason, and trailing metrics are matched with trailing multiples.

5. **Venture method.** Work back from an exit assumption to today's post-money using the formulas below. Take dilution assumptions from `cap-table-modeling` and state the target multiple as the user's input.

   **Check:** Exit value x retention / target multiple equals the post-money shown, recomputed by hand once.

6. **Scorecard or stage method** for pre-revenue companies. Start from a cited median valuation for comparable deals in the same stage and region, then adjust with the factor table. The user sets the ratings; record the evidence for each.

   **Check:** Weights sum to 100%, the baseline has a citation, and each rating has a one-line reason.

7. **Lay the methods side by side.** A table of low, base and high per method with the key assumption and the main weakness. Do not average methods blindly; explain the spread.

   **Check:** The spread between methods is explained by named assumptions.

8. **Translate to price and ownership.** Apply the pre-money and post-money arithmetic, including the option pool top-up and whether converting instruments sit inside the pre-money. Hand share counts to `cap-table-modeling`.

   **Check:** Investor ownership, pool and existing holders sum to 100% after the round.

9. **Build sensitivity tables.** Two-way grids on the inputs that matter most, with the base case marked. Use explicit formulas or a What-If data table (see `spreadsheet-modeling`).

   **Check:** The base-case cell of each grid equals the base result elsewhere in the model.

10. **Write up the range.** Range, assumptions, what moves it most, what was not considered (preferences, control terms, market conditions after the as-of date) and the limits of the methods.

    **Check:** The write-up contains no single "the company is worth" figure and no instruction to invest or not.

## Reference

### Methods

| Method | Works when | Core arithmetic | Main weakness |
| :--- | :--- | :--- | :--- |
| Public comparables | Revenue exists and listed peers are similar | Company metric x median multiple, then enterprise to equity value | Peers are larger, liquid and slower growing |
| Precedent rounds and acquisitions | Recent deals in the same niche are known | Multiple paid x company metric | Terms behind headline prices are hidden; data is patchy |
| Venture method | An exit case can be argued | Post-money = exit value x retention / target multiple | Very sensitive to exit and dilution assumptions |
| Scorecard | Pre-revenue, regional deal data exists | Baseline median x sum of (weight x rating) | Ratings are judgment; baseline may be stale |
| Stage or milestone methods (Berkus, risk-factor summation) | Pre-product or pre-revenue | Capped amounts added or subtracted per milestone or risk | Amounts are conventions; take them from a cited source |
| Scenario-weighted (First Chicago) | Outcomes are bimodal | Sum of probability x scenario value | Probabilities are assumptions, not findings |
| Discounted cash flow | Cash flows are predictable | Present value of forecast cash flows plus terminal value | Terminal value dominates; rarely decisive early |

### Venture method

```text
Exit value              = exit-year metric x exit multiple
Target multiple         = (1 + target IRR) ^ years          if the user thinks in IRR
Retention               = (1 - dilution round 1) x (1 - dilution round 2) x ...
Required exit ownership = investment x target multiple / exit value
Entry ownership needed  = required exit ownership / retention
Post-money today        = investment / entry ownership needed = exit value x retention / target multiple
Pre-money today         = post-money - investment
```

Illustrative arithmetic only, not market data: investment 2.0m, target multiple 10x, exit value 200m, two later rounds of 20% dilution each. Retention = 0.8 x 0.8 = 0.64. Required exit ownership = 20 / 200 = 10%. Entry ownership = 10% / 0.64 = 15.6%. Post-money = 2.0 / 0.156 = 12.8m. Pre-money = 10.8m.

### Comparables

```text
Enterprise value = equity value + debt - cash
Implied EV       = company metric x multiple        (trailing with trailing, forward with forward)
Equity value     = implied EV - net debt
```

Use the median and the interquartile range with the count, never the mean of a small set. Show growth and gross margin beside each multiple. A private headline post-money is the newest preferred share price multiplied by all shares; it is not what the common stock is worth.

### Scorecard factors

Weights as commonly published for the Payne scorecard; confirm against the source the user relies on. The user rates each factor from 50% to 150% against a typical company at this stage, with a line of evidence.

| Factor | Maximum weight |
| :--- | :--- |
| Strength of the team | 30% |
| Size of the opportunity | 25% |
| Product or technology | 15% |
| Competitive environment | 10% |
| Marketing, sales channels and partnerships | 10% |
| Need for additional investment | 5% |
| Other | 5% |

`Valuation = cited baseline median x sum(weight x rating)`. Rating every factor 100% returns the baseline.

### Pre-money, post-money and the option pool

```text
Post-money        = pre-money + new money
Investor share    = new money / post-money
Price per share   = pre-money / pre-money fully diluted shares     (the term sheet defines what counts)
Effective pre     = pre-money - value of new pool shares - value of converting instruments counted in the pre-money
```

Illustrative arithmetic only: pre-money 8.0m, new money 2.0m, post-money 10.0m. The term sheet asks for an unissued pool of 10% of post-money, created before the round, and the company has none. After closing: investor 20%, pool 10%, existing holders 70%, so their shares are priced as if the company were worth 7.0m, not 8.0m. A 15% pool gives them 65%. State which definition of fully diluted the price uses, and flag it for counsel.

### Sensitivity grid

```text
                       exit multiple
exit revenue      4.0x      6.0x      8.0x
   30m          =B$1*$A2*retention/target_multiple   (one formula, filled across and down)
   50m
   80m
```

Useful pairs: exit value against future dilution (post-money today); pre-money against pool size (existing holders' ownership, effective pre-money); round size against pre-money (investor ownership). Rank single-input swings from largest to smallest to show which assumption deserves diligence time.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Give one number | Give a range per method and the drivers | Point values imply precision that does not exist |
| Pick comparables after seeing their multiples | Fix inclusion criteria first and list exclusions | Selection drives the answer |
| Average multiples with outliers | Use median and quartiles with the count | A single outlier moves a small-sample mean |
| Apply a forward multiple to trailing revenue, or mix enterprise and equity value | Match periods and bridge with net debt | Each error shifts the answer by a year of growth or by the cash balance |
| Ignore later dilution in the venture method | Multiply by retention | Entry ownership is not exit ownership |
| Compare headline pre-money across offers | Compare price, ownership and effective pre-money | The pool and converting notes change what a headline buys |
| Apply an unstated private-company discount | Label it, source it, get it approved | Hidden haircuts are silent estimates |
| Treat the company's forecast as the base case | Label it a claim and test it against history | Forecasts are sales documents |

## Verification checklist

- [ ] Date, purpose and definition of valuation are stated first.
- [ ] Every input is in the ledger with a source or a named approver.
- [ ] Comparables have written criteria, citations, a count, medians and quartiles.
- [ ] Venture-method retention and target multiple are explicit, and one result was recomputed by hand.
- [ ] Scorecard weights sum to 100% and the baseline is cited.
- [ ] Post-round ownership sums to 100%, and the fully diluted definition is stated and flagged for counsel.
- [ ] Sensitivity grids reproduce the base case in their base cell.
- [ ] The output is a range with limits stated, gives no instruction to invest, and says it is not investment, legal or tax advice.

## Related

- Knowledge: `cap-table-modeling`, `term-sheet-review`, `investment-memo`, `startup-due-diligence`, `vc-deal-screening`, `portfolio-monitoring`, `financial-modeling`, `unit-economics`, `spreadsheet-modeling`, `market-research`.
- Agents: `data-analyst`, `deep-researcher`.
