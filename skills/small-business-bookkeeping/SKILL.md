---
name: small-business-bookkeeping
disable-model-invocation: true
description: >-
  Keeps small-business books that tie to the bank: a lean chart of accounts,
  rule-based categorizing of bank and card exports, splits and transfers,
  reconciliation to statements, and a monthly close checklist with a pack for
  the accountant. Use when the owner or bookkeeper asks to categorize
  transactions, set up accounts, reconcile, catch up a backlog or close the
  month. Not accounting or tax advice.
---

# Small Business Bookkeeping

Books are trustworthy when every account that holds money agrees with its
statement to the cent and every transaction has a category someone can defend.
Work from the owner's own exports, prepare the entries and reports, and leave
judgement calls and anything touching tax to the owner and their accountant.

**Ground rules.** This is not accounting, tax or legal advice. Rules differ by
country and state, so ask for the jurisdiction, entity type and tax
registrations first, and list anything uncertain as "for the accountant".
Every number comes from the owner's exports and statements: never invent,
estimate or plug a figure. The agent never moves money, pays bills, files
returns or locks a period; it prepares files and the owner acts in their own
software. Keep exports inside the workspace, mask account numbers to the last
four digits, and never paste customer, employee or bank data into an outside
service.

## When to use

- "Categorize this bank export", "what account does this go in?", "set up my chart of accounts".
- Reconciling a bank, card, loan or payment-processor account to its statement.
- Catching up several months of unrecorded transactions.
- Running or designing a monthly close and a pack for the accountant.
- Reviewing books for duplicates, uncategorized items or balances that make no sense.

## When not to use

- Raising invoices or chasing late payers: `invoicing-and-collections`.
- Predicting the bank balance over the coming weeks: `cash-flow-forecasting`.
- Budgets, runway and three-statement models: `financial-modeling`.
- Formula and layout mechanics for the workbook itself: `spreadsheet-modeling`.
- Building double-entry ledger software: `fintech-ledgers`.
- Tax returns, payroll calculations, year-end adjustments and statutory accounts: a qualified accountant.

## Workflow

1. **Set the frame.** Ask for: country and state or province, entity type, cash or accrual basis, sales tax, VAT or GST registration, fiscal year start, the bookkeeping software (or a spreadsheet), the period to work on, and a list of every account that holds or moves money (bank, savings, cards, loans, payment processors, cash drawer). Write the answers to `books/README.md`.

   **Check:** Every account is listed with its opening balance and the statement that balance came from.

2. **Collect exports read-only.** Save each CSV as `books/raw/YYYY-MM/<account>.csv` with the PDF statement beside it, and never edit files under `raw/`. Read the header with `view_file` and note the date format, the currency and the sign convention (one signed amount column, or separate debit and credit columns). Work on a copy in `books/work/`.

   **Check:** For each account, row count is recorded and the sum of the export equals statement closing balance minus opening balance. If it does not, the export is incomplete or overlaps: fix that before categorizing.

3. **Agree the chart of accounts.** Start from the software's default or the accountant's template and trim it; 30 to 60 accounts is enough for most small businesses. Use the skeleton below. Ask the accountant which accounts their tax return needs separated in this jurisdiction before adding detail.

   **Check:** Each account has a type, a one-line "what goes here" and one example, and no two accounts could be confused by a new bookkeeper.

4. **Categorize with rules, then ask.** Build a rules table (payee text, account, tax treatment, note) from past months and apply it to the whole export. Rows that match no rule go to a question list for the owner; they are not guessed. Handle the special cases in the table below as splits, not single lines.

   ```text
   Rule lookup:   =XLOOKUP(TRUE, ISNUMBER(SEARCH(Rules!A$2:A$40, C2)), Rules!B$2:B$40, "ASK OWNER")
   Left to ask:   =COUNTIF(Txn!F:F, "ASK OWNER")
   ```

   Size the rules range to the filled rows only: a blank rule cell matches every payee. In Google Sheets, wrap the lookup in `ARRAYFORMULA()`.

   **Check:** Every row has an account or sits on the question list; transfers between the owner's own accounts pair up and net to zero; "ASK OWNER" is zero before close.

5. **Reconcile every account.** At period end: statement closing balance, plus deposits not yet on the statement, minus payments not yet cleared, equals the book balance. List the outstanding items with dates. When there is a difference, hunt it with the table below; never post a balancing entry to make it disappear. For payment processors, reconcile gross sales minus fees minus refunds to the payouts that reached the bank, with payouts in transit listed.

   **Check:** The difference is exactly 0.00 on every account, and each outstanding item is dated and explainable.

6. **Review the reports.** Compare the profit and loss by account with last month and the same month last year, and question any line that moved sharply. On the balance sheet: clearing and suspense accounts are zero, no bank account is unexpectedly negative, receivables and payables agings equal their balance-sheet lines, and tax-collected liabilities look consistent with what was charged.

   **Check:** Every unusual movement has a one-line explanation in the close notes or a question for the owner.

7. **Close and hand over.** Save a close pack to `books/close/YYYY-MM/`: reconciliation reports, profit and loss, balance sheet, the question log with answers, and the "for the accountant" list. Present it as a walkthrough artifact. The owner sets the lock date in their software.

   **Check:** The pack exists, the owner confirmed the lock, and next month's opening balances equal this month's closing balances.

## Patterns

### Chart of accounts skeleton

| Range | Type | Typical accounts | Notes |
| :--- | :--- | :--- | :--- |
| 1000s | Assets | Bank, savings, processor clearing, accounts receivable, inventory, equipment | One ledger account per real bank or card account |
| 2000s | Liabilities | Credit cards, accounts payable, sales tax or VAT payable, payroll liabilities, loans | Tax collected is a liability, not income |
| 3000s | Equity | Owner contributions, owner draws or dividends, retained earnings | Naming depends on entity type: ask the accountant |
| 4000s | Income | Sales by main line, other income | Split only where a decision depends on it |
| 5000s | Cost of sales | Materials, subcontractors, merchant fees, shipping | Costs that rise with each sale |
| 6000s | Expenses | Rent, wages, software, insurance, marketing, professional fees, bank charges | Keep "Other" under a few percent of spend |

### Transactions that need a split or special handling

| Transaction | Treatment | Flag for accountant? |
| :--- | :--- | :--- |
| Transfer between own accounts | Transfer, not income or expense; both sides must match | No |
| Loan repayment | Principal reduces the loan; interest is an expense, per the lender's schedule | If no schedule exists |
| Payroll | Gross wages, employer taxes, withholdings payable, net pay | Yes, rates and remittances |
| Processor payout | Gross sales, fees, refunds, then net to bank through a clearing account | No |
| Sale including tax | Net sale to income, tax to the liability account | Rates and exemptions |
| Personal spend on a business card | Owner draw or director's loan, never an expense | Yes |
| Equipment or other large purchase | Hold in a "to review" asset account | Yes, capitalize or expense |
| Refund or chargeback | Against the original income or expense account | No |

### Finding a reconciliation difference

| Clue | Likely cause |
| :--- | :--- |
| Opening balance already differs | A prior period was edited, or a cleared item was deleted |
| Difference equals one transaction amount | Missing or duplicated transaction |
| Difference is twice a transaction amount | Entered with the wrong sign |
| Difference divides evenly by 9 | Transposed digits (54 typed as 45) |
| Difference grows through the month | Missing days in the export, or two overlapping exports |

### Monthly close checklist

- [ ] All statements and exports for the month saved under `raw/`.
- [ ] Sales invoices and supplier bills for the month entered (accrual basis).
- [ ] All transactions categorized; question list answered by the owner.
- [ ] Bank, card, loan and processor accounts reconciled to zero difference.
- [ ] Receivables and payables agings agree with the balance sheet.
- [ ] Clearing and suspense accounts are zero.
- [ ] Payroll and tax liability accounts reviewed against filings and remittances.
- [ ] Reports reviewed, variances explained, pack saved, period locked by the owner.

## Anti-patterns

| Don't | Do instead | Why |
| :--- | :--- | :--- |
| Post a "reconciliation adjustment" to force a match | Find the missing, duplicated or mis-signed item | A plug hides errors and theft, and carries forward forever |
| Guess a category for an unknown payee | Put it on the question list for the owner | A confident wrong category is harder to find than a blank |
| Record a transfer or loan drawdown as income | Use transfer and liability accounts | Inflates revenue and the tax estimate |
| Book the processor payout as sales | Record gross sales, fees and refunds separately | Net booking understates both sales and costs |
| Edit the raw export | Keep `raw/` read-only and work on a copy | The export is the evidence |
| Add an account for every vendor | Use a small chart plus payee or tag fields | Reports become unreadable and inconsistent |
| Decide tax treatment from general knowledge | Ask the jurisdiction and flag it for the accountant | Rules vary by place, entity and year |
| Change entries in a closed period | Post a dated correction in the open period, or ask the accountant | Filed figures must stay reproducible |

## Verification checklist

- [ ] Jurisdiction, entity type, basis and tax registrations are written down.
- [ ] Raw exports are untouched and their totals match the statements.
- [ ] Every transaction is categorized by a rule or by the owner's answer.
- [ ] Every money account reconciles to 0.00 with outstanding items listed.
- [ ] Transfers net to zero and clearing accounts are empty.
- [ ] Agings agree with the balance sheet.
- [ ] No figure was invented, and no balancing entry was posted.
- [ ] Open tax and treatment questions are on the "for the accountant" list.
- [ ] The agent moved no money and filed nothing; the owner locked the period.

## Related

- Agents: `data-analyst` (large or messy exports), `compliance-auditor` (record-keeping and privacy review).
- Knowledge: `invoicing-and-collections`, `cash-flow-forecasting`, `inventory-and-ordering`, `spreadsheet-modeling`, `data-cleaning`, `financial-modeling`.
