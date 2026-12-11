---
name: cash-flow-forecasting
disable-model-invocation: true
description: >-
  Builds a rolling 13-week cash forecast from real bank balances, open
  invoices, bills and recurring payments: weekly receipts and disbursements,
  a minimum cash buffer, base and downside scenarios, early-warning triggers
  and a weekly forecast-versus-actual review. Use when the owner asks whether
  they can make payroll, when cash runs short, or what a late-paying customer
  would do. Not financial advice.
---

# Cash Flow Forecasting

Profit does not pay wages; cash does. A 13-week forecast lists, week by week,
the money expected into and out of the bank, so a shortfall shows up while
there is still time to act. It is built from what is already known (balances,
invoices, bills, pay dates), not from growth assumptions.

**Ground rules.** This is not accounting, tax or financial advice. Tax
instalments, payroll remittances and filing dates differ by country and
state: ask for the jurisdiction and get the amounts and dates from the
accountant. Every figure comes from the owner's bank exports, invoice
register, bills list and loan schedules. Never invent a number: an unknown is
an input cell marked "owner to confirm". The agent never moves money, pays a
bill, draws on credit or contacts a customer or lender; it prepares the
forecast and options, and the owner decides and acts. Keep bank and customer
data inside the workspace.

## When to use

- "Can I make payroll next month?", "when do I run out of cash?".
- Deciding whether a purchase, hire or tax payment fits in the next quarter.
- "What happens if my biggest customer pays a month late?".
- Preparing for a lender or a seasonal dip.
- Setting up a weekly cash review.

## When not to use

- Monthly or multi-year budgets, runway and three-statement models: `financial-modeling`.
- The bank balance in the books is not reconciled yet: `small-business-bookkeeping` first.
- Collecting the overdue invoices the forecast reveals: `invoicing-and-collections`.
- Stock purchases driving the cash need: `inventory-and-ordering`.
- Workbook mechanics, validation and check cells in depth: `spreadsheet-modeling`.
- Borrowing, restructuring or insolvency questions: an accountant or licensed adviser, promptly.

## Workflow

1. **Gather the inputs and fix the start date.** Ask for, as of one date: the balance of every bank account, the open receivables aging with due dates, open bills with due dates, the last three to six months of bank exports, payroll dates and amounts, loan schedules, the credit line limit and amount drawn, and known one-offs (tax payments, annual insurance, equipment). Read them with `view_file`; record sources on an `Inputs` tab.

   **Check:** Opening cash equals the sum of the bank balances on the start date, per the bank, not per memory or the accounting software's unreconciled figure.

2. **Lay out the grid.** Columns are 13 weeks labelled by week-ending date. Rows follow the layout below. Each week: closing cash = opening cash + receipts - disbursements, and next week's opening is this week's closing. Inputs live on their own tab; the grid holds formulas only.

   **Check:** A check cell confirms opening cash plus the sum of all 13 net flows equals the final closing balance, and shows zero difference.

3. **Schedule receipts from behaviour, not terms.** For each customer, compute average days from invoice date to payment from paid invoices in the export. Place every open invoice in the week of invoice date plus that customer's usual days to pay. Leave invoices over 90 days late out of the base case unless the owner has a firm promise. Beyond the current receivables, add new-sales cash from the owner's own recent weekly run-rate and its usual collection lag. For card and processor sales, read the payout delay from the bank export.

   ```text
   Days to pay (per customer):  =AVERAGEIFS(Paid[Days], Paid[Customer], A2)
   Expected week:               =[Invoice date] + [Days to pay], then map to the week-ending column
   ```

   **Check:** Receipts scheduled from existing invoices do not exceed the aging total, and every assumption cell names its source.

4. **Schedule disbursements on their real dates.** Payroll including employer taxes and their remittance dates, rent, loan repayments per schedule, supplier bills by due date, card statement payments, tax instalments, subscriptions, owner draws, and annual items in the week they fall. Find recurring items by scanning the bank exports for repeating payees.

   **Check:** For each category, the forecast's monthly equivalent is within about 10% of the trailing three-month actual average, or the gap has a written reason.

5. **Set the minimum cash buffer and triggers.** The owner chooses the floor, for example one payroll plus one month of rent, or a number of weeks of fixed costs. Add a row for headroom (closing cash minus floor, plus undrawn credit shown separately) and the triggers from the table below.

   **Check:** Any week below the floor is highlighted, and the lowest-cash week and amount are stated at the top of the sheet.

6. **Run scenarios by changing inputs only.** Keep one set of formulas and a scenario selector on `Inputs`. Base is the expected case. Downside combines two or three realistic shocks from the table below. Report the lowest-cash week, the amount, and weeks below the floor for each.

   **Check:** Switching scenario changes no formula, only input values, and the base case still reproduces after switching back.

7. **List the options, with amounts and weeks.** For each shortfall, prepare a short options list for the owner (see levers below) showing how much each moves and when. Present it as an implementation plan artifact. The owner picks; anything involving lenders, tax authorities or staff is theirs to do, with advice.

   **Check:** Each option has an amount, a week and an owner; none has been actioned by the agent.

8. **Roll it forward every week.** On the same day each week: paste in actuals from the bank export, compare with what was forecast, add a new week 13, and update receivables and bills. Adjust an assumption when the same line misses in the same direction two weeks running.

   **Check:** The actual closing balance equals the bank, and the variance table shows forecast, actual and reason by line.

## Patterns

### Grid layout

| Section | Rows |
| :--- | :--- |
| Opening cash | Sum of all bank accounts |
| Receipts | Collections from open invoices (top customers by name, rest grouped), new sales, card and processor payouts, other (tax refunds, loan drawdowns, owner contributions) |
| Disbursements | Payroll and payroll taxes, rent, suppliers and stock, loan repayments, card payments, taxes, insurance and annual items, owner draws, other |
| Net cash flow | Receipts minus disbursements |
| Closing cash | Opening plus net |
| Headroom | Closing cash minus floor; undrawn credit line |

Use the direct method throughout: actual cash in and out. Non-cash items such as depreciation never appear, and sales tax collected appears as cash in when received and cash out when remitted.

### Early-warning triggers

| Trigger | What it means | Prepare for the owner |
| :--- | :--- | :--- |
| Closing cash below the floor in any of the next 6 weeks | A shortfall is near | Options list this week |
| Closing cash below zero in any of the 13 weeks | Payments will fail without action | Options list today; suggest the owner calls the accountant |
| One customer is over 30% of the next 4 weeks' receipts | One late payment sinks the plan | Downside run with that customer 30 days late |
| Receivables over 60 days late rising two weeks running | Collections are slipping | Hand the list to `invoicing-and-collections` |
| Actual closing cash under forecast by more than the owner's tolerance twice running | The forecast is optimistic | Review days-to-pay and missing outflows |
| A tax or annual payment falls in a low week | Timing clash | Flag it at least 6 weeks ahead |

The thresholds are starting points: the owner sets their own.

### Downside shocks

| Shock | How to model it |
| :--- | :--- |
| Largest customer pays 30 days late | Shift that customer's receipts by four weeks |
| Sales fall for the quarter | Scale new-sales receipts by the owner's chosen percentage |
| An unplanned cost (repair, refund, tax bill) | Add a one-off disbursement in the worst week |
| A supplier shortens terms | Pull supplier payments earlier |

### Levers to offer (the owner decides)

- Bring cash forward: chase overdue invoices, invoice sooner, ask for deposits, offer an early-payment discount.
- Push cash out: delay discretionary spending, ask suppliers for longer terms, stagger large payments.
- Reduce the need: trim stock orders, pause a hire or project.
- Bridge: draw on an existing credit line, or the owner adds funds. Payment arrangements with a tax authority are for the owner and accountant to raise.

### Weekly variance table

`line, forecast, actual, variance, reason (timing or permanent), action`. A timing variance moves to another week; a permanent one changes the total.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Build from the profit and loss | List actual cash in and out by week | Profit includes unpaid invoices and excludes loan principal and tax remittances |
| Assume customers pay on terms | Use each customer's measured days to pay | Terms say 30; the export usually says something else |
| Count overdue 90+ invoices as certain | Exclude or discount them, and say so | Old debts are the least likely cash |
| Type figures into the weekly grid | Keep inputs on one tab with sources | Hard-coded cells cannot be audited or flexed |
| Fill a gap with a guessed number | Mark it "owner to confirm" and show the effect of a range | An invented figure makes the whole forecast untrustworthy |
| Forget quarterly and annual items | Scan 12 months of bank exports for them | Tax, insurance and renewals cause most surprises |
| Build it once | Roll it weekly with actuals | A stale forecast is worse than none |
| Net the credit line into cash | Show cash and undrawn credit separately | Hides how close the business is to the edge |

## Verification checklist

- [ ] Opening cash equals the bank balances on the start date.
- [ ] Every week's opening equals the prior week's closing; the roll-forward check is zero.
- [ ] Receipts are scheduled by measured payment behaviour and do not exceed the aging total.
- [ ] Payroll, tax, loan and annual payments sit in the weeks they fall, with dates confirmed.
- [ ] The floor, the lowest-cash week and its amount are stated for base and downside.
- [ ] Scenarios change inputs only.
- [ ] Every assumption has a source or is marked "owner to confirm"; nothing is invented.
- [ ] Options show amounts and weeks, and the owner made the decisions.
- [ ] The agent moved no money and contacted no one.

## Related

- Agents: `data-analyst` (payment-pattern analysis on large exports).
- Knowledge: `small-business-bookkeeping`, `invoicing-and-collections`, `inventory-and-ordering`, `financial-modeling`, `spreadsheet-modeling`, `unit-economics`.
