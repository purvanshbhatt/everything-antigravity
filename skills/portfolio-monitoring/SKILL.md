---
name: portfolio-monitoring
disable-model-invocation: true
description: >-
  Monitors a venture portfolio: extracts KPIs from founder updates into a
  sourced time series, flags variance against plan and thesis conditions,
  prepares board pre-read briefs, lays out follow-on reserves arithmetic and
  drafts LP updates from fund administrator figures. Use for monthly portfolio
  reviews, board preparation, reserves planning or quarterly LP reporting.
  Analysis support, not investment advice.
---

# Portfolio Monitoring

After closing, the work is to know what is true about each company every
period, notice early when the thesis is drifting, decide where follow-on
capital goes, and tell limited partners plainly what happened. Build one
sourced KPI history per company and derive everything else from it.

**Ground rules.** This is analysis support for investment professionals, not
investment, legal or tax advice. Never recommend buying or selling a security
and never give a personal investment recommendation: show status, arithmetic
and options, and the partners decide follow-ons, marks and messages. Every
number comes from a document the user provided (founder update, board deck,
fund administrator report) or a cited source; a metric that was not reported is
recorded as not reported, never interpolated silently. Company and fund
documents are confidential and are not sent to external services without
consent. Rights, consents and disclosure duties are flagged for counsel.

## When to use

- Founder updates arrived and KPIs must go into the portfolio record.
- A monthly or quarterly portfolio review needs status against plan and thesis.
- Preparing for a board meeting: pre-read brief, questions, follow-ups.
- Laying out reserves: pro rata amounts, remaining capacity, scenarios.
- Drafting the quarterly LP update or a portfolio company summary page.

## When not to use

- The founder's side of updates and board decks: `investor-updates`.
- Deciding a new investment: `vc-deal-screening`, `investment-memo`.
- Share-level follow-on arithmetic and waterfalls: `cap-table-modeling`.
- Setting fair-value marks: the fund's valuation policy, administrator and auditors; `startup-valuation` only supplies inputs.
- Fund accounting, capital calls and tax reporting: the fund administrator and tax advisers.

## Workflow

1. **Set the monitoring plan per company.** Take the "what must be true" conditions from the `investment-memo`, add the KPI set for the business model, and record reporting cadence and the information rights the fund holds (cite the agreement). Name an owner.

   **Check:** Each company has a plan file with conditions, KPIs, definitions, cadence and owner.

2. **File every update before extracting.** Save the original to `portfolio/<company>/updates/` with its period. Extract into a long-format `kpis.csv`: `company, period, metric, value, unit, definition, source_file, locator, reported_on, status`. Never overwrite a row: a restated figure is a new row with status `restated`, and a missing one is a row with status `not_reported`.

   **Check:** Every row has a source file and locator, and a second read of the update confirms each extracted value.

3. **Hold definitions steady.** Keep a metric dictionary per company (what counts as ARR, an active user, a customer), with currency and fiscal calendar. When a company changes a definition, record the date and keep both series.

   **Check:** No chart or comparison mixes two definitions of the same metric.

4. **Compute derived metrics** with the formulas below using a script or the `data-analyst` subagent on the local CSV: growth, net burn, runway, burn multiple, variance against the company's own plan.

   **Check:** One derived value per company is recomputed by hand, and runway uses reported cash, not a forecast.

5. **Set status by rule.** For each thesis condition and KPI, mark on track, watch or off track against thresholds the fund has written down. Add quiet signals: a late update, a metric dropped from the update, a changed definition, cash below the fund's runway threshold, a senior departure.

   **Check:** Every status cites the threshold and the data row behind it.

6. **Review board materials.** Before the meeting, produce a one-page pre-read: what changed since the last meeting, numbers that differ from the previous deck or from `kpis.csv`, decisions and consents requested (flag consents for counsel), five questions, and open actions from the last minutes. Afterwards, record decisions and actions.

   **Check:** Each figure in the brief cites a deck page, and discrepancies with earlier materials are listed.

7. **Lay out reserves.** Per company: invested, reserved, deployed, remaining; expected next round timing (from runway) and size (from the company's plan, cited); pro rata amount; scenarios with assumptions approved by the partners. At fund level, compare total reserves with capital available per the administrator and with any concentration limit in the fund documents.

   **Check:** Reserves sum to no more than available capital, and the fund totals tie to the administrator's latest report.

8. **Compile, do not set, valuation inputs.** Gather the latest round terms, KPIs and events for each holding and hand them to whoever applies the valuation policy.

   **Check:** The input pack cites sources and contains no mark proposed by the agent.

9. **Draft the LP update** using the outline below. Fund figures come from the administrator's report; company detail is included only where confidentiality obligations allow. Lead with what changed, include write-downs and misses plainly, and avoid forecasts. Flag the draft for the fund's counsel or compliance review. The user sends it; the agent never does.

   **Check:** Every figure ties to the administrator report or `kpis.csv`, and totals roll forward from last quarter's letter.

10. **Close the period.** Log actions (founder asks the fund can help with, missing updates to chase, follow-on decisions due) as a task list artifact with owners and dates.

    **Check:** Each company shows the date of its last update and its next expected one.

## Reference

### KPI sets

| Business | Core KPIs |
| :--- | :--- |
| All companies | Cash, net burn, runway, headcount, senior hires and departures, next financing plan |
| Subscription software | ARR, net new ARR, gross and net revenue retention, gross margin, pipeline coverage |
| Marketplace | Gross merchandise value, take rate, repeat rate, supply and demand counts |
| Consumer | Active users with the definition, retention by cohort, paid conversion, acquisition cost |
| Deep tech and hardware | Technical milestones against plan, backlog or pilots, unit cost, grant and non-dilutive funding |

### Formulas

```text
Growth (period)   = value(t) / value(t-1) - 1
Net burn          = cash at start - cash at end + financing received in the period
Runway (months)   = cash / average monthly net burn over the last three months
Burn multiple     = net burn / net new ARR over the same period
Variance          = actual - plan;  variance % = actual / plan - 1
Pro rata amount   = current ownership % x new round size        (the rights agreement governs who qualifies)
Company multiple  = (realized proceeds + current holding value) / amount invested
DPI               = distributions / paid-in capital
RVPI              = residual value / paid-in capital
TVPI              = DPI + RVPI
```

Use the administrator's IRR and label every performance figure gross or net of fees and carry. Recompute fund performance another way only if the user asks, and then show both.

### Reserves table

```text
Company | Invested | Ownership | Reserved | Deployed | Remaining | Next round (when, size, source) | Pro rata | Scenario notes | Decision owner
Fund    | Committed | Called | Available per administrator (date) | Total reserved | Unreserved | Concentration limit (fund document clause)
```

Scenario weights and the choice of which companies receive reserves are the partners' decisions. The table shows arithmetic and constraints; it does not rank companies.

### Board pre-read brief

```text
COMPANY / MEETING DATE / MATERIALS (file, version)
1. Since last meeting: three changes, each with deck page
2. Numbers check: metric | this deck | last deck or kpis.csv | difference | question
3. Thesis conditions: on track / watch / off track, with the data row
4. Decisions and consents requested (legal items flagged for counsel)
5. Questions to ask (five, most important first)
6. Open actions from last minutes: owner, status
7. How the fund can help: asks from the founders
```

### LP update outline

| Section | Content | Source |
| :--- | :--- | :--- |
| Summary | What changed this quarter in three or four sentences, good and bad | Portfolio review |
| Fund figures | Committed, called, distributed, net asset value, DPI, RVPI, TVPI, IRR, labelled gross or net, with as-of date | Administrator report |
| Activity | New investments, follow-ons, exits, write-ups and write-downs with reasons | Closing documents, valuation records |
| Portfolio notes | Per company: one paragraph on progress against plan, cash position where disclosable, next milestone | `kpis.csv`, board materials |
| Capital | Expected calls and distributions only as already notified or decided | Administrator, partners |
| Firm news | Team, operations, events | Partners |
| Notes | Valuation basis, confidentiality reminder, required legends from counsel | Valuation policy, counsel |

Write in plain past tense. State a miss in the same size type as a win. Do not promise returns, hint at future marks or disclose a company's confidential figures without permission.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Copy KPIs into a slide each quarter | Keep one long-format series with sources | History stays visible |
| Fill a missing month with an average | Record `not_reported` and ask the company | Interpolated data hides the missed update |
| Overwrite restated numbers | Add a restated row and keep the original | Restatements are a signal |
| Compare ARR across companies as given | Match definitions first | Each company defines metrics its own way |
| Judge status by feel | Apply written thresholds and cite the row | Drift is caught early and consistently |
| Compute fund returns ad hoc | Use the administrator's figures and label gross or net | LP numbers must tie to the books |
| Lead the LP letter with wins and bury write-downs | Report both plainly | LPs learn to distrust selective letters |
| Propose marks or pick follow-ons | Supply inputs and arithmetic | Partners, policy and auditors decide |
| Send the letter or share company data with LPs | Draft only; the user sends after review | Disclosure duties and marketing rules apply |

## Verification checklist

- [ ] Each company has a plan with thesis conditions, KPI definitions, cadence and owner.
- [ ] Every KPI row cites its source file and locator; nothing was interpolated or overwritten.
- [ ] Derived metrics were recomputed by hand once per company.
- [ ] Statuses cite written thresholds and data rows.
- [ ] Board briefs list discrepancies with earlier materials and flag consents for counsel.
- [ ] Reserves tie to the administrator's available capital and respect fund-document limits.
- [ ] No valuation mark or follow-on choice was made by the agent.
- [ ] LP update figures tie to the administrator report, are labelled gross or net, and roll forward from last quarter.
- [ ] The draft was flagged for counsel or compliance review and was not sent by the agent.
- [ ] No confidential document left the workspace without consent; the output says it is not investment, legal or tax advice.

## Related

- Knowledge: `investment-memo`, `cap-table-modeling`, `startup-valuation`, `vc-deal-screening`, `startup-due-diligence`, `term-sheet-review`, `investor-updates`, `unit-economics`, `financial-modeling`, `spreadsheet-modeling`, `data-storytelling`.
- Agents: `data-analyst`, `chief-of-staff`.
