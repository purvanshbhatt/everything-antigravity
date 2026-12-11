---
name: investment-memo
disable-model-invocation: true
description: >-
  Drafts a venture investment memo for an investment committee: thesis, market,
  product, team, traction, competition, risks with mitigations, deal terms,
  return scenarios and what must be true, with every claim cited to the deal
  record. Use when turning call notes and diligence into a memo, writing a
  follow-on memo, or stress-testing a draft with a bear case. Analysis support,
  not investment advice; the committee decides.
---

# Investment Memo

The memo is the document a committee decides from and the record the fund
returns to when the investment is later judged. Write it so that a partner who
missed every meeting can see the thesis, the evidence for and against it, the
terms, and the few conditions that must hold for the investment to work.

**Ground rules.** This is analysis support for investment professionals, not
investment, legal or tax advice. Never recommend buying or selling a security
and never give a personal investment recommendation: the memo carries the deal
lead's view in the deal lead's words, and the committee decides. Every number
comes from a document the user provided or a cited source; nothing is estimated
silently. Deal documents are confidential and are not sent to external services
without consent. Legal terms are flagged for counsel.

## When to use

- Turning a screen, call notes and diligence findings into a committee memo.
- Restructuring a partner's rough notes into the fund's memo format.
- Writing the risk section, the bear case or a pre-mortem for an existing draft.
- A follow-on or bridge memo that revisits the original thesis.
- Auditing a draft for uncited numbers and claims presented as facts.

## When not to use

- A first look at a new deck: `vc-deal-screening`.
- Planning and running verification: `startup-due-diligence`.
- Valuation ranges and sensitivity: `startup-valuation`.
- Ownership, dilution and waterfall figures: `cap-table-modeling`.
- Term-by-term analysis: `term-sheet-review`.
- The company's own fundraising narrative: `pitch-deck`.
- A memo of law: `legal-research-memo`.

## Workflow

1. **Assemble the record.** List every input in `sources.md` with an ID, date and provider: `S1` deck, `S2` financial model, `S3` data-room export, `C1` call notes, `R1` reference call, `T1` term sheet. Use `find_by_name` and `list_dir` on the deal folder so nothing is missed.

   **Check:** Every file in the deal folder is either in `sources.md` or marked not used, with a reason.

2. **State the decision.** Amount, instrument, expected ownership, round size and co-investors, reserves requested, and the decision date, taken from the term sheet and the deal lead.

   **Check:** The figures match `T1`; any mismatch is listed at the top of the draft.

3. **Write the thesis in five sentences or fewer:** why this company, why now, why this fund. Each sentence must be falsifiable, so that later evidence could show it wrong.

   **Check:** Each thesis sentence maps to a section that carries its evidence.

4. **Draft the evidence sections** in the order of the structure table. For each: the claim, the evidence with citation, and what is not known. Mark company statements as claims until diligence has verified them.

   **Check:** A search of the draft finds no figure without a citation tag.

5. **Size the market bottom-up.** Customers of a defined type multiplied by an annual price, each input cited. Show the arithmetic. Label every assumption and have the deal lead approve it. Use `market-research` for the method.

   **Check:** The sizing can be recomputed from the cited inputs in the memo alone.

6. **Present traction and economics as a table:** metric, definition, period, value, source. Reconcile headline metrics to the financial statements where both exist (for example ARR against recognized revenue) and explain differences. Use `unit-economics` for definitions.

   **Check:** Each metric has a period and a definition, and reconciliations are shown or marked not possible.

7. **Build the risk register.** One row per risk with evidence, severity, mitigation, residual risk and owner. Run a pre-mortem: assume the investment failed in three years and list the most plausible causes. Generic labels such as "execution risk" are not accepted.

   **Check:** Every high-severity risk has a mitigation or an explicit acceptance naming who accepts it.

8. **Summarize the deal and the return arithmetic.** Terms from `T1` with counsel flags from `term-sheet-review`; ownership now and after assumed future dilution from `cap-table-modeling`; downside, base and upside scenarios from `startup-valuation`. Scenarios are arithmetic on stated assumptions, not forecasts.

   **Check:** Each scenario lists its assumptions and their approver, and the numbers tie to the model file.

9. **Write "what must be true".** Three to six conditions, each measurable, with a date and a leading indicator. These become the monitoring plan in `portfolio-monitoring`.

   **Check:** Each condition names a metric, a threshold, a date and a data source.

10. **Red-team, then finalize.** Delegate a cold read to a subagent with the draft and `sources.md` only: list unsupported claims, uncited numbers and the strongest case against. Add a dissent section. The recommendation paragraph is written or dictated by the deal lead; present the draft as a walkthrough artifact for review.

    **Check:** Every red-team finding is fixed, answered in the dissent section or listed as open.

## Reference

### Memo structure

| Section | Question it answers | Evidence |
| :--- | :--- | :--- |
| 1. Summary and ask | What is being decided, by when, for how much? | Term sheet |
| 2. Thesis | Why this, why now, why us? | Links to sections 3-8 |
| 3. Company and product | What is sold, to whom, and what is hard to copy? | Demo notes, product diligence |
| 4. Market | How big is the reachable market and what is changing? | Bottom-up sizing, cited sources |
| 5. Traction and unit economics | Is demand real and is each customer worth acquiring? | KPI table, cohorts, reconciliations |
| 6. Team | Why these people for this problem, and where are the gaps? | Backgrounds, reference calls |
| 7. Competition | Who else can win, including the status quo? | Customer calls, public sources |
| 8. Financials and plan | What does the money buy and how long does it last? | Company model, bank and management accounts |
| 9. Risks and mitigations | What could break the thesis and what limits the damage? | Risk register, pre-mortem |
| 10. Deal terms and ownership | What does the fund get and what control comes with it? | Term sheet, cap table |
| 11. Return scenarios | What outcomes produce what proceeds under stated assumptions? | Valuation and cap table models |
| 12. What must be true | Which few conditions decide the outcome? | Thesis and risk register |
| 13. Diligence status | What was confirmed, contradicted or not verified? | Diligence log |
| 14. Dissent and open questions | What is the best argument against? | Red-team read, partner comments |
| Appendices | Sources, reference summaries, cap table, model outputs | Record |

### Citation tags

```text
[S2 p.12]                      document ID and page, sheet or cell
[C3 2026-03-02, CFO]           call notes with date and speaker
[R2 customer, 2026-03-05]      reference call (identity kept in the appendix if confidential)
[W: URL, accessed 2026-03-06]  public source
[A1: assumption, approved by <deal lead>]
CLAIM / VERIFIED / NOT VERIFIED   status label on each load-bearing statement
```

### Risk register

| Field | Content |
| :--- | :--- |
| Risk | A specific event: "top customer, 38% of revenue [S3], does not renew in Q4" |
| Type | Market, product, technical, team, financial, legal or regulatory, financing, concentration |
| Evidence | What makes it plausible, cited |
| Severity | High, medium or low, with the reason |
| Mitigation | Company action, deal structure (flag legal terms for counsel) or further diligence |
| Residual | What remains after mitigation |
| Owner | Who watches it after closing |

### Return arithmetic

```text
Exit ownership = entry ownership x (1 - dilution round 1) x (1 - dilution round 2) ...
Proceeds       = payout from the waterfall at the exit value (preferences can change the answer)
Gross multiple = proceeds / total invested, including planned follow-on
Fund impact    = proceeds / fund size
```

Show the three scenarios side by side with their assumptions above the results. If a probability is attached to a scenario, it is an assumption with a named approver, not a finding.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Write an advocacy piece | Give the bull and the bear case equal rigor | Committees discount memos that only sell |
| Repeat deck language as fact | Tag it as a claim until verified | The memo becomes the fund's record |
| Use adjectives for traction | Use a metric, a period and a source | "Strong growth" cannot be checked later |
| Size the market as a share of a large number | Build it bottom-up from cited inputs | Top-down sizing is not testable |
| List risks without mitigations | Pair each with mitigation, residual and owner | A list of worries does not help a decision |
| Bury dissent or drop awkward findings | Keep a dissent section | Later reviews need to see what was known |
| Present scenarios as predictions | Label them arithmetic on assumptions | Readers mistake spreadsheets for forecasts |
| Let the agent write "we should invest" | The deal lead writes the recommendation | The investor decides and owns the view |
| Quote figures without an as-of date | Date every figure | Startup numbers go stale within weeks |

## Verification checklist

- [ ] `sources.md` lists every input, and every figure in the memo carries a citation tag.
- [ ] Claims are labelled claimed, verified or not verified.
- [ ] The decision paragraph matches the term sheet.
- [ ] Market sizing is bottom-up and recomputable from the memo.
- [ ] Every high-severity risk has a mitigation or a named acceptance.
- [ ] Scenario assumptions are listed with their approver; outputs tie to the model.
- [ ] "What must be true" has metric, threshold, date and data source for each condition.
- [ ] A red-team read was done and its findings are resolved or shown in dissent.
- [ ] The recommendation is in the deal lead's words; the memo states it is not investment, legal or tax advice.
- [ ] No deal document was sent to an external service without consent; legal points are flagged for counsel.

## Related

- Knowledge: `vc-deal-screening`, `startup-due-diligence`, `startup-valuation`, `cap-table-modeling`, `term-sheet-review`, `portfolio-monitoring`, `market-research`, `competitive-analysis`, `unit-economics`, `financial-modeling`, `fact-checking`.
- Agents: `deep-researcher`, `data-analyst`, `technical-writer`.
