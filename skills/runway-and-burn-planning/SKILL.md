---
name: runway-and-burn-planning
disable-model-invocation: true
description: >-
  Plans startup cash runway from the founder's own bank and ledger data: a
  reconciled cash position, gross and net burn, base, downside and upside
  scenarios, a hiring plan gated on milestones, the default-alive check and
  pre-agreed triggers for cutting costs or starting a raise. Use when a
  founder asks how long the money lasts, whether a hire is affordable or when
  to raise. Not financial or tax advice.
---

# Runway and Burn Planning

Runway is the number of months until the bank balance reaches zero. It is a
cash question, not an accounting-profit question, and it should be answered
from bank data, month by month, under more than one scenario. This skill builds
that view and the decision triggers that go with it.

**Ground rules.** This is not financial, tax, legal or investment advice. Every
figure comes from the founder's bank statements, ledger, payroll and signed
contracts; never estimate a missing number silently, and never count funding
or revenue that is not signed and collectable. Tax timing, payroll costs,
redundancy rules and directors' duties when cash runs short differ by
jurisdiction: ask for it and flag those items for an accountant or lawyer.
Financial exports are confidential; read them locally and do not send them to
external services without the founder's consent.

## When to use

- "How many months of runway do we have?", "can we afford this hire?".
- Planning the next year's spending after a round or a revenue change.
- Deciding when to start a raise, or whether one is needed at all.
- Cash is tighter than expected and options need to be laid out.
- Preparing the cash section of an investor update or board pack.

## When not to use

- A full driver-based forecast with revenue build and three statements: `financial-modeling`.
- Margin, payback and lifetime value per customer: `unit-economics`.
- Formula design and sheet structure: `spreadsheet-modeling`.
- Running the raise itself: `fundraising-process`.
- Reporting the result to investors: `investor-updates`.
- Tax filings, statutory accounts, insolvency questions: an accountant or lawyer.

## Workflow

1. **Gather the data.** Ask for: balances of every bank and payment-processor account on one date; six to twelve months of transactions or a cash-basis profit and loss export; the payroll register; signed customer contracts with payment terms; recurring vendor commitments; debt and its repayment schedule; taxes owed or deferred. Read CSV or spreadsheet exports with `view_file`. Ask for the reporting currency and the jurisdiction.

   **Check:** The sum of account balances on the chosen date matches the bank statements, and the founder confirms no account is missing.

2. **State the cash position.** Separate unrestricted cash from cash that is not freely spendable: security deposits, pledged balances, customer money held on their behalf, tax collected for the authorities. List known lump sums in the next twelve months (annual licences, tax payments, debt repayments, bonuses).

   **Check:** One line reads "Unrestricted cash on *<date>*: *<amount>*", with the excluded items listed beneath it.

3. **Calculate burn.** Use the formulas in the reference section on cash actually paid and received. Compute net burn for the last month and the trailing three-month average, and show both. Remove one-off items from the average and list them separately so nothing disappears.

   **Check:** Opening cash minus net burn equals closing cash for each historical month, to the unit.

4. **Project month by month.** Do not divide cash by one burn figure when costs or revenue are changing. Lay out at least eighteen months: opening cash, receipts, payroll, other operating costs, one-offs, debt service, closing cash. The cash-out month is the first month closing cash falls below zero, or below a minimum buffer the founder sets.

   **Check:** Each projected line traces to a contract, a payroll entry or a stated assumption.

5. **Build three scenarios.** Base is the current plan with only signed revenue and committed costs plus stated growth assumptions. Downside assumes slower receipts, later collections and no new funding. Upside adds the unsigned pipeline at a probability the founder chooses. Write each scenario's assumptions next to its numbers.

   **Check:** The downside scenario contains no unsigned deal and no unconfirmed funding, and each scenario shows its own cash-out month.

6. **Gate hiring on milestones.** For each planned hire record role, fully loaded monthly cost, start month, the milestone that unlocks it, and the months of runway it removes. Ask the accountant what to add to salary in the jurisdiction (employer taxes and contributions, benefits, equipment, recruiting fees). A hire is released when its milestone is met, not when its calendar date arrives (`hiring`).

   **Check:** Every hire in the plan has a gate, and the runway shown already includes all released hires.

7. **Run the default-alive check.** Hold expenses at the current level, grow receipts at the trailing rate the data supports, and project until receipts cover expenses. If cash stays above zero until then, the company is default alive; if not, it is default dead and needs growth, cuts or funding. Repeat with half the growth rate.

   **Check:** The output states the break-even month, the lowest cash point and the result at half growth.

8. **Agree the triggers.** Before cash is tight, write down thresholds and the action each one starts (table below). The founder and board set the numbers. A common starting point is to prepare a raise while nine to twelve months remain, because a round can take several months and investors read short runway as weakness.

   **Check:** Each trigger has a measurable threshold, an action and an owner.

9. **Review monthly.** Compare actual against base, explain the largest variances, roll the projection forward and re-check triggers. Report the result in the same format each month.

   **Check:** This month's opening cash equals last month's reported closing cash, and any tripped trigger has a recorded decision.

## Reference

### Formulas

```text
Gross burn (month)   = all operating cash paid out in the month
Net burn (month)     = operating cash paid out - operating cash received
                       (exclude funding, loans drawn and one-off asset sales)
Runway (flat burn)   = unrestricted cash / average net burn
Cash-out month       = first month where projected closing cash < buffer
Fully loaded cost    = salary + employer taxes and contributions + benefits
                       + equipment and software + recruiting cost (spread)
Months removed by a hire = cumulative loaded cost to cash-out / average net burn
```

Use cash received, not invoices raised. An annual prepayment raises cash now and nothing later; late-paying customers do the reverse.

### Monthly projection layout

| Row | Source |
| :--- | :--- |
| Opening cash | Previous month's closing cash |
| Customer receipts | Signed contracts, payment terms, collection history |
| Payroll and contractors | Payroll register plus released hires |
| Other operating costs | Recurring vendors, rent, tools, marketing budget |
| One-offs and lump sums | Annual licences, tax payments, deposits |
| Debt service | Loan schedule |
| Closing cash | Opening plus receipts minus all outflows |
| Months of runway left | Count of months until cash-out |

### Scenarios

| Scenario | Revenue | Costs | Funding |
| :--- | :--- | :--- | :--- |
| Base | Signed revenue, plus growth at a rate the data supports | Committed costs and released hires | Only money already received |
| Downside | Flat or declining receipts, later collections, churn the founder names | As base; planned hires frozen | None |
| Upside | Pipeline weighted by the founder's own close rates | Gated hires released on milestones | Only signed commitments |

### Triggers

| Trigger (founder sets the value) | Action | Owner |
| :--- | :--- | :--- |
| Base runway below the raise threshold | Start round preparation (`fundraising-process`) | Chief executive |
| Downside runway below the safety threshold | Freeze unreleased hires and discretionary spend | Founders |
| Two months of receipts below plan | Re-forecast; review channel bets | Finance owner |
| Default dead at half growth | Present a cost-reduction option to the board | Founders |
| Runway below the critical threshold | Take advice from an accountant and lawyer on obligations before further commitments | Board |

### Levers, roughly from least to most painful

Collect receivables faster and offer annual prepayment; renegotiate or cancel unused vendors; delay unreleased hires; reduce discretionary spend; founder salary changes; bridge funding from existing investors; reducing headcount. Headcount reductions, pay changes and deferring any tax or payroll obligation have legal procedures and personal liability risks that vary by country: an employment lawyer and accountant must be involved before anything is announced.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Compute runway from profit and loss | Use cash paid and received | Profit ignores prepayments, late payers and tax timing |
| Divide cash by last month's burn and stop | Project month by month | Hires, lump sums and seasonality change the answer |
| Count an unsigned round or deal as cash | Include only signed, collectable money in base | Most cash crises start with "it was nearly closed" |
| Use one scenario | Base, downside and upside with written assumptions | A single number hides the risk |
| Hire on calendar dates | Gate hires on milestones | Costs arrive on time; revenue often does not |
| Ignore annual and quarterly lump sums | List them as separate rows | They cause the sudden month nobody expected |
| Wait until three months remain to act | Agree triggers while there is time | Options narrow quickly as cash falls |
| Fill a missing figure with a guess | Ask, and mark it open until supplied | A guessed number becomes a reported number |
| Treat restricted balances as spendable | Exclude them and say so | Deposits and taxes held are not runway |

## Verification checklist

- [ ] Bank balances reconcile to statements on a stated date; restricted cash is excluded.
- [ ] Gross and net burn are computed from cash movements; one-offs are listed separately.
- [ ] The projection is monthly and each line traces to a source or a stated assumption.
- [ ] Base, downside and upside each show assumptions and a cash-out month; downside has no unsigned money.
- [ ] Every planned hire has a loaded cost, a milestone gate and a runway impact.
- [ ] The default-alive result, break-even month and lowest cash point are stated, including at half growth.
- [ ] Triggers have thresholds set by the founder, actions and owners.
- [ ] Jurisdiction was asked; tax timing, payroll loading, redundancy and insolvency points are flagged for an accountant or lawyer.
- [ ] No financial data left the workspace without the founder's consent.

## Related

- Knowledge: `financial-modeling`, `unit-economics`, `spreadsheet-modeling`, `fundraising-process`, `investor-updates`, `hiring`, `go-to-market-plan`, `okrs`, `startup-data-room`.
- Agents: `data-analyst`, `chief-of-staff`.
